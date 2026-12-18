import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/portfolio.json";
import { navItems } from "../data/nav";

const navClass = ({ isActive }) => (isActive ? "text-ink" : "text-muted hover:text-ink");

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const resumeLink = (
    <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-muted hover:text-ink">
      Resume <FiArrowUpRight size={13} aria-hidden="true" />
    </a>
  );

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur ${scrolled || open ? "border-b border-line" : "border-b border-transparent"}`}>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link to="/" className="text-[15px] font-bold tracking-tight text-ink">
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden sm:block">
          <ul className="flex items-center gap-7 text-[14px]">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={navClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>{resumeLink}</li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex h-9 w-9 items-center justify-center text-ink sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="container-page pb-5 sm:hidden">
          <ul className="space-y-3 text-[15px]">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={navClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>{resumeLink}</li>
          </ul>
        </nav>
      )}
    </header>
  );
}
