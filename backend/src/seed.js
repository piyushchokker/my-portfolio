import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const posts = [
  {
    slug: "askollie",
    title: "askoliie: Engineering a Production RAG Chatbot for 8,000+ Users",
    category: "Projects",
    excerpt: "Developing askoliie taught me the realities of production AI engineering: high concurrency, ingestion pipelines, vector database partitioning, and deterministic guardrails around probabilistic LLM responses.",
    content: "Built a production-ready AI-powered university assistant serving ~8,000 monthly users.\n\nEngineered custom RAG orchestration with metadata-filtered Qdrant retrieval.\n\nImplemented session, semantic, and runtime caching layers.",
    tags: ["Next.js 16", "FastAPI", "Qdrant", "Redis", "Python", "Supabase Auth"],
    imagePath: "public/Image/kchat_chat.png",
    github_url: "https://github.com/piyushchokker"
  },
  {
    slug: "agentic-voice",
    title: "Agentic Voice Orchestrator: Multi-Tenant Outbound AI Calling Platform",
    category: "Projects",
    excerpt: "A multi-tenant AI voice orchestration platform for intelligent outbound campaigns, stateful workflows, real-time telephony, and complete audit trails.",
    content: "Engineered a production-ready multi-tenant platform.\n\nImplemented FastAPI with LangGraph for stateful conversational workflows.\n\nIntegrated Twilio and Vapi AI for real-time voice streaming.",
    tags: ["Python", "FastAPI", "LangGraph", "Twilio", "Vapi AI", "Docker", "GCP"],
    imagePath: "public/Image/agenticVoice.png",
    github_url: "https://github.com/piyushchokker"
  },
  {
    slug: "dgx-spark-deployment",
    title: "Model Deployment & Inference Optimization on NVIDIA DGX Spark",
    category: "Projects",
    excerpt: "High-performance AI infrastructure work using Triton, vLLM, quantized models, and GPU benchmarking to improve inference throughput.",
    content: "Configured NVIDIA DGX Spark with Triton Inference Server.\n\nDeployed quantized large language models using vLLM.\n\nTrained computer vision models on 13,000+ images.",
    tags: ["NVIDIA DGX Spark", "Triton Inference", "vLLM", "PyTorch", "Quantization"],
    imagePath: "public/Image/dgx.jpeg",
    github_url: "https://github.com/piyushchokker"
  },
  {
    slug: "sundrop-automation",
    title: "MIS Automation & Supply Forecasting at Sundrop Brands",
    category: "Experience",
    excerpt: "Translated messy commercial data across marketplace channels into actionable intelligence for executive decision-makers.",
    content: "Engineered reporting automation using Python, cutting manual processing time by over 70%.\n\nIntegrated marketplace sales and inventory data from Amazon and Flipkart APIs.",
    tags: ["Python", "Automation", "E-commerce APIs", "PostgreSQL", "Pandas"],
    imagePath: "src/assets/img/SundropBrands.jpg"
  },
  {
    slug: "phantom-pointer",
    title: "PhantomPointer: Real-Time Hand Gesture Virtual Mouse via OpenCV",
    category: "Projects",
    excerpt: "A touchless mouse interface using real-time hand landmark detection, motion tracking, and gesture mapping.",
    content: "Developed an invisible mouse interface using computer vision.\n\nEngineered real-time hand landmark detection with sub-15ms latency.\n\nImplemented gesture mapping for cursor navigation, clicking, and scrolling.",
    tags: ["Python", "OpenCV", "Computer Vision", "Human-Computer Interaction"],
    imagePath: "public/Image/phantonpointer.jpeg",
    github_url: "https://github.com/piyushchokker"
  },
  {
    slug: "mistral-sagemaker",
    title: "Fine-Tuning Mistral 7B on Amazon SageMaker with QLoRA",
    category: "Projects",
    excerpt: "An end-to-end exploration of parameter-efficient fine-tuning, dataset preprocessing, and evaluation on Amazon SageMaker.",
    content: "Fine-tuned Mistral 7B using LoRA and QLoRA.\n\nAchieved a 65% reduction in training VRAM overhead.\n\nEvaluated custom domain datasets with automated harnesses.",
    tags: ["Mistral 7B", "LoRA / QLoRA", "Amazon SageMaker", "Hugging Face"],
    imagePath: "public/Image/mistral.png",
    github_url: "https://github.com/piyushchokker"
  },
  {
    slug: "freedom-from-known",
    title: "Reflections on J. Krishnamurti's 'Freedom from the Known'",
    category: "Bookshelf",
    excerpt: "Reflections on conditioning, observation, and why recognizing the boundaries of thought matters in software engineering and AI.",
    content: "Understanding the mechanical nature of thought and psychological conditioning.\n\nThe illusion of separation between the observer and the observed.\n\nWhy intelligence begins when knowledge recognizes its own boundaries.",
    tags: ["Philosophy", "J. Krishnamurti", "Mind & Conditioning", "Bookshelf"]
  }
];

