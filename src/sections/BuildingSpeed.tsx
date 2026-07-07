import { copy, experience } from "../content";
import { Section } from "../components/Section";
import { Reveal } from "../components/Reveal";

/* 03 — BUILDING SPEED. Experience: the Givelify roles. */
export function BuildingSpeed() {
  return (
    <Section
      id="building-speed"
      num="03"
      label="Building Speed"
      title="Building speed"
      intro={copy.experienceIntro}
    >
      <div className="space-y-6">
        {experience.map((job, i) => (
          <Reveal key={`${job.company}-${job.role}`} delay={i * 0.06}>
            <article
              className={`panel relative p-6 md:p-8 ${
                job.current ? "border-amber/40 shadow-glow-amber" : ""
              }`}
            >
              {job.current && (
                <span className="signage absolute right-6 top-6 hidden items-center gap-2 rounded-full border border-amber/50 px-3 py-1 text-amber sm:inline-flex">
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-amber" />
                  Now
                </span>
              )}

              <h3 className="max-w-[85%] font-display text-3xl uppercase tracking-tight text-chalk md:text-4xl">
                {job.role}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-semibold text-amber">{job.company}</span>
                <span className="text-rail">/</span>
                <span className="signage text-chalk-dim">{job.location}</span>
                <span className="text-rail">/</span>
                <span className="signage text-chalk-dim">{job.period}</span>
              </div>

              <ul className="mt-6 space-y-3">
                {job.bullets.map((b, bi) => (
                  <li key={bi} className="flex gap-3">
                    <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span className="text-chalk-dim">{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
