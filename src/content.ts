/* ============================================================================
   CONTENT  —  every word on the site lives here.
   Change any text below and it updates on the page. You do not need to touch
   any other file to edit wording. See EDITING.md for a full guide.
   ========================================================================== */

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface ProjectItem {
  name: string;
  /** small line under the title, e.g. status or stack */
  tag: string;
  period?: string;
  role?: string;
  featured?: boolean;
  /** the problem it solves (featured project only) */
  problem?: string;
  /** the one-line answer to the problem (featured project only) */
  solution?: string;
  bullets: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LeadershipItem {
  org: string;
  role: string;
  period: string;
}

export interface Waypoint {
  id: string; // used for the URL anchor + nav link (do not use spaces)
  num: string; // shows on the signage marker
  label: string; // the sign text
}

/* -------------------------------------------------------------------------- */

export const profile = {
  name: "DeShawn Taylor",
  firstName: "DeShawn",
  lastName: "Taylor",
  role: "Applied Physics + Computer Engineering",
  school: "Morehouse College",
  // The one-line identity shown in the hero.
  tagline:
    "I build software that brings people together. Backend systems that hold up, tests that catch what breaks, and an app for Atlanta's skate community.",
  location: "Atlanta, GA",
  email: "deshawnt1024@gmail.com",
  phone: "(678) 227-0824",
  // Drop your real resume at public/resume.pdf. This link points there.
  resumeUrl: "/DeShawn_Taylor_Resume_Portfolio.1.pdf",
  links: {
    github: "https://github.com/DeShawnT-1024",
    linkedin: "https://www.linkedin.com/in/deshawn-taylor-524370329",
  },
};

// The lap. Each waypoint is one section, in order. The signage + nav read from
// this list. Reordering here reorders the nav labels (also reorder the
// sections in src/App.tsx if you want to move a whole section).
export const waypoints: Waypoint[] = [
  { id: "drop-in", num: "01", label: "Drop In" },
  { id: "line-up", num: "02", label: "The Line Up" },
  { id: "building-speed", num: "03", label: "Building Speed" },
  { id: "the-spot", num: "04", label: "The Spot" },
  { id: "toolkit", num: "05", label: "The Toolkit" },
  { id: "off-the-clock", num: "06", label: "Off the Clock" },
  { id: "cool-down", num: "07", label: "Cool Down" },
];

export const about = {
  eyebrow: "Who is rolling",
  title: "The line up",
  body: [
    "I am a junior at Morehouse College, working toward a dual degree in Applied Physics and Computer Engineering through the AUC Dual Degree Program. I hold a 3.75 GPA and rank near the top of my class.",
    "I am from Atlanta, and that shapes how I build. The rink taught me that good things happen when people have a place to show up for each other. I want my work to do the same. Right now that looks like backend engineering, test infrastructure that teams can trust, and a community app for skaters.",
  ],
  stats: [
    { value: "3.75", label: "GPA / top scholar" },
    { value: "Dual degree", label: "Applied Physics + Computer Engineering" },
    { value: "Morehouse", label: "AUC Dual Degree Program" },
    { value: "Atlanta, GA", label: "Home base" },
  ],
};

export const experience: ExperienceItem[] = [
  {
    company: "Givelify",
    role: "Backend & LLM Engineering Intern",
    location: "Remote",
    period: "May 2026 – Present",
    current: true,
    bullets: [
      "Engineer backend test infrastructure for a Python and Flask LLM platform, building pytest suites and coverage enforcement that hold system reliability to a 70% minimum across every pull request.",
      "Build HTTP integration tests for the production /api/chat endpoint, mocking LLM providers and third-party APIs to isolate the backend from external failures.",
      "Architect GitHub Actions CI pipelines that automate testing, linting, and deployment gating, and block merges on failures or coverage regressions.",
      "Standardize backend code quality with ruff and mypy static analysis, cutting review overhead and improving maintainability for a growing team.",
    ],
  },
  {
    company: "Givelify",
    role: "Test Automation Intern",
    location: "Remote",
    period: "May 2025 – Aug 2025",
    bullets: [
      "Built 15+ automated UI and API tests in JavaScript and Selenium, raising test coverage 40% across core product features.",
      "Debugged production issues alongside developers during two-week Agile sprints and supported cloud-based deployments.",
      "Wrote Node.js test scripts that strengthened the reliability of core backend and frontend features.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    name: "ROLLOUT",
    tag: "In development · Skater community app",
    featured: true,
    problem:
      "Atlanta has a lot of skate rinks. Finding out what is happening at any one of them means bouncing between a different website or social page for every spot.",
    solution:
      "ROLLOUT puts it all in one place, so the community can find each other and show up.",
    bullets: [
      "Architecting a full-stack, scalable mobile social platform in React Native and Supabase, with cloud-hosted services for real-time RSVP tracking, live attendance counts, and friend activity feeds across venues.",
      "Designing a PostgreSQL-backed data model for concurrent user sessions, event metadata, and social graph relationships, targeting sub-second query performance.",
      "Defined a 7-phase product roadmap from MVP scoping through user testing to iterative deployment, targeting 500+ Atlanta-area users.",
    ],
    stack: ["React Native", "Supabase", "PostgreSQL", "Real-time"],
  },
  {
    name: "Vector Kinematic Plotter",
    tag: "Project Manager",
    period: "Nov 2025 – Dec 2025",
    bullets: [
      "Led a cross-functional team of 20+ across mechanical, electrical, software, and systems engineering to deliver a functional 2-axis plotter.",
      "Built and debugged Arduino control logic for servo motors, cutting actuator response error by 50% against calculated targets.",
    ],
    stack: ["Arduino", "C++", "Systems"],
  },
  {
    name: "ADMI Symposium CTF",
    tag: "1st of 7 teams",
    period: "March 2026",
    bullets: [
      "Placed 1st of 7 teams, applying analytical and programmatic problem-solving to 20+ challenges in network access, system exploitation, and credential discovery under time constraints.",
      "Enumerated network services and identified vulnerabilities with Nmap, improving target enumeration efficiency.",
    ],
    stack: ["Nmap", "Linux", "Security"],
  },
];

export const skills: SkillGroup[] = [
  { category: "Languages", items: ["JavaScript", "Python", "C++", "Typescript"] },
  {
    category: "Web & Backend",
    items: [
      "React (via React Native)",
      "Node.js",
      "Flask",
      "REST APIs",
      "Client-Server Architecture",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "CI/CD (GitHub Actions)",
      "Cloud Deployments",
      "Linux",
      "Shell Scripting",
    ],
  },
  { category: "Databases", items: ["PostgreSQL", "Supabase"] },
  {
    category: "Testing",
    items: [
      "pytest",
      "pytest-cov",
      "Selenium",
      "Unit & Integration Testing",
      "Test-Driven Development",
    ],
  },
  { category: "Tools", items: ["Git / GitHub", "ruff", "mypy", "black", "VS Code"] },
];

export const leadership: LeadershipItem[] = [
  {
    org: "Morehouse College Pickleball Club",
    role: "Founding President",
    period: "Jan 2025 – Present",
  },
  {
    org: "Pocket Full of Care, Morehouse Chapter",
    role: "Inaugural Vice President",
    period: "Feb 2026 – Present",
  },
  {
    org: "National Society of Black Engineers",
    role: "Operational Member",
    period: "Aug 2024 – Present",
  },
  {
    org: "HBCU Rising Mentor Program",
    role: "Math Tutor · 60 hours",
    period: "Sept 2025 – Present",
  },
  {
    org: "Student Government Association",
    role: "Brand Team",
    period: "May 2025 – May 2026",
  },
];

// Short bits of copy used to introduce sections and close out the page.
export const copy = {
  experienceIntro: "Where I have been building, and what I shipped there.",
  projectsIntro: "The work I am most proud of. ROLLOUT sits front and center.",
  skillsIntro: "The gear I reach for.",
  leadershipIntro: "What I do when I am off the clock.",
  coolDownTitle: "That is the lap",
  coolDownBody:
    "If any of this resonates, I would love to talk. Reach out, grab my resume, or find me at the links below.",
  footerNote: "Built in Atlanta with React. One lap around the rink.",
};
