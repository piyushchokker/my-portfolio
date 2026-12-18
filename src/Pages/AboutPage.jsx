import { Link } from "react-router-dom";
import SectionHeader from "../Components/ui/SectionHeader";
import Tags from "../Components/ui/Tags";
import PiyushPhoto from "../assets/img/Piyush.webp";
import { profile } from "../data/portfolio.json";
import { achievements, coreFocus, education, intro, journey } from "../data/about";

function Story() {
  return (
    <section className="container-page pt-14 sm:pt-20">
      <h1 className="text-[28px] tracking-tight sm:text-[32px]">About</h1>
      <img
        src={PiyushPhoto}
        alt={`Portrait of ${profile.name}`}
        width="579"
        height="606"
        className="mt-8 w-full max-w-[280px] object-cover"
      />
      <div className="mt-8 space-y-4 text-body">
        {intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <div>
          <h2 className="section-title">What I focus on</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-[14.5px] text-body marker:text-line">
            {coreFocus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="section-title">Right now</h2>
          <p className="mt-3 text-[14.5px] text-body">
            <span className="font-semibold text-ink">Building:</span> {profile.currentlyBuilding.title} —{" "}
            {profile.currentlyBuilding.description}
          </p>
          <p className="mt-2 text-[14.5px] text-body">
            <span className="font-semibold text-ink">Researching:</span> {profile.researchFocus}
          </p>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section aria-labelledby="journey-title" className="container-page mt-20">
      <SectionHeader id="journey-title" title="My Journey" />
      <ol className="space-y-10">
        {journey.map((beat) => (
          <li key={beat.step} className="grid gap-3 sm:grid-cols-[160px_1fr_120px] sm:gap-8">
            <p className="meta pt-[3px]">{beat.period}</p>
            <div>
              <h3 className="text-[16px] font-semibold">{beat.title}</h3>
              <p className="mt-1.5 text-[14.5px] text-body">{beat.body}</p>
              <Tags items={beat.tags} className="mt-2" />
            </div>
            {beat.image && (
              <img
                src={beat.image}
                alt={beat.imageAlt}
                loading="lazy"
                className="aspect-[4/3] w-full max-w-[200px] bg-[#f5f5f5] object-cover sm:max-w-none"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

function EducationAndAwards() {
  return (
    <section className="container-page mt-20 grid gap-12 sm:grid-cols-2">
      <div>
        <SectionHeader title="Education" />
        <ul className="space-y-4">
          {education.map((e) => (
            <li key={e.degree}>
              <p className="text-[15px] font-semibold">{e.degree}</p>
              <p className="meta">
                {e.school} · {e.period}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <SectionHeader title="Achievements" />
        <ul className="list-disc space-y-2 pl-5 text-[14.5px] text-body marker:text-line">
          {achievements.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <Story />
      <Journey />
      <EducationAndAwards />
      <p className="container-page mt-20 text-[14.5px] text-body">
        Outside of work I read philosophy and literature —{" "}
        <Link to="/bookshelf" className="link">
          see my bookshelf
        </Link>
        .
      </p>
    </>
  );
}
