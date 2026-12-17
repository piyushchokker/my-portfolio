import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  createDailyUpdate,
  createPost,
  deleteDailyUpdate as deleteDailyUpdateApi,
  deletePost as deletePostApi,
  fetchContent,
  getAccessToken,
  loginWithPassword,
  logout as logoutApi,
  updatePost as updatePostApi,
  updateSiteStatus
} from "../../lib/api";

const defaultPosts = [
  {
    id: "askollie",
    day: "15",
    month: "OCT 24",
    title: "askoliie: Engineering a Production RAG Chatbot for 8,000+ Users",
    category: "Projects",
    categoryDisplay: "Major Projects · RAG",
    image: "/Image/kchat_chat.png",
    snapshot: [
      "Built a production-ready AI-powered university assistant serving ~8,000 monthly users.",
      "Engineered custom RAG orchestration replacing LangChain/LlamaIndex with metadata-filtered Qdrant vector retrieval.",
      "Implemented a 3-layer caching architecture (session, semantic, runtime) achieving 700–1000ms total API response time.",
      "Evaluated generation faithfulness and answer relevancy using RAGAS frameworks."
    ],
    excerpt: "Developing askoliie taught me the realities of production AI engineering: handling high concurrency, document ingestion pipelines, vector database partitioning, and building deterministic guardrails around probabilistic LLM responses.",
    tags: ["Next.js 16", "FastAPI", "Qdrant", "Redis", "Python", "Supabase Auth"],
    author: "Piyush Chokker",
    github: "https://github.com/piyushchokker",
    live: "",
    slug: "/projects/askollie"
  },
  {
    id: "agentic-voice",
    day: "08",
    month: "OCT 24",
    title: "Agentic Voice Orchestrator: Multi-Tenant Outbound AI Calling Platform",
    category: "Projects",
    categoryDisplay: "Major Projects · Agentic AI",
    image: "/Image/agenticVoice.png",
    snapshot: [
      "Engineered a production-ready, multi-tenant AI voice orchestration platform for intelligent outbound campaigns.",
      "Implemented FastAPI backend with LangGraph for multi-turn stateful conversational agent workflows.",
      "Integrated Twilio and Vapi AI for high-fidelity, real-time voice streaming and telephony lifecycle events.",
      "Containerized with Docker and deployed on Google Cloud Run with PostgreSQL (Supabase) data isolation."
    ],
    excerpt: "Modern outbound communications require more than scripted bots. The Agentic Voice Orchestrator allows enterprises to define stateful decision trees, trigger real-time tool calls during live calls, and store complete audit trails.",
    tags: ["Python", "FastAPI", "LangGraph", "Twilio", "Vapi AI", "Docker", "GCP"],
    author: "Piyush Chokker",
    github: "https://github.com/piyushchokker",
    live: "",
    slug: "/projects/agentic-voice"
  },
  {
    id: "krid-ai-experience",
    day: "01",
    month: "SEP 24",
    title: "Building Production AI Systems at Krid.ai",
    category: "Experience",
    categoryDisplay: "Work Experience",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRL0sDKABl_IXbZgs8SeS3OZyycTTtrOdyG21aPSDdlA&s=10",
    snapshot: [
      "Developing production-ready full-stack AI applications with modern web frameworks and LLMs.",
      "Building scalable backend APIs, responsive interfaces, and AI-powered enterprise workflow automation.",
      "Designing agentic workflows and integrating external APIs, vector stores, and cloud infrastructure."
    ],
    excerpt: "As a Full Stack AI Developer Intern at Krid.ai, I work on bridging cutting-edge LLM capabilities with hardened enterprise software architectures, taking autonomous agents from experimental scripts to resilient user-facing products.",
    tags: ["Agentic AI", "Full Stack", "LLMs", "FastAPI", "React", "Vector DBs"],
    author: "Piyush Chokker",
    linkText: "View Experience",
    slug: "/experience"
  },
  {
    id: "dgx-spark-deployment",
    day: "18",
    month: "AUG 24",
    title: "Model Deployment & Inference Optimization on NVIDIA DGX Spark",
    category: "Projects",
    categoryDisplay: "Major Projects · AI Systems",
    image: "/Image/dgx.jpeg",
    snapshot: [
      "Configured NVIDIA DGX Spark infrastructure with Triton Inference Server.",
      "Deployed quantized large language models using vLLM for optimized inference throughput.",
      "Trained computer vision models on 13,000+ images for sports classification."
    ],
    excerpt: "High-performance AI requires deep familiarity with hardware acceleration. Using NVIDIA DGX Spark and vLLM allowed us to benchmark latency, manage KV-cache memory limits, and squeeze maximum tokens per second out of server-grade GPUs.",
    tags: ["NVIDIA DGX Spark", "Triton Inference", "vLLM", "PyTorch", "Quantization"],
    author: "Piyush Chokker",
    github: "https://github.com/piyushchokker",
    slug: "/projects/dgx-spark"
  },
  {
    id: "sundrop-automation",
    day: "12",
    month: "JUL 24",
    title: "MIS Automation & Supply Forecasting at Sundrop Brands",
    category: "Experience",
    categoryDisplay: "Work Experience",
    image: "/Image/sundrop_brands.jpg",
    snapshot: [
      "Engineered reporting automation using Python scripts, cutting manual processing time by over 70%.",
      "Integrated marketplace sales and inventory data from Amazon and Flipkart APIs for procurement planning.",
      "Conducted operational data validation to identify supply chain bottlenecks and improve inventory turnover."
    ],
    excerpt: "At Sundrop Brands, automation wasn't just about writing scripts — it was about translating messy commercial data across disparate marketplace channels into actionable intelligence for executive decision-makers.",
    tags: ["Python", "Automation", "E-commerce APIs", "PostgreSQL", "Pandas"],
    author: "Piyush Chokker",
    linkText: "View Experience",
    slug: "/experience"
  },
  {
    id: "phantom-pointer",
    day: "04",
    month: "JUN 24",
    title: "PhantomPointer: Real-Time Hand Gesture Virtual Mouse via OpenCV",
    category: "Projects",
    categoryDisplay: "Major Projects · Computer Vision",
    image: "/Image/phantonpointer.jpeg",
    snapshot: [
      "Developed an invisible mouse interface using computer vision to replace physical mice.",
      "Engineered real-time hand landmark detection and motion tracking with sub-15ms latency.",
      "Implemented robust gesture mapping for cursor navigation, left/right clicks, and scrolling."
    ],
    excerpt: "PhantomPointer reimagines human-computer interaction by turning any flat desktop surface into a touchless trackpad using standard webcam feeds and real-time computer vision heuristics.",
    tags: ["Python", "OpenCV", "Computer Vision", "Human-Computer Interaction"],
    author: "Piyush Chokker",
    github: "https://github.com/piyushchokker",
    slug: "/projects/phantom-pointer"
  },
  {
    id: "mistral-sagemaker",
    day: "19",
    month: "MAY 24",
    title: "Fine-Tuning Mistral 7B on Amazon SageMaker with QLoRA",
    category: "Projects",
    categoryDisplay: "Major Projects · LLMs",
    image: "/Image/mistral.png",
    snapshot: [
      "Fine-tuned Mistral 7B using parameter-efficient adapters (LoRA & QLoRA) on Amazon SageMaker.",
      "Achieved 65% reduction in training VRAM overhead while preserving foundational reasoning.",
      "Evaluated custom domain datasets using automated evaluation harnesses."
    ],
    excerpt: "Parameter-efficient fine-tuning (PEFT) makes open-weight models viable for specialized production domains. This project explores the end-to-end setup on AWS SageMaker from dataset preprocessing to deployment.",
    tags: ["Mistral 7B", "LoRA / QLoRA", "Amazon SageMaker", "Hugging Face"],
    author: "Piyush Chokker",
    github: "https://github.com/piyushchokker",
    slug: "/projects/mistral-sagemaker"
  },
  {
    id: "freedom-from-known",
    day: "28",
    month: "APR 24",
    title: "Reflections on J. Krishnamurti's 'Freedom from the Known'",
    category: "Bookshelf",
    categoryDisplay: "Bookshelf & Philosophy",
    image: "https://m.media-amazon.com/images/I/71tAHjMNWUL._SL1169_.jpg",
    snapshot: [
      "Understanding the mechanical nature of thought and psychological conditioning.",
      "The illusion of separation between the observer and the observed.",
      "Why real intelligence begins when knowledge recognizes its own boundaries."
    ],
    excerpt: "Krishnamurti argues that psychological conditioning prevents us from seeing reality directly. In software engineering and AI, where we constantly build models of the world, recognizing the boundaries of thought is essential to creative insight.",
    tags: ["Philosophy", "J. Krishnamurti", "Mind & Conditioning", "Bookshelf"],
    author: "Piyush Chokker",
    linkText: "Read Bookshelf",
    slug: "/bookshelf"
  }
];

