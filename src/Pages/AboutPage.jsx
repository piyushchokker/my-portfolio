import Header from "../Components/Header";
import Footer from "../Components/Footer";
import PiyushPhoto from "../assets/img/Piyush.png";
import CollegePhoto from "../assets/img/College.png";
import SundropPhoto from "../assets/img/SundropBrands.jpg";
import OfferLetterAskOllie from "../assets/img/offerletter_askollie.jpeg";
import KrmuFront from "../assets/img/krmu_front.jpeg";
import { FaGraduationCap } from "react-icons/fa";
import { FiDownload, FiMail, FiMapPin } from "react-icons/fi";

const storyBeats = [
  {
    step: "01",
    period: "2020 - 2023",
    kicker: "Undergraduate Foundation",
    title: "Bachelor of Computer Applications AI & Data Science",
    body: "Built a solid foundation in Machine Learning, Mathematics, Data Structures, and Artificial Neural Networks. This is where I first understood how biological neuronal principles inspire modern computational architectures, laying the bedrock for my software engineering journey.",
    image: CollegePhoto,
    imageAlt: "Undergraduate Education",
    tags: ["Mathematics", "Neural Networks", "Data Structures", "Algorithms"]
  },
  {
    step: "02",
    period: "2023",
    kicker: "Process Automation",
    title: "MIS Automation Engineer · Sundrop Brands",
    body: "Engineered operational reporting automation using Python and data pipelines, reducing manual processing time by over 70%. Integrated marketplace sales and inventory feeds across Amazon and Flipkart APIs for procurement and demand forecasting.",
    image: SundropPhoto,
    imageAlt: "Sundrop Brands Experience",
    tags: ["Python", "Automation", "E-commerce APIs", "Pandas", "PostgreSQL"]
  },
  {
    step: "03",
    period: "2023 - 2025",
    kicker: "Postgraduate Specialization",
    title: "Master of Computer Applications (AI & Machine Learning) · KRMU",
    body: "Pursued an MCA specializing in Artificial Intelligence & Machine Learning to dive deeper into Deep Learning, LLMs, RAG, Agentic AI Systems, and Production AI Deployment. Built hands-on projects deployed on server hardware like NVIDIA DGX Spark infrastructure.",
    image: KrmuFront,
    imageAlt: "Master's Degree at KRMU",
    tags: ["Deep Learning", "LLMs", "PyTorch", "High-Performance Computing"]
  },
  {
    step: "04",
    period: "2024",
    kicker: "Production RAG at Scale",
    title: "AI & Software Development Intern · AskOllie (KRMU)",
    body: "Developed an AI-powered university assistant serving ~8,000 monthly users. Replaced LangChain and LlamaIndex with custom retrieval orchestration. Implemented metadata-filtered Qdrant vector retrieval achieving sub-60ms document retrieval and a 3-layer caching system that reduced API latency to 700-1000ms.",
    image: OfferLetterAskOllie,
    imageAlt: "AskOllie Internship Offer Letter",
    tags: ["Next.js 16", "FastAPI", "Qdrant", "Redis", "RAGAS"]
  },
  {
    step: "05",
    period: "2024 - Present",
    kicker: "Advanced AI Engineering",
    title: "Full Stack AI Developer Intern · Krid.ai",
    body: "Developing production-ready full-stack AI applications using modern web technologies and LLMs. Designing agentic AI workflows, integrating external APIs, databases, and cloud infrastructure to automate complex enterprise business processes.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRL0sDKABl_IXbZgs8SeS3OZyycTTtrOdyG21aPSDdlA&s=10",
    imageAlt: "Krid.ai Experience",
    tags: ["Agentic AI", "FastAPI", "React", "Vector DBs", "Cloud Infrastructure"]
  }
];

