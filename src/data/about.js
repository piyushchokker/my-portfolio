import CollegePhoto from "../assets/img/College.webp";
import SundropPhoto from "../assets/img/SundropBrands.jpg";
import OfferLetterAskOllie from "../assets/img/offerletter_askollie.jpeg";
import KrmuFront from "../assets/img/krmu_front.webp";

// Short version for the home page — two sentences, no more.
export const shortBio =
  "I build production AI systems — agentic workflows, retrieval-augmented generation and efficient LLM deployment. Most recently I shipped AskOllie, a university assistant used by ~8,000 people a month with sub-second responses.";

// Long-form story for the About page.
export const intro = [
  "Ever since I was a kid watching JARVIS on screen, I have been fascinated by intelligent systems that can perceive context, reason through ambiguity, and take meaningful actions to assist people.",
  "Today I bridge the gap between machine learning research and production engineering — taking ideas from formulation to hardened, scalable deployments with Agentic AI, modern LLM architectures, vector databases and computer vision.",
  "Whether it's AskOllie — a university assistant serving ~8,000 monthly users with sub-second latency — or quantized models running on NVIDIA DGX Spark, I value practical reliability, measurable performance and clean system architecture over hype."
];

export const education = [
  { degree: "Master of Computer Applications", school: "K.R. Mangalam University · AI & Machine Learning", period: "2023 – 2025" },
  { degree: "Bachelor of Computer Applications", school: "AI & Data Science", period: "2020 – 2023" }
];

export const coreFocus = [
  "Agentic workflows & multi-turn reasoning",
  "Production RAG & low-latency vector search",
  "Quantized LLM deployment (vLLM, Triton)",
  "Computer vision & real-time human interaction"
];

export const skills = [
  {
    category: "AI & Machine Learning",
    items: ["Agentic AI", "RAG Systems", "LLMs", "LangGraph", "LangChain", "PyTorch", "TensorFlow", "Scikit-Learn", "Hugging Face", "OpenCV", "vLLM", "Triton Server"]
  },
  {
    category: "Backend & Systems",
    items: ["Python", "FastAPI", "AsyncIO", "REST APIs", "WebSockets", "Docker", "PostgreSQL", "Supabase", "Redis", "Qdrant"]
  },
  {
    category: "Frontend & Cloud",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Amazon SageMaker", "Google Cloud Run", "AWS", "Vercel", "Git / GitHub CI/CD"]
  },
  {
    category: "Data & Automation",
    items: ["SQL", "Pandas", "NumPy", "Power BI", "Tableau", "Selenium", "BeautifulSoup", "Excel Automation"]
  }
];

export const achievements = [
  "2nd place out of 150 participants in the University Tech Quiz Competition.",
  "1st position at the School Tech Exhibition for a self-built compact sound amplifier.",
  "Presented the Invisible Table Mouse (PhantomPointer) at Mind Menders."
];

export const journey = [
  {
    step: "01",
    period: "2020 – 2023",
    kicker: "Undergraduate Foundation",
    title: "BCA — AI & Data Science",
    body: "Built a foundation in machine learning, mathematics, data structures and neural networks — where I first saw how biological principles inspire modern computational architectures.",
    image: CollegePhoto,
    imageAlt: "Undergraduate campus",
    tags: ["Mathematics", "Neural Networks", "Data Structures"]
  },
  {
    step: "02",
    period: "2023",
    kicker: "Process Automation",
    title: "MIS Automation · Sundrop Brands",
    body: "Automated operational reporting with Python, cutting manual processing time by over 70%, and unified Amazon and Flipkart sales and inventory feeds for procurement forecasting.",
    image: SundropPhoto,
    imageAlt: "Sundrop Brands",
    tags: ["Python", "Automation", "Marketplace APIs"]
  },
  {
    step: "03",
    period: "2023 – 2025",
    kicker: "Postgraduate Specialization",
    title: "MCA — AI & Machine Learning · KRMU",
    body: "Went deeper into deep learning, LLMs, RAG, agentic systems and production deployment, with hands-on work on NVIDIA DGX Spark infrastructure.",
    image: KrmuFront,
    imageAlt: "K.R. Mangalam University",
    tags: ["Deep Learning", "LLMs", "PyTorch", "HPC"]
  },
  {
    step: "04",
    period: "2024",
    kicker: "Production RAG at Scale",
    title: "AskOllie · AI & Software Development Intern",
    body: "Shipped a university AI assistant for ~8,000 monthly users with custom retrieval orchestration, sub-60 ms vector search and a 3-layer cache that brought latency to 700–1000 ms.",
    image: OfferLetterAskOllie,
    imageAlt: "AskOllie internship offer letter",
    tags: ["Next.js 16", "FastAPI", "Qdrant", "RAGAS"]
  },
  {
    step: "05",
    period: "2024 – Present",
    kicker: "Advanced AI Engineering",
    title: "Full Stack AI Developer Intern · Krid.ai",
    body: "Building production full-stack AI applications — agentic workflows, external API integrations, databases and cloud infrastructure that automate complex business processes.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRL0sDKABl_IXbZgs8SeS3OZyycTTtrOdyG21aPSDdlA&s=10",
    imageAlt: "Krid.ai",
    tags: ["Agentic AI", "FastAPI", "React", "Vector DBs"]
  }
];