const defaultDailyUpdates = [
  {
    id: "daily-1",
    date: "Oct 25, 2024",
    text: "Benchmarked 4-bit AWQ quantized models on vLLM. Seeing 35% lower TTFT (Time to First Token) on consumer GPUs with almost zero perplexity loss.",
    tag: "AI Systems"
  },
  {
    id: "daily-2",
    date: "Oct 22, 2024",
    text: "Refactored LangGraph agent state machine for multi-tenant voice routing. Deterministic state validation avoids infinite loops during live telephony fallback.",
    tag: "Agentic AI"
  },
  {
    id: "daily-3",
    date: "Oct 19, 2024",
    text: "AskOllie crossed 8,500 monthly queries across campus. Evaluating edge query caching layers to keep p95 latency under 800ms.",
    tag: "Production RAG"
  },
  {
    id: "daily-4",
    date: "Oct 16, 2024",
    text: "Reading Krishnamurti again: 'The ability to observe without evaluating is the highest form of intelligence.' Good reminder when debugging complex systems.",
    tag: "Philosophy"
  }
];

const defaultStatus = {
  activeStatus: "Building & Researching",
  buildingTitle: "Agentic Voice Orchestrator",
  buildingDesc: "Stateful outbound calling platform with FastAPI, LangGraph, Twilio & Vapi AI.",
  researchTopic: "Speculative decoding & KV Cache memory optimization on GPU hardware.",
  readingTitle: "White Nights",
  readingAuthor: "Fyodor Dostoevsky",
  readingNote: "A solitary dreamer wandering St. Petersburg — exploring human longing and fleeting connections.",
  readingCover: "https://static.wixstatic.com/media/2d8b50_c3a6720ca5a144cd93404eb3f695b7bc~mv2.webp/v1/fill/w_568,h_852,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/2d8b50_c3a6720ca5a144cd93404eb3f695b7bc~mv2.webp",
  metricBadge: "~8,000 monthly users on AskOllie"
};

