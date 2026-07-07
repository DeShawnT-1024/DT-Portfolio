# DeShawn Taylor — Interactive Portfolio

## What this project is
A personal portfolio site for DeShawn Taylor. It needs to work on two levels at once: read as technically credible to recruiters (Bank of America, Optiver, IMC, Sony, and similar), and feel like a young creative who builds for people. Not a resume in HTML. Not a generic dev-portfolio template.

**What a visitor should walk away thinking:** this is a young creative who is serious about his technical ability and intent on using it to do well for others.

## The concept: a lap around the rink
Scrolling through the site should feel like taking a lap around an Atlanta skate rink. Not literal skating graphics everywhere, but the *feeling* of building speed, moving through a line, and the culture cascading around you as you go. Playful, but never at the cost of reading as professional. A recruiter should never feel like the personality is getting in the way of the credibility.

## Design tokens (starting point, not gospel — refine in build)

**Color**
- Asphalt (base bg): `#14161B`
- Concrete (panel bg): `#1F232B`
- Rail Steel (borders/muted text): `#4A5160`
- Sodium Amber (primary accent, Atlanta streetlight warmth): `#FF9142`
- Rink Teal (secondary accent, cool under-rink lighting): `#2FD9C4`
- Chalk (primary text): `#F2F0EA`

Avoid the generic AI-design defaults: no cream-background-with-terracotta, no near-black-with-single-neon-accent used flatly, no broadsheet hairline-rule layout. This palette should feel like dusk light and rink lighting, not a SaaS landing page.

**Type**
- Display (headers, hero): a bold condensed grotesk with jersey/deck-graphic energy — Bebas Neue or Anton
- Body: a clean modern sans for readability — Inter or General Sans
- Utility (tags, nav labels, stats, captions): a monospace — JetBrains Mono or IBM Plex Mono. This doubles as a nod to his engineering identity and a stencil/spray-tag feel.

**Signature element**
A single continuous line (styled like a rink boundary line or skate line) that runs through the page and progressively draws itself as the user scrolls, with waypoint markers at each section styled like rink signage (DROP IN / THE LINE UP / THE SPOT / COOL DOWN). This is the one bold move — keep everything else disciplined around it. The sequence is justified here because a lap actually has real order, unlike decorative step-numbering.

## Site structure (the lap)
1. **Drop In** — Hero. Name, one-line identity, links (GitHub, LinkedIn, resume download), scroll cue.
2. **The Line Up** — About. Who he is, Morehouse, the dual degree, the GPA, Atlanta roots, what drives him.
3. **Building Speed** — Experience. Givelify (Backend & LLM Engineering Intern, then Test Automation Intern before that).
4. **The Spot** — Projects, ROLLOUT front and center as the signature project, then Vector Kinematic Plotter and the ADMI CTF win.
5. **The Toolkit** — Technical skills.
6. **Off the Clock** — Leadership and activities.
7. **Cool Down** — Contact / footer. Links again, resume download, email.

## Content

### About
Morehouse College, rising junior, dual degree in Applied Physics and Computer Engineering through the AUC Dual Degree Program. 3.75 GPA, top-ranking scholar. From Atlanta, GA.

### Experience

**Givelify — Backend & LLM Engineering Intern (Remote)**
May 2026 – Present
- Engineers backend test infrastructure for a Python/Flask LLM platform, building pytest suites and coverage enforcement that raised system reliability to a 70% minimum threshold across all pull requests
- Builds HTTP integration tests for the production /api/chat endpoint, mocking LLM providers and third-party APIs to isolate backend systems from external failures
- Architects GitHub Actions CI pipelines that automate testing, linting, and deployment gating, blocking merges on failures and coverage regressions across a production backend
- Standardizes backend code quality with ruff and mypy static analysis, reducing code review overhead and improving maintainability for a growing engineering team

**Givelify — Test Automation Intern (Remote)**
May 2025 – Aug 2025
- Built 15+ automated UI and API tests in JavaScript and Selenium, increasing test coverage 40% across core product features
- Debugged production issues alongside developers during two-week Agile sprints and supported cloud-based deployments
- Wrote Node.js test scripts that strengthened reliability of core backend and frontend features

### Projects

**ROLLOUT — the signature project, give it real space**
ROLLOUT is an in-development skater community mobile app. The problem: Atlanta has a lot of skate rinks, and finding out what's happening at any given one means bouncing between a different website or social page for each spot. ROLLOUT puts that information in one place, so the community can actually find each other and show up.

- Architecting a full-stack, scalable mobile social platform in React Native and Supabase, with cloud-hosted backend services for real-time RSVP tracking, live attendance counts, and friend activity feeds across multiple venues
- Designing a PostgreSQL-backed data model for concurrent user sessions, event metadata, and social graph relationships, targeting sub-second query performance
- Defined a 7-phase product roadmap from MVP scoping through user testing to iterative deployment, targeting 500+ Atlanta-area users

**Vector Kinematic Plotter — Project Manager**
Nov 2025 – Dec 2025
- Led a cross-functional team of 20+ across mechanical, electrical, software, and systems engineering to deliver a functional 2-axis plotter
- Built and debugged Arduino control logic for servo motors, cutting actuator response error by 50% against calculated targets

**ADMI Symposium — CTF Cybersecurity Competition**
March 2026
- Placed 1st of 7 teams, applying analytical and programmatic problem-solving to 20+ challenges in network access, system exploitation, and credential discovery under time constraints
- Enumerated network services and identified vulnerabilities with Nmap, improving target enumeration efficiency

### Technical skills
- **Languages:** JavaScript, Python, C++
- **Web & Backend:** React (via React Native), Node.js, Flask, REST APIs, Client-Server Architecture
- **Cloud & DevOps:** CI/CD (GitHub Actions), Cloud-Based Deployments, Linux, Shell Scripting
- **Databases:** PostgreSQL, Supabase
- **Testing:** pytest, pytest-cov, Selenium, Unit & Integration Testing, Test-Driven Development
- **Tools:** Git/GitHub, ruff, mypy, black

### Leadership & activities
- Morehouse College Pickleball Club — Founding President, Jan 2025 – Present
- Pocket Full of Care, Morehouse Chapter — Inaugural Vice President, Feb 2026 – Present
- National Society of Black Engineers — Operational Member, Aug 2024 – Present
- HBCU Rising Mentor Program — Math Tutor, 60 Hours, Sept 2025 – Present
- Student Government Association — Brand Team, May 2025 – May 2026

### Links
- GitHub: https://github.com/DeShawnT-1024
- LinkedIn: https://www.linkedin.com/in/deshawn-taylor-524370329
- Email: deshawnt1024@gmail.com
- Phone: (678) 227-0824
- Location: Atlanta Metropolitan Area

## Writing rules
Short, active-voice sentences. No em dashes. No semicolons. No hashtags. Plain, direct prose. Copy should sound like DeShawn talking, not like marketing.

## Suggested tech stack
- Vite + React + TypeScript
- Tailwind CSS for styling, using the token system above as custom CSS variables (not default Tailwind palette)
- Framer Motion for the scroll-triggered line-draw and section reveals
- Deploy target: Vercel (fastest path from GitHub repo to a live URL, auto-deploys on push)

## Build notes for whoever picks this up
- Responsive down to mobile is non-negotiable, recruiters will open this on a phone
- Respect prefers-reduced-motion for the scroll animation
- Visible keyboard focus states throughout
- Resume PDF should live in /public and be a real download link, not just a mailto
- Keep the rink-line signature element as the one big animated flourish. Resist adding more motion on top of it.
