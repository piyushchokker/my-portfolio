import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Experience", path: "/experience" },
  { label: "Bookshelf", path: "/bookshelf" },
  { label: "Contact", path: "/contact" },
];

export default function Header() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 md:py-5 gap-3">
          {/* Left: Site Title & Bio */}
          <div className="flex items-center justify-between">
            <div>
              <Link to="/" className="inline-block group">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#333333] group-hover:text-[#F15A23] transition-colors m-0">
                  Piyush Chokker
                </h1>
              </Link>
              <p className="text-xs sm:text-[13px] text-[#777777] font-medium tracking-wide mt-0.5">
                AI Engineer & Systems Developer
              </p>
            </div>

            {/* Mobile hamburger button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[#333333] hover:text-[#F15A23] focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>

          {/* Right: Social icons + Navigation */}
          <div className="flex flex-col md:items-end gap-2">
            {/* Top row: Social Icons */}
            <div className="hidden md:flex items-center gap-2">
              <a
                href="https://github.com/piyushchokker"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                title="GitHub"
              >
                <FaGithub size={13} />
              </a>
              <a
                href="https://www.linkedin.com/in/piyushchokker/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                title="LinkedIn"
              >
                <FaLinkedinIn size={13} />
              </a>
              <a
                href="https://x.com/piyushchokker"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                title="Twitter / X"
              >
                <FaXTwitter size={13} />
              </a>
              <a
                href="mailto:piyushchokker@gmail.com"
                className="social-circle-btn"
                title="Email"
              >
                <FiMail size={13} />
              </a>
            </div>

            {/* Main Navigation (Desktop) */}
            <nav className="hidden md:flex items-center flex-wrap gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-menu-item rounded-sm ${
                    isActive(item.path) ? "active" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 text-sm font-semibold uppercase tracking-wider rounded ${
                  isActive(item.path)
                    ? "bg-[#F15A23] text-white"
                    : "text-[#333333] hover:bg-[#F15A23] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-2 px-3 border-t border-gray-100 mt-2">
              <a
                href="https://github.com/piyushchokker"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                title="GitHub"
              >
                <FaGithub size={13} />
              </a>
              <a
                href="https://www.linkedin.com/in/piyushchokker/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                title="LinkedIn"
              >
                <FaLinkedinIn size={13} />
              </a>
              <a
                href="https://x.com/piyushchokker"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                title="Twitter / X"
              >
                <FaXTwitter size={13} />
              </a>
              <a
                href="mailto:piyushchokker@gmail.com"
                className="social-circle-btn"
                title="Email"
              >
                <FiMail size={13} />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
