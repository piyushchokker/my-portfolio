import SectionHeader from "../Components/ui/SectionHeader";
import ExperienceItem from "../Components/ExperienceItem";
import ProjectCard from "../Components/ProjectCard";
import BookCallButton from "../Components/BookCallButton";
import SocialLinks from "../Components/SocialLinks";
import PiyushPhoto from "../assets/img/Piyush.webp";
import { experiences, majorProjects, profile } from "../data/portfolio.json";
import { shortBio, skills } from "../data/about";

// Featured projects first, then the rest in their original order.
const projects = [...majorProjects.filter((p) => p.featured), ...majorProjects.filter((p) => !p.featured)];

function Intro() {
  return (
    <section aria-labelledby="intro-title" className="container-page pt-14 sm:pt-20">
      <img
        src={PiyushPhoto}
        alt={`Portrait of ${profile.name}`}
        width="579"
        height="606"
        className="h-20 w-20 rounded-full object-cover object-top"
      />
      <h1 id="intro-title" className="mt-6 text-[30px] tracking-tight sm:text-[36px]">
        {profile.name}
      </h1>
      <p className="text-muted">
        {profile.title} · {profile.location}
      </p>

      <p className="mt-5 max-w-[60ch] text-[16px] text-body">{shortBio}</p>
      <p className="mt-4 flex items-center gap-2 text-[14px] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        {profile.availability}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
        <div className="flex gap-3">
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-dark">
            Resume
          </a>
          <BookCallButton />
        </div>
        <SocialLinks />
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="container-page mt-20">
      <SectionHeader id="experience-title" title="Experience" />
      <ol className="space-y-10">
        {experiences.map((exp) => (
          <ExperienceItem key={exp.company} exp={exp} />
        ))}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page mt-20">
      <SectionHeader id="projects-title" title="Projects" />
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="container-page mt-20">
      <SectionHeader id="skills-title" title="Skills" />
      <dl className="space-y-3 text-[14.5px]">
        {skills.map((group) => (
          <div key={group.category} className="grid gap-0.5 sm:grid-cols-[160px_1fr] sm:gap-8">
            <dt className="text-muted">{group.category}</dt>
            <dd className="text-body">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Intro />
      <Experience />
      <Projects />
      <Skills />
    </>
  );
}
