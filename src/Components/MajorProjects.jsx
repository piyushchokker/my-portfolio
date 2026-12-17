import { useEffect } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import useMajorProjectsStore from "../store/zustand/useMajorProjectsStore";

function MajorProjectCard({ project, index }) {
  return (
    <article className="border border-gray-200 rounded p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded bg-[#F15A23] text-white flex items-center justify-center font-bold text-xs">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-xs uppercase font-semibold text-[#888888] tracking-wider">
            {project.tech[0] || "AI Project"}
          </span>
        </div>
        <span className="text-xs text-[#777777] font-mono">
          Featured AI Build
        </span>
      </div>

      <h3 className="text-xl font-bold text-[#333333] hover:text-[#F15A23] transition-colors mb-3">
        {project.title}
      </h3>

      {/* Project Media / Thumbnail */}
      {project.image && (
        <div className="my-4 overflow-hidden rounded border border-gray-200 bg-gray-50 max-h-[260px] flex items-center justify-center">
          <img
            src={project.image}
            alt={project.title}
            className={`w-full h-full object-cover max-h-[260px] ${project.imageClassName || ""}`}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      {/* Snapshot Box */}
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

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-1.5 my-4">
        {project.tech.map((t) => (
          <span
            key={t}
            className="bg-gray-100 text-[#555555] px-2 py-0.5 rounded text-[11px] font-mono"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-gray-100 mt-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-dark"
          >
            <FaGithub size={13} />
            Source Code
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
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

function MajorProjects() {
  const projects = useMajorProjectsStore((state) => state.majorProjects);
  const loadMajorProjects = useMajorProjectsStore((state) => state.loadMajorProjects);

  useEffect(() => {
    loadMajorProjects().catch(() => {});
  }, [loadMajorProjects]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {projects.map((project, index) => (
        <MajorProjectCard
          key={project.title}
          project={project}
          index={index}
        />
      ))}
    </div>
  );
}

export default MajorProjects;