const dailyUpdates = [
  { text: "Benchmarked 4-bit AWQ quantized models on vLLM. Seeing 35% lower TTFT on consumer GPUs with almost zero perplexity loss.", tag: "AI Systems" },
  { text: "Refactored LangGraph agent state machine for multi-tenant voice routing. Deterministic state validation avoids infinite loops during telephony fallback.", tag: "Agentic AI" },
  { text: "AskOllie crossed 8,500 monthly queries across campus. Evaluating edge query caching layers to keep p95 latency under 800ms.", tag: "Production RAG" },
  { text: "Reading Krishnamurti again. A useful reminder when debugging complex systems: observe without rushing to evaluate.", tag: "Philosophy" }
];

const status = {
  activeStatus: "Building & Researching",
  buildingTitle: "Agentic Voice Orchestrator",
  buildingDesc: "Stateful outbound calling platform with FastAPI, LangGraph, Twilio & Vapi AI.",
  researchTopic: "Speculative decoding & KV Cache memory optimization on GPU hardware.",
  readingTitle: "White Nights",
  readingAuthor: "Fyodor Dostoevsky",
  readingNote: "A solitary dreamer wandering St. Petersburg — exploring human longing and fleeting connections.",
  metricBadge: "~8,000 monthly users on AskOllie"
};

async function main() {
  const { SUPABASE_URL, SUPABASE_ANON_KEY, ADMIN_EMAIL, SEED_ADMIN_PASSWORD } = process.env;
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !ADMIN_EMAIL || !SEED_ADMIN_PASSWORD) {
    throw new Error("SUPABASE_URL, SUPABASE_ANON_KEY, ADMIN_EMAIL, and SEED_ADMIN_PASSWORD are required");
  }

  const authClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false } });
  const { data: auth, error: authError } = await authClient.auth.signInWithPassword({ email: ADMIN_EMAIL, password: SEED_ADMIN_PASSWORD });
  if (authError) throw authError;

  const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false },
    global: { headers: { Authorization: `Bearer ${auth.session.access_token}` } }
  });

  for (const post of posts) {
    let image_url = null;
    let published_at = new Date().toISOString();
    const { data: existingPost, error: existingPostError } = await db
      .from("posts")
      .select("image_url, published_at")
      .eq("slug", post.slug)
      .maybeSingle();
    if (existingPostError) throw existingPostError;
    published_at = existingPost?.published_at || published_at;

    if (post.imagePath) {
      const file = await fs.readFile(path.resolve(process.cwd(), "..", post.imagePath));
      const storagePath = `posts/${post.slug}${path.extname(post.imagePath)}`;
      const { error: uploadError } = await db.storage.from("portfolio-media").upload(storagePath, file, { upsert: true, contentType: "image/*" });
      if (uploadError) throw uploadError;
      image_url = `${SUPABASE_URL}/storage/v1/object/public/portfolio-media/${storagePath}`;
    } else {
      image_url = existingPost?.image_url || null;
    }

    const { error } = await db.from("posts").upsert({
      slug: post.slug, title: post.title, category: post.category, excerpt: post.excerpt,
      content: post.content, tags: post.tags, image_url, github_url: post.github_url || null,
      status: "published", author_id: auth.user.id, published_at
    }, { onConflict: "slug" });
    if (error) throw error;
  }

  for (const update of dailyUpdates) {
    const { error: deleteExistingError } = await db
      .from("daily_updates")
      .delete()
      .eq("author_id", auth.user.id)
      .eq("text", update.text);
    if (deleteExistingError) throw deleteExistingError;

    const { error } = await db.from("daily_updates").insert({ ...update, author_id: auth.user.id });
    if (error) throw error;
  }

  const { error: statusError } = await db.from("site_settings").upsert({ key: "status", value: status, updated_by: auth.user.id });
  if (statusError) throw statusError;
  console.log(`Seeded ${posts.length} posts, ${dailyUpdates.length} daily updates, and site status.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
