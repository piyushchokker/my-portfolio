import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { profile } from "../data/portfolio.json";

const links = [
  { label: "Email", href: `mailto:${profile.email}`, Icon: FiMail },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: FaLinkedinIn },
  { label: "GitHub", href: profile.socials.github, Icon: FaGithub },
  { label: "X", href: profile.socials.x, Icon: FaXTwitter }
];

// Muted icons (variant="icon") or plain text links (variant="text").
export default function SocialLinks({ variant = "icon", className = "" }) {
  return (
    <ul className={`flex flex-wrap items-center ${variant === "icon" ? "gap-4" : "gap-x-5 gap-y-1"} ${className}`}>
      {links.map(({ label, href, Icon }) => {
        const external = !href.startsWith("mailto:");
        return (
          <li key={label}>
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={variant === "icon" ? label : undefined}
              title={variant === "icon" ? label : undefined}
              className={variant === "icon" ? "flex text-muted hover:text-ink" : "text-muted hover:text-ink"}
            >
              {variant === "icon" ? <Icon size={17} /> : label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
