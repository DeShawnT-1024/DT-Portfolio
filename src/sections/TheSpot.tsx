import { copy, projects } from "../content";
import { Section } from "../components/Section";
import { Reveal } from "../components/Reveal";
import { Tag } from "../components/Tag";

/* 04 — THE SPOT. Projects, with ROLLOUT featured front and center. */
export function TheSpot() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="the-spot"
      num="04"
      label="The Spot"
      title="The spot"
      intro={copy.projectsIntro}
    >
      {/* featured project */}
      {featured && (
        <Reveal>
          <article className="panel relative overflow-hidden border-amber/30 p-6 md:p-10">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-[90px]"
              style={{ background: "var(--teal)" }}
              aria-hidden="true"
            />
            <div className="relative">
              <span className="signage text-teal">Signature project</span>
              <h3 className="mt-3 font-display text-5xl uppercase leading-none tracking-tight text-chalk md:text-7xl">
                {featured.name}
              </h3>
              <p className="signage mt-3 text-chalk-dim">{featured.tag}</p>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <div className="signage text-chalk-dim">The problem</div>
                  <p className="mt-2 text-chalk-dim">{featured.problem}</p>
                </div>
                <div className="rounded-xl border border-amber/25 bg-amber/5 p-4">
                  <div className="signage text-amber">The move</div>
                  <p className="mt-2 text-chalk">{featured.solution}</p>
                </div>
              </div>

              <ul className="mt-7 space-y-3">
                {featured.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    <span className="text-chalk-dim">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2">
                {featured.stack.map((s) => (
                  <Tag key={s} tone="teal">
                    {s}
                  </Tag>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      )}

      {/* the rest */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <article className="panel flex h-full flex-col p-6 md:p-8">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-2xl uppercase tracking-tight text-chalk md:text-3xl">
                  {p.name}
                </h3>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="signage text-amber">{p.tag}</span>
                {p.period && (
                  <span className="signage text-chalk-dim">{p.period}</span>
                )}
              </div>

              <ul className="mt-5 flex-1 space-y-3">
                {p.bullets.map((b, bi) => (
                  <li key={bi} className="flex gap-3">
                    <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span className="text-chalk-dim">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
