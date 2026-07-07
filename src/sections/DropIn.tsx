import { ChevronDown, Download } from "lucide-react";
import { profile } from "../content";
import { Backlights } from "../components/Backlights";
import { LinkButton } from "../components/LinkButton";
import { Reveal } from "../components/Reveal";
import { GithubIcon, LinkedinIcon } from "../components/icons";

/* 01 — DROP IN. The hero: name, identity, links, and a scroll cue. */
export function DropIn() {
  return (
    <section
      id="drop-in"
      className="relative flex min-h-[100svh] items-center pb-20 pt-28 md:pt-24"
    >
      <Backlights />

      <div className="relative mx-auto w-full max-w-rink px-6 md:px-10">
        <div className="pl-12 sm:pl-16 md:pl-20">
          {/* waypoint anchor for the rink line */}
          <span data-wp="drop-in" aria-hidden="true" className="block h-0 w-0" />

          <Reveal y={16}>
            <div className="signage flex items-center gap-3 text-amber">
              <span>01</span>
              <span className="h-px w-8 bg-rail" />
              <span>Drop In</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display uppercase leading-[0.82] tracking-tight text-chalk [font-size:clamp(3.5rem,14vw,11rem)]">
              {profile.firstName}
              <br />
              <span className="text-amber glow-amber-text">
                {profile.lastName}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="signage mt-6 text-chalk-dim">
              {profile.role} · {profile.school}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="measure mt-7 text-lg leading-relaxed text-chalk-dim md:text-xl">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <LinkButton
                href={profile.resumeUrl}
                variant="primary"
                download
                icon={<Download size={17} />}
              >
                Download resume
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
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#line-up"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-chalk-dim transition-colors hover:text-amber"
        aria-label="Scroll to the next section"
      >
        <span className="signage">Start the lap</span>
        <ChevronDown size={18} className="animate-cue-bounce" />
      </a>
    </section>
  );
}
