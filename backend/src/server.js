import "dotenv/config";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { requireAuth, getBearerToken } from "./auth.js";
import { supabase, supabaseForToken } from "./supabase.js";

const app = express();
const port = Number(process.env.PORT || 4000);
const isProduction = process.env.NODE_ENV === "production";

const loginSchema = z.object({ email: z.string().email().max(320), password: z.string().min(8).max(256) });
const dailyUpdateSchema = z.object({ text: z.string().trim().min(1).max(1000), tag: z.string().trim().max(80).optional() });
const statusSchema = z.record(z.string(), z.unknown()).refine((value) => JSON.stringify(value).length <= 10000, "Status payload is too large");
const postSchema = z.object({
  title: z.string().trim().min(1).max(200), slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(120),
  excerpt: z.string().trim().max(1000).optional(), content: z.string().max(50000).optional(),
  category: z.string().trim().max(80).default("General"), tags: z.array(z.string().trim().max(50)).max(20).default([]),
  image_url: z.string().url().max(2000).nullable().optional(), github_url: z.string().url().max(2000).nullable().optional(),
  live_url: z.string().url().max(2000).nullable().optional(), status: z.enum(["draft", "published", "archived"]).default("published"),
  metadata: z.record(z.string(), z.unknown()).optional()
});
const portfolioSectionSchema = z.enum(["major_projects", "all_projects", "experiences", "books"]);
const portfolioItemSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(120),
  payload: z.record(z.string(), z.unknown()),
  status: z.enum(["draft", "published", "archived"]).default("published"),
  sort_order: z.number().int().min(0).max(10000).default(0)
});

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "256kb" }));

const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: isProduction ? 300 : 1000, standardHeaders: "draft-7", legacyHeaders: false });
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: isProduction ? 10 : 100, standardHeaders: "draft-7", legacyHeaders: false });
app.use("/api", apiLimiter);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.post("/api/auth/login", authLimiter, async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Valid email and password are required" });
  const { email, password } = parsed.data;

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return res.status(401).json({ error: "Invalid email or password" });

  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  const isAdmin = data.user.app_metadata?.role === "admin";
  if (!isAdmin || (adminEmail && data.user.email?.toLowerCase() !== adminEmail)) {
    return res.status(403).json({ error: "Admin access required" });
  }

  res.json({ session: data.session, user: data.user });
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({ user: req.auth.user });
});

app.get("/api/content", async (req, res) => {
  const token = getBearerToken(req);
  const client = token ? supabaseForToken(token) : supabase;
  const [posts, dailyUpdates, settings] = await Promise.all([
    client.from("posts").select("*").eq("status", "published").order("published_at", { ascending: false }),
    client.from("daily_updates").select("*").eq("status", "published").order("published_at", { ascending: false }).limit(20),
    client.from("site_settings").select("key,value")
  ]);

  const failed = [posts, dailyUpdates, settings].find((result) => result.error);
  if (failed) return res.status(500).json({ error: failed.error.message });

  const siteSettings = Object.fromEntries(settings.data.map((item) => [item.key, item.value]));
  res.json({ posts: posts.data, dailyUpdates: dailyUpdates.data, status: siteSettings.status || {} });
});

app.get("/api/portfolio/:section", async (req, res) => {
  const section = portfolioSectionSchema.safeParse(req.params.section);
  if (!section.success) return res.status(400).json({ error: "Invalid portfolio section" });

  const token = getBearerToken(req);
  const client = token ? supabaseForToken(token) : supabase;
  const { data, error } = await client.from("portfolio_items")
    .select("*")
    .eq("section", section.data)
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) return res.status(500).json({ error: "Could not load portfolio section" });
  res.json({ items: data });
});

app.post("/api/portfolio/:section", requireAuth, async (req, res) => {
  const section = portfolioSectionSchema.safeParse(req.params.section);
  const parsed = portfolioItemSchema.safeParse(req.body);
  if (!section.success || !parsed.success) return res.status(400).json({ error: "Invalid portfolio item" });

  const { data, error } = await req.auth.client.from("portfolio_items").insert({
    section: section.data, ...parsed.data, author_id: req.auth.user.id
  }).select().single();
  if (error) return res.status(500).json({ error: "Could not create portfolio item" });
  res.status(201).json({ item: data });
});

