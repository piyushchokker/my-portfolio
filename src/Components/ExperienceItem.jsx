import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import Tags from "./ui/Tags";

// Collapsed by default: role, company and a one-line summary. Highlights and
// stack open on demand so the timeline stays scannable.
export default function ExperienceItem({ exp }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `exp-${exp.company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <li className="grid gap-1 sm:grid-cols-[160px_1fr] sm:gap-8">
      <p className="meta pt-[3px]">{exp.period}</p>
      <div>
        <h3 className="text-[16px] font-semibold">{exp.role}</h3>
        <p className="text-[14px] text-muted">
          {exp.url ? (
            <a href={exp.url} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent">
              {exp.company}
            </a>
          ) : (
            <span className="text-ink">{exp.company}</span>
          )}
          {exp.location && ` · ${exp.location}`}
        </p>
        <p className="mt-2 text-[14.5px] text-body">{exp.summary}</p>

        {expanded && (
          <div id={panelId}>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] text-body marker:text-line">
              {exp.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {exp.stack?.length > 0 && <Tags items={exp.stack} className="mt-3" />}
          </div>
        )}

        {exp.highlights.length > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 inline-flex items-center gap-1 text-[13px] text-muted hover:text-ink"
            aria-expanded={expanded}
            aria-controls={panelId}
          >
            {expanded ? "Less" : "Details"}
            <FiChevronDown size={14} className={`transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        )}
      </div>
    </li>
  );
}
