import { about } from "../content";
import { Section } from "../components/Section";
import { Reveal } from "../components/Reveal";

/* 02 — THE LINE UP. About: who he is, Morehouse, Atlanta, what drives him. */
export function LineUp() {
  return (
    <Section id="line-up" num="02" label="The Line Up" title={about.title}>
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        {/* the story */}
        <div className="lg:col-span-3">
          {about.body.map((para, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="measure mb-5 text-lg leading-relaxed text-chalk-dim">
                {para}
              </p>
            </Reveal>
          ))}
        </div>

        {/* the stats */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          {about.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="panel h-full p-5">
                <div className="font-display text-3xl leading-none text-chalk md:text-4xl">
                  {stat.value}
                </div>
                <div className="signage mt-3 !tracking-[0.14em] text-chalk-dim">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
