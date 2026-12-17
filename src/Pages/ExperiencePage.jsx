import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useEffect } from "react";
import useExperiencesStore from "../store/zustand/useExperiencesStore";
import { FaBriefcase, FaExternalLinkAlt } from "react-icons/fa";

export default function ExperiencePage() {
  const experiences = useExperiencesStore((state) => state.experiences);
  const loadExperiences = useExperiencesStore((state) => state.loadExperiences);

  useEffect(() => {
    loadExperiences().catch(() => {});
  }, [loadExperiences]);

  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col justify-between">
      <div>
        <Header />

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="border-b border-gray-200 pb-6 mb-10">
            <span className="text-xs font-bold text-[#F15A23] uppercase tracking-widest block mb-1">
              Career & Industry Work
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#333333]">
              Work Experience
            </h1>
            <p className="text-[#666666] text-base mt-2 max-w-3xl leading-relaxed">
              Professional engineering background across AI startups, university production systems, and enterprise data automation.
            </p>
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <article
                key={exp.company}
                className="border border-gray-200 rounded p-6 sm:p-8 bg-[#fcfcfc] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-200 pb-4 mb-4 gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#F15A23] uppercase tracking-wider block">
                      {exp.period} · {exp.location}
                    </span>
                    <h2 className="text-2xl font-bold text-[#333333] mt-1">
                      {exp.role}
                    </h2>
                    <h3 className="text-base font-semibold text-[#555555]">
                      {exp.company}
                    </h3>
                  </div>

                  {exp.url && (
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-dark self-start sm:self-center"
                    >
                      <FaExternalLinkAlt size={12} />
                      Company Site
                    </a>
                  )}
                </div>

                <p className="text-[14.5px] text-[#4a4a4a] leading-relaxed mb-4">
                  {exp.summary}
                </p>

                {/* Highlights Snapshot */}
                <div className="snapshot-card">
                  <div className="snapshot-header">
                    <h5>Key Engineering Responsibilities & Impact</h5>
                  </div>
                  <div className="snapshot-text">
                    <ul>
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack */}
                {exp.stack && exp.stack.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <span className="text-xs text-[#777777] font-semibold uppercase tracking-wider mr-2">
                      Technologies:
                    </span>
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-gray-100 text-[#555555] px-2.5 py-1 rounded text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
