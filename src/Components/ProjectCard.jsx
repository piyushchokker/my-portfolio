import { Link } from "react-router-dom";
import Tags from "./ui/Tags";
import { slugify } from "../lib/slug";

// Compact card for the home page grid; the full write-up lives on /projects.
export default function ProjectCard({ project }) {
  return (
    <li>
      <Link to={`/projects#${slugify(project.title)}`} className="group block">
        <div className="aspect-[16/10] overflow-hidden bg-[#f5f5f5]">
          <img
            src={project.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            onError={(e) => {
              e.currentTarget.style.visibility = "hidden";
            }}
          />
        </div>
        <h3 className="mt-4 text-[16px] font-semibold group-hover:text-accent">{project.title}</h3>
        <p className="mt-1 line-clamp-2 text-[14.5px] text-body">{project.description}</p>
        <Tags items={project.tech} max={3} className="mt-1.5" />
      </Link>
    </li>
  );
}
