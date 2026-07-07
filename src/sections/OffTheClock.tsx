import { copy, leadership } from "../content";
import { Section } from "../components/Section";
import { Reveal } from "../components/Reveal";

/* 06 — OFF THE CLOCK. Leadership and activities. */
export function OffTheClock() {
  return (
    <Section
      id="off-the-clock"
      num="06"
      label="Off the Clock"
      title="Off the clock"
      intro={copy.leadershipIntro}
    >
      <div className="panel px-6 md:px-8">
        <ul className="divide-y divide-rail/25">
          {leadership.map((item, i) => (
            <Reveal as="li" key={item.org} delay={i * 0.05}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-lg font-semibold text-chalk">
                    {item.org}
                  </span>
                  <span className="signage text-amber">{item.role}</span>
                </div>
                <span className="signage text-chalk-dim">{item.period}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
