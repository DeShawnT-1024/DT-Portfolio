import { copy, skills } from "../content";
import { Section } from "../components/Section";
import { Reveal } from "../components/Reveal";
import { Tag } from "../components/Tag";

/* 05 — THE TOOLKIT. Technical skills, grouped. */
export function Toolkit() {
  return (
    <Section
      id="toolkit"
      num="05"
      label="The Toolkit"
      title="The toolkit"
      intro={copy.skillsIntro}
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.05}>
            <div className="panel h-full p-6">
              <div className="signage text-amber">{group.category}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