export const useContentStore = create(
  persist(
    (set, get) => ({
      posts: defaultPosts,
      dailyUpdates: defaultDailyUpdates,
      status: defaultStatus,
      isAuthenticated: Boolean(getAccessToken()),

      // Authentication
      login: async (email, password) => {
        await loginWithPassword(email, password);
        set({ isAuthenticated: true });
        return true;
      },
      logout: () => {
        logoutApi();
        set({ isAuthenticated: false });
      },
      loadContent: async () => {
        const content = await fetchContent();
        const remotePosts = content.posts.map((post) => ({
            ...post,
            image: post.image_url,
            github: post.github_url,
            live: post.live_url,
            snapshot: post.metadata?.snapshot || [],
            categoryDisplay: post.metadata?.categoryDisplay || post.category,
            sourceSlug: post.slug,
            slug: post.metadata?.path || `/blog/${post.slug}`,
            day: new Date(post.published_at || post.created_at).getDate().toString().padStart(2, "0"),
            month: new Date(post.published_at || post.created_at).toLocaleDateString("en-US", { month: "short", year: "2-digit" }).toUpperCase()
          }));
        const remoteDailyUpdates = content.dailyUpdates.map((item) => ({
            ...item,
            date: new Date(item.published_at || item.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
          }));
        set({
          posts: remotePosts.length ? remotePosts : get().posts,
          dailyUpdates: remoteDailyUpdates.length ? remoteDailyUpdates : get().dailyUpdates,
          status: { ...get().status, ...content.status }
        });
        return content;
      },

      // Daily Updates
      addDailyUpdate: async (update) => {
        const { item } = await createDailyUpdate(update);
        set({ dailyUpdates: [item, ...get().dailyUpdates] });
      },
      deleteDailyUpdate: async (id) => {
        await deleteDailyUpdateApi(id);
        set({ dailyUpdates: get().dailyUpdates.filter((u) => u.id !== id) });
      },

      // Status Widget
      updateStatus: async (newStatus) => {
        await updateSiteStatus(newStatus);
        set({ status: { ...get().status, ...newStatus } });
      },

      // Blog & Project Posts
      addPost: async (newPost) => {
        const { post } = await createPost(newPost);
        set({
          posts: [{
            ...post,
            image: post.image_url,
            github: post.github_url,
            live: post.live_url,
            snapshot: post.metadata?.snapshot || [],
            categoryDisplay: post.category,
            sourceSlug: post.slug,
            slug: `/blog/${post.slug}`,
            day: new Date(post.published_at || post.created_at).getDate().toString().padStart(2, "0"),
            month: new Date(post.published_at || post.created_at).toLocaleDateString("en-US", { month: "short", year: "2-digit" }).toUpperCase()
          }, ...get().posts]
        });
      },
      updatePost: async (id, updatedPost) => {
        const { post } = await updatePostApi(id, updatedPost);
        const normalized = {
          ...post,
          image: post.image_url,
          github: post.github_url,
          live: post.live_url,
          snapshot: post.metadata?.snapshot || [],
          categoryDisplay: post.metadata?.categoryDisplay || post.category,
          sourceSlug: post.slug,
          slug: post.metadata?.path || `/blog/${post.slug}`,
          day: new Date(post.published_at || post.created_at).getDate().toString().padStart(2, "0"),
          month: new Date(post.published_at || post.created_at).toLocaleDateString("en-US", { month: "short", year: "2-digit" }).toUpperCase()
        };
        set({ posts: get().posts.map((item) => item.id === id ? normalized : item) });
        return normalized;
      },
      deletePost: async (id) => {
        await deletePostApi(id);
        set({ posts: get().posts.filter((p) => p.id !== id) });
      }
    }),
    {
      name: "piyush-portfolio-content-store"
    }
  )
);
