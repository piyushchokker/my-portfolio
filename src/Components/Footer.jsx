import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiArrowUp } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowTop(true);
      } else {
        setShowTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#222222] text-[#aaaaaa] text-xs py-10 mt-16 border-t-4 border-[#F15A23]">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-semibold text-sm mb-1">Piyush Chokker</p>
            <p className="text-[#888888]">
              AI Engineer specializing in Agentic Workflows, Production RAG & Computer Vision.
            </p>
            <p className="text-[#666666] mt-2">
              © {new Date().getFullYear()} Piyush Chokker. All rights reserved.
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-3">
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/piyushchokker"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-[#333333] hover:bg-[#F15A23] text-white flex items-center justify-center transition-colors"
                title="GitHub"
              >
                <FaGithub size={12} />
              </a>
              <a
                href="https://www.linkedin.com/in/piyushchokker/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-[#333333] hover:bg-[#F15A23] text-white flex items-center justify-center transition-colors"
                title="LinkedIn"
              >
                <FaLinkedinIn size={12} />
              </a>
              <a
                href="https://x.com/piyushchokker"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-[#333333] hover:bg-[#F15A23] text-white flex items-center justify-center transition-colors"
                title="Twitter / X"
              >
                <FaXTwitter size={12} />
              </a>
              <a
                href="mailto:piyushchokker@gmail.com"
                className="w-7 h-7 rounded-full bg-[#333333] hover:bg-[#F15A23] text-white flex items-center justify-center transition-colors"
                title="Email"
              >
                <FiMail size={12} />
              </a>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#999999]">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Link to="/about" className="hover:text-white transition-colors">About</Link>
              <Link to="/projects" className="hover:text-white transition-colors">Projects</Link>
              <Link to="/experience" className="hover:text-white transition-colors">Experience</Link>
              <Link to="/bookshelf" className="hover:text-white transition-colors">Bookshelf</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 bg-[#333333] hover:bg-[#F15A23] text-white p-3 rounded shadow-lg transition-all duration-200 hover:-translate-y-0.5"
          title="Back to top"
          aria-label="Back to top"
        >
          <FiArrowUp size={18} />
        </button>
      )}
    </footer>
  );
}