app.put("/api/portfolio/:section/:id", requireAuth, async (req, res) => {
  const section = portfolioSectionSchema.safeParse(req.params.section);
  const parsed = portfolioItemSchema.safeParse(req.body);
  if (!section.success || !parsed.success) return res.status(400).json({ error: "Invalid portfolio item" });

  const { data, error } = await req.auth.client.from("portfolio_items").update({
    ...parsed.data, updated_at: new Date().toISOString()
  }).eq("id", req.params.id).eq("section", section.data).select().single();
  if (error) return res.status(500).json({ error: "Could not update portfolio item" });
  res.json({ item: data });
});

app.delete("/api/portfolio/:section/:id", requireAuth, async (req, res) => {
  const section = portfolioSectionSchema.safeParse(req.params.section);
  if (!section.success) return res.status(400).json({ error: "Invalid portfolio section" });
  const { error } = await req.auth.client.from("portfolio_items")
    .delete().eq("id", req.params.id).eq("section", section.data);
  if (error) return res.status(500).json({ error: "Could not delete portfolio item" });
  res.status(204).end();
});

app.post("/api/content/daily-updates", requireAuth, async (req, res) => {
  const parsed = dailyUpdateSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid daily update" });
  const { text, tag } = parsed.data;

  const { data, error } = await req.auth.client
    .from("daily_updates")
    .insert({ text: text.trim(), tag: tag?.trim() || null, author_id: req.auth.user.id })
    .select()
    .single();

  if (error) return res.status(500).json({ error: "Could not create daily update" });
  res.status(201).json({ item: data });
});

app.delete("/api/content/daily-updates/:id", requireAuth, async (req, res) => {
  const { error } = await req.auth.client.from("daily_updates").delete().eq("id", req.params.id);
  if (error) return res.status(500).json({ error: "Could not delete daily update" });
  res.status(204).end();
});

app.put("/api/content/status", requireAuth, async (req, res) => {
  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid status payload" });
  const { error } = await req.auth.client.from("site_settings").upsert({
    key: "status",
    value: parsed.data,
    updated_by: req.auth.user.id,
    updated_at: new Date().toISOString()
  });
  if (error) return res.status(500).json({ error: "Could not update site status" });
  res.json({ status: parsed.data });
});

app.post("/api/content/posts", requireAuth, async (req, res) => {
  const parsed = postSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid post payload" });
  const { title, slug, excerpt, content, category, tags, image_url, github_url, live_url, status } = parsed.data;

  const { data, error } = await req.auth.client.from("posts").insert({
    title: title.trim(), slug: slug.trim(), excerpt: excerpt?.trim() || null, content: content || null,
    category: category || "General", tags: Array.isArray(tags) ? tags : [], image_url: image_url || null,
    github_url: github_url || null, live_url: live_url || null, status,
    author_id: req.auth.user.id, published_at: status === "published" ? new Date().toISOString() : null
  }).select().single();

  if (error) return res.status(500).json({ error: "Could not create post" });
  res.status(201).json({ post: data });
});

app.put("/api/content/posts/:id", requireAuth, async (req, res) => {
  const parsed = postSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid post payload" });
  const { title, slug, excerpt, content, category, tags, image_url, github_url, live_url, status, metadata } = parsed.data;

  const { data, error } = await req.auth.client.from("posts").update({
    title: title.trim(), slug: slug.trim(), excerpt: excerpt?.trim() || null, content: content || null,
    category, tags, image_url: image_url || null, github_url: github_url || null, live_url: live_url || null,
    metadata: metadata || {}, status, published_at: status === "published" ? new Date().toISOString() : null,
    updated_at: new Date().toISOString()
  }).eq("id", req.params.id).select().single();

  if (error) return res.status(500).json({ error: "Could not update post" });
  res.json({ post: data });
});

app.delete("/api/content/posts/:id", requireAuth, async (req, res) => {
  const { error } = await req.auth.client.from("posts").delete().eq("id", req.params.id);
  if (error) return res.status(500).json({ error: "Could not delete post" });
  res.status(204).end();
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "Unexpected server error" });
});

// Vercel imports the Express app as a serverless function. Keep the local
// listener for development, but do not start a second listener in production.
if (process.env.NODE_ENV !== "production") {
  app.listen(port, () => console.log(`Portfolio API listening on http://localhost:${port}`));
}

export default app;
