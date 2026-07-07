import type { ReactNode } from "react";
import { ArrowUp, Download, Mail, MapPin, Phone } from "lucide-react";
import { copy, profile } from "../content";
import { Backlights } from "../components/Backlights";
import { LinkButton } from "../components/LinkButton";
import { Reveal } from "../components/Reveal";
import { GithubIcon, LinkedinIcon } from "../components/icons";

const checker = {
  backgroundImage:
    "linear-gradient(45deg, var(--rail) 25%, transparent 25%), linear-gradient(-45deg, var(--rail) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--rail) 75%), linear-gradient(-45deg, transparent 75%, var(--rail) 75%)",
  backgroundSize: "12px 12px",
  backgroundPosition: "0 0, 0 6px, 6px -6px, -6px 0",
  opacity: 0.6,
};

/* 07 — COOL DOWN. Contact and footer. The end of the lap. */
export function CoolDown() {
  const year = new Date().getFullYear();

  return (
    <section id="cool-down" className="relative scroll-mt-24 pb-14 pt-24 md:pt-32">
      <Backlights />

      <div className="relative mx-auto w-full max-w-rink px-6 md:px-10">
        <div className="pl-12 sm:pl-16 md:pl-20">
          <span data-wp="cool-down" aria-hidden="true" className="block h-0 w-0" />

          <Reveal>
            <div className="signage flex items-center gap-3 text-teal">
              <span>07</span>
              <span className="h-px w-8 bg-rail" />
              <span>Cool Down</span>
            </div>
            <h2 className="mt-4 font-display text-5xl uppercase tracking-tight md:text-7xl">
              {copy.coolDownTitle}
            </h2>
            <p className="measure mt-5 text-lg leading-relaxed text-chalk-dim">
              {copy.coolDownBody}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <LinkButton
                href={`mailto:${profile.email}`}
                variant="primary"
                icon={<Mail size={17} />}
              >
                Email me
              </LinkButton>
              <LinkButton
                href={profile.resumeUrl}
                download
                icon={<Download size={17} />}
              >
                Resume
              </LinkButton>
              <LinkButton
                href={profile.links.github}
                external
                icon={<GithubIcon />}
              >
                GitHub
              </LinkButton>
              <LinkButton
                href={profile.links.linkedin}
                external
                icon={<LinkedinIcon />}
              >
                LinkedIn
              </LinkButton>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-12 grid gap-6 border-t border-rail/30 pt-8 sm:grid-cols-3">
              <ContactCell
                icon={<Mail size={16} />}
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <ContactCell
                icon={<Phone size={16} />}
                label="Phone"
                value={profile.phone}
                href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
              />
              <ContactCell
                icon={<MapPin size={16} />}
                label="Based in"
                value={profile.location}
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* footer / finish line */}
      <footer className="mx-auto mt-16 w-full max-w-rink px-6 md:px-10">
        <div className="mb-6 h-3 w-full rounded-full" style={checker} aria-hidden="true" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="signage text-chalk-dim">{copy.footerNote}</span>
          <a
            href="#drop-in"
            className="signage flex items-center gap-2 text-chalk-dim transition-colors hover:text-amber"
          >
            Back to start <ArrowUp size={15} />
          </a>
        </div>
        <p className="signage mt-4 text-rail">
          © {year} {profile.name}
        </p>
      </footer>
    </section>
  );
}

function ContactCell({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <div className="signage flex items-center gap-2 text-chalk-dim">
        <span className="text-amber">{icon}</span>
        {label}
      </div>
      <div className="mt-2 break-words font-mono text-sm text-chalk">
        {value}
      </div>
    </>
  );

  return href ? (
    <a
      href={href}
      className="group rounded-lg transition-colors hover:text-amber"
    >
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}
