import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import PageHeader from "../Components/ui/PageHeader";
import Tags from "../Components/ui/Tags";
import { majorProjects } from "../data/portfolio.json";
import { slugify } from "../lib/slug";

const projects = [...majorProjects.filter((p) => p.featured), ...majorProjects.filter((p) => !p.featured)];

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-muted hover:text-ink">
      {children} <FiArrowUpRight size={13} aria-hidden="true" />
    </a>
  );
}

function ProjectRow({ project }) {
  return (
    <article id={slugify(project.title)} className="grid gap-5 sm:grid-cols-[200px_1fr] sm:gap-8">
      <div className="aspect-[16/10] overflow-hidden bg-[#f5f5f5]">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top"
          onError={(e) => {
            e.currentTarget.style.visibility = "hidden";
          }}
        />
      </div>
      <div className="min-w-0">
        <h2 className="text-[17px] font-semibold">{project.title}</h2>
        <p className="mt-2 text-[14.5px] text-body">{project.description}</p>
        <Tags items={project.tech} className="mt-2" />
        {(project.github || project.live) && (
          <p className="mt-3 flex gap-5 text-[13px]">
            {project.github && <ExternalLink href={project.github}>Source</ExternalLink>}
            {project.live && <ExternalLink href={project.live}>Live demo</ExternalLink>}
          </p>
        )}
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const { hash } = useLocation();

  // This page is lazy-loaded, so the router's hash scroll can fire before the
  // project rows exist. Scroll to the requested project once they're rendered.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <PageHeader
        title="Projects"
        description="Production AI systems, model deployment and fine-tuning work, and computer-vision experiments."
      />
      <div className="container-page space-y-14">
        {projects.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </div>
    </>
  );
}