const technicalSkills = [
  { category: "AI & Machine Learning", items: ["Agentic AI", "RAG Systems", "LLMs", "LangGraph", "LangChain", "Computer Vision (OpenCV)", "PyTorch", "vLLM", "Triton Server", "Hugging Face"] },
  { category: "Backend & Systems", items: ["Python", "FastAPI", "AsyncIO", "REST APIs", "WebSockets", "Docker", "PostgreSQL", "Supabase", "Redis", "Qdrant"] },
  { category: "Frontend & Cloud", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Amazon SageMaker", "Google Cloud Run", "Git / GitHub"] },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col justify-between">
      <div>
        <Header />

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          {/* Page Heading (Fruitful Theme Style) */}
          <div className="border-b border-gray-200 pb-6 mb-10">
            <span className="text-xs font-bold text-[#F15A23] uppercase tracking-widest block mb-1">
              Biography & Background
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#333333]">
              About Piyush Chokker
            </h1>
            <p className="text-[#666666] text-base mt-2 max-w-3xl leading-relaxed">
              AI Engineer based in Gurugram, India. Focused on turning modern machine learning research into dependable, production-grade applications.
            </p>
          </div>

          {/* 2-Column Section: Left (Portrait & Info), Right (Bio, Skills & Vision) */}
          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-12 items-start mb-16">
            {/* Left Column: Portrait & Details */}
            <div className="space-y-6">
              <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm text-center">
                <div className="w-full bg-[#f8f9fa] border-b border-gray-200 overflow-hidden">
                  <img
                    src={PiyushPhoto}
                    alt="Piyush Chokker"
                    className="w-full h-auto block"
                  />
                </div>
                <div className="p-5">
                  <h2 className="text-xl font-bold text-[#333333] mb-1">Piyush Chokker</h2>
                  <p className="text-xs text-[#F15A23] font-semibold uppercase tracking-wider mb-3">
                    AI Engineer & Systems Developer
                  </p>
                  <div className="text-left border-t border-gray-200 pt-3 text-xs text-[#555555] space-y-2">
                    <p className="flex items-center gap-2">
                      <FiMapPin className="text-[#F15A23] shrink-0" />
                      <span>Gurugram, Haryana, India</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <FiMail className="text-[#F15A23] shrink-0" />
                      <a href="mailto:piyushchokker@gmail.com" className="hover:underline">
                        piyushchokker@gmail.com
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <FaGraduationCap className="text-[#F15A23] shrink-0" />
                      <span>MCA in AI & Machine Learning</span>
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <a
                      href="/piyushchokker.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-dark w-full justify-center"
                    >
                      <FiDownload size={13} />
                      Download Resume
                    </a>
                  </div>
                </div>
              </div>

              {/* Snapshot Quick Info Box */}
              <div className="snapshot-card">
                <div className="snapshot-header">
                  <h5>Core Focus</h5>
                </div>
                <div className="snapshot-text">
                  <ul>
                    <li>Agentic workflows & multi-turn reasoning</li>
                    <li>Production RAG & low-latency vector search</li>
                    <li>Quantized LLM deployment (vLLM, Triton)</li>
                    <li>Computer vision & real-time human interaction</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Bio, Skills, and Vision */}
            <div className="space-y-10">
              {/* Introduction Narrative */}
              <div>
                <h3 className="text-xl font-bold text-[#333333] border-b border-[#F15A23] pb-2 mb-4">
                  Introduction
                </h3>
                <p className="text-[15px] text-[#4a4a4a] leading-relaxed mb-4">
                  Ever since I was a kid watching JARVIS on screen, I have been deeply fascinated by intelligent systems that can perceive context, reason through ambiguity, and take meaningful actions to assist humans.
                </p>
                <p className="text-[15px] text-[#4a4a4a] leading-relaxed mb-4">
                  Today, as an AI Engineer from India, I bridge the gap between theoretical machine learning and production engineering. I take concepts from ideation and mathematical formulation to hardened, scalable deployments using Agentic AI, modern LLM architectures, Vector Databases, and Computer Vision.
                </p>
                <p className="text-[15px] text-[#4a4a4a] leading-relaxed">
                  Whether building <strong>askoliie</strong> — a university assistant serving ~8,000 monthly users with sub-second latency — or deploying quantized models on NVIDIA DGX Spark infrastructure, I value practical reliability, measurable performance, and elegant system architecture above hype.
                </p>
              </div>

              {/* Technical Arsenal */}
              <div>
                <h3 className="text-xl font-bold text-[#333333] border-b border-[#F15A23] pb-2 mb-4">
                  Technical Expertise
                </h3>
                <div className="space-y-4">
                  {technicalSkills.map((skillGroup) => (
                    <div key={skillGroup.category} className="border border-gray-200 p-4 rounded bg-[#fafafa]">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#F15A23] mb-2">
                        {skillGroup.category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {skillGroup.items.map((item) => (
                          <span
                            key={item}
                            className="bg-white border border-gray-300 text-[#333333] px-2.5 py-1 rounded text-xs font-medium shadow-2xs"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Centered Journey & Key Milestones Section (Ascending: BCA to Krid.ai) */}
          <section className="pt-12 border-t border-gray-200">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#333333]">
                Journey & Key Milestones
              </h2>
              <div className="w-16 h-1 bg-[#F15A23] mx-auto mt-3 mb-4 rounded-full" />
              <p className="text-[#666666] text-sm sm:text-base leading-relaxed">
                From undergraduate foundations in computer science to architecting production-scale RAG and agentic AI systems.
              </p>
            </div>

            {/* Centered Milestones Stack */}
            <div className="max-w-3xl mx-auto space-y-8">
              {storyBeats.map((beat) => (
                <div
                  key={beat.step}
                  className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
                >
                  {/* Subtle top indicator bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#F15A23]" />

                  {/* Header Row: Step, Period Badge, Kicker */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4 mb-5">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#333333] text-white flex items-center justify-center font-bold text-xs">
                        {beat.step}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#F15A23] bg-orange-50 border border-orange-200/60 px-3 py-1 rounded-full">
                        {beat.period}
                      </span>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#777777]">
                      {beat.kicker}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#222222] mb-3 leading-snug">
                    {beat.title}
                  </h3>

                  {/* Milestone Media / Image */}
                  {beat.image && (
                    <div className="my-5 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 max-h-[300px] flex items-center justify-center shadow-2xs">
                      <img
                        src={beat.image}
                        alt={beat.imageAlt}
                        className="w-full h-full object-cover max-h-[300px] hover:scale-[1.01] transition-transform duration-300"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  )}

                  {/* Narrative Body */}
                  <p className="text-[15px] sm:text-[15.5px] text-[#444444] leading-relaxed mb-5">
                    {beat.body}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
                    {beat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-[#555555] px-2.5 py-1 rounded text-xs font-mono font-medium border border-gray-200/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}

