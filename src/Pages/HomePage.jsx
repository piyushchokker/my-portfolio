import { Link } from "react-router-dom";
import { useEffect } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import StatusWidget from "../Components/StatusWidget";
import { useContentStore } from "../store/zustand/useContentStore";
import SundropPhoto from "../assets/img/SundropBrands.jpg";

const posts = [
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
    image: SundropPhoto,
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

export default function HomePage() {
  const dynamicPosts = useContentStore((state) => state.posts);
  const displayPosts = dynamicPosts && dynamicPosts.length > 0 ? dynamicPosts : posts;

  useEffect(() => {
    useContentStore.getState().loadContent().catch(() => {
      // Keep the bundled content available if the API is temporarily unavailable.
    });
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col justify-between">
      <div>
        <Header />

        {/* Main Content Layout with Currently Building & Reading Widget */}
        <main className="max-w-[1540px] mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-10 xl:gap-14 w-full">
            {/* Left: Blog / Work Stream (Far Left) */}
            <div className="flex-1 w-full max-w-4xl space-y-12">
              {displayPosts.map((post) => (
                <article
                  key={post.id}
                  className="border-b border-gray-200 pb-10 last:border-b-0"
                >
                  <div className="flex flex-col sm:flex-row items-start gap-5">
                    {/* Date Badge (Anand Ranganathan Signature Box) */}
                    <div className="date_of_post shrink-0">
                      <span className="day_post">{post.day}</span>
                      <span className="month_post">{post.month}</span>
                    </div>

                    {/* Post Content */}
                    <div className="flex-1 min-w-0">
                      <header className="mb-3">
                        <h2 className="text-xl sm:text-2xl font-bold text-[#333333] hover:text-[#F15A23] transition-colors leading-snug">
                          <Link to={post.slug || "/"}>{post.title}</Link>
                        </h2>
                      </header>

                      {/* Featured Thumbnail */}
                      {post.image && (
                        <div className="my-4 overflow-hidden rounded border border-gray-200 bg-gray-50 max-h-[320px] flex items-center justify-center">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover max-h-[320px] transition-transform duration-300 hover:scale-[1.02]"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        </div>
                      )}

                      {/* Snapshot Callout Card (Signature Anand Ranganathan Feature) */}
                      {post.snapshot && (
                        <div className="snapshot-card">
                          <div className="snapshot-header">
                            <h5>Snapshot</h5>
                          </div>
                          <div className="snapshot-text">
                            <ul>
                              {post.snapshot.map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* Excerpt */}
                      <p className="text-[14.5px] text-[#4a4a4a] leading-relaxed mb-4">
                        {post.excerpt}
                      </p>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3 my-4">
                        {post.github && (
                          <a
                            href={post.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-dark"
                          >
                            <FaGithub size={13} />
                            Source Code
                          </a>
                        )}
                        {post.live && (
                          <a
                            href={post.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-accent"
                          >
                            <FaExternalLinkAlt size={12} />
                            Live Demo
                          </a>
                        )}
                        <Link
                          to={post.slug || "/"}
                          className="text-xs font-bold text-[#F15A23] hover:text-[#FF5D2A] uppercase tracking-wider inline-flex items-center gap-1 ml-1"
                        >
                          {post.linkText || "Read more →"}
                        </Link>
                      </div>

                      {/* Entry Meta */}
                      <footer className="entry-meta">
                        <span>
                          By <strong className="text-[#444444]">{post.author}</strong>
                        </span>
                        <span>
                          Category: <span className="text-[#F15A23] font-medium">{post.categoryDisplay}</span>
                        </span>
                        {post.tags && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 flex-wrap">
                            {post.tags.slice(0, 4).map((t) => (
                              <span
                                key={t}
                                className="bg-gray-100 text-[#555555] px-2 py-0.5 rounded text-[11px] font-mono"
                              >
                                {t}
                              </span>
                            ))}
                          </span>
                        )}
                      </footer>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right: Currently Building & Reading Status Widget */}
            <StatusWidget />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
