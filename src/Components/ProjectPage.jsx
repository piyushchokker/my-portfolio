import { useNavigate, useParams } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from "react-icons/fa";
import RouteShell from "./RouteShell";
import useAllProjectsStore from "../store/zustand/useAllProjectsStore";

const labels = {
  web: "Web Applications",
  app: "Mobile App Projects",
  ai: "AI & Machine Learning Projects",
  blockchain: "Distributed Systems & Blockchain",
};

const getProjectImage = (image) => {
  if (!image || image === "LanguageTranslatorApplicationImg") return "https://res.cloudinary.com/dkiktv5ur/image/upload/v1734670441/ekftfhtrsbueajzfquwn.png";
  return image;
};

function ProjectCard({ project, index }) {
  return (
    <article className="border border-gray-200 rounded p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded bg-[#F15A23] text-white flex items-center justify-center font-bold text-xs">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-xs uppercase font-semibold text-[#888888] tracking-wider">
            {project.technologies ? project.technologies[0] : "Project"}
          </span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-[#333333] hover:text-[#F15A23] transition-colors mb-3">
        {project.title}
      </h3>

      {project.image && (
        <div className="my-4 overflow-hidden rounded border border-gray-200 bg-gray-50 max-h-[260px] flex items-center justify-center">
          <img
            src={getProjectImage(project.image)}
            alt={project.title}
            className="w-full h-full object-cover max-h-[260px]"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      <div className="snapshot-card">
        <div className="snapshot-header">
          <h5>Snapshot</h5>
        </div>
        <div className="snapshot-text">
          <p className="text-xs text-[#555555] leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {project.technologies && (
        <div className="flex flex-wrap gap-1.5 my-4">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="bg-gray-100 text-[#555555] px-2 py-0.5 rounded text-[11px] font-mono"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-gray-100 mt-4">
        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-dark"
          >
            <FaGithub size={13} />
            Source Code
          </a>
        )}
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent"
          >
            <FaExternalLinkAlt size={12} />
            Live Preview
          </a>
        )}
      </div>
    </article>
  );
}

function ProjectPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const allProjects = useAllProjectsStore((state) => state.allProjects);
  const projects = allProjects[category] || [];

  return (
    <RouteShell
      eyebrow="project collection"
      title={labels[category] || "Projects"}
      description="Curated selection of implementations, source code repositories, and technical deliverables."
    >
      <div className="mb-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F15A23] hover:text-[#FF5D2A]"
        >
          <FaArrowLeft size={11} />
          Back
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="border border-gray-200 bg-gray-50 p-8 rounded text-center text-gray-500">
          No projects found for this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id || index}
              project={project}
              index={index}
            />
          ))}
        </div>
      )}
    </RouteShell>
  );
}

export default ProjectPage;
