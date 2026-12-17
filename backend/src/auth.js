import { supabaseForToken } from "./supabase.js";

function getToken(req) {
  const header = req.headers.authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7) : null;
}

export async function requireAuth(req, res, next) {
  const token = getToken(req);
  if (!token) return res.status(401).json({ error: "Authentication required" });

  const client = supabaseForToken(token);
  const { data, error } = await client.auth.getUser(token);

  if (error || !data.user) {
    return res.status(401).json({ error: "Invalid or expired session" });
  }

  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  const isAdmin = data.user.app_metadata?.role === "admin";
  if (!isAdmin || (adminEmail && data.user.email?.toLowerCase() !== adminEmail)) {
    return res.status(403).json({ error: "Admin access required" });
  }

  req.auth = { token, user: data.user, client };
  next();
}

export function getBearerToken(req) {
  return getToken(req);
}
