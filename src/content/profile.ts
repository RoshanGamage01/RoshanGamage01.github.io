/**
 * Single source of truth for portfolio content.
 *
 * Public UI only shows verified facts and published projects.
 * Draft / future sections stay in this file (often with isPlaceholder)
 * and are gated by the helpers at the bottom — flip or fill them to re-enable.
 *
 * Project copy for public GitHub repos is taken only from those repos’ READMEs.
 * Repos named ternary-* are excluded. No Ternary content appears on this site.
 */

export const siteConfig = {
  name: "Roshan Gamage",
  /**
   * Fallback canonical origin. Prefer NEXT_PUBLIC_SITE_URL (+ NEXT_PUBLIC_BASE_PATH)
   * at build time — see src/lib/site.ts and the GitHub Pages workflow.
   */
  url: "https://roshangamage01.github.io",
  locale: "en-GB",
  timezone: "Asia/Colombo",
  location: "Sri Lanka",
  title: "Roshan Gamage — Software developer & builder",
  description:
    "Roshan Gamage is a software developer and builder based in Sri Lanka. Selected public work from GitHub.",
  roleLine: "Software developer & builder · Sri Lanka",
} as const;

export const socialLinks = {
  github: "https://github.com/RoshanGamage01",
  linkedin: "https://www.linkedin.com/in/roshangamage01",
  /** Add when available — omitted from UI while unset. */
  x: "" as string,
} as const;

export const contact = {
  /** Add when available — contact form stays hidden while unset. */
  email: "" as string,
  phone: "" as string,
  mailtoSubject: "Project enquiry via portfolio",
} as const;

export const about = {
  headline: "Software developer and builder in Sri Lanka",
  paragraphs: [
    "Roshan Gamage is based in Sri Lanka. He builds software across web, desktop, tooling and experiments — from open-source utilities to games and creative tools.",
    "This site highlights selected public work from his GitHub.",
  ],
  /** Optional personal note — shown only when set. */
  personalNote: "" as string,
} as const;

/**
 * Draft services — not shown until entries are filled without draft markers.
 * Replace descriptions with confirmed positioning, then remove draft: true.
 */
export const services = [
  {
    title: "Product & application development",
    description:
      "Design and ship web or desktop applications with clear UX and reliable delivery.",
    draft: true,
  },
  {
    title: "Tooling & developer experience",
    description:
      "Build CLIs, process tooling and utilities that make day-to-day engineering smoother.",
    draft: true,
  },
  {
    title: "Prototypes & experiments",
    description:
      "Explore new ideas quickly — audio, games, research sketches — and learn what to harden next.",
    draft: true,
  },
  {
    title: "Collaboration",
    description:
      "Partner with teams that need a hands-on builder from concept through a usable release.",
    draft: true,
  },
] as const;

/**
 * Draft skills — section stays hidden until product/domain rows are confirmed.
 * Engineering tags below are ready; the section waits for a complete published set.
 */
export const skills = {
  product: [] as string[],
  engineering: [
    "TypeScript",
    "JavaScript",
    "Next.js",
    "React",
    "Node.js",
    "Swift",
    "SwiftUI",
    "Python",
    "Godot",
    "MongoDB",
    "Web Audio API",
  ],
  research: [] as string[],
  additional: [] as string[],
} as const;

export type TimelineItem = {
  id: string;
  title: string;
  organisation: string;
  period: string;
  description: string;
  isPlaceholder?: boolean;
};

/** LinkedIn / CV timeline — add real entries (without isPlaceholder) to publish. */
export const experience: TimelineItem[] = [
  // {
  //   id: "example",
  //   title: "Role title",
  //   organisation: "Organisation",
  //   period: "Year – Present",
  //   description: "One or two verified sentences.",
  // },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  organisation: string;
  isPlaceholder?: boolean;
};

/** Add real quotes to publish this section. */
export const testimonials: Testimonial[] = [];

export type InsightPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  isPlaceholder?: boolean;
};

/** Add real posts to publish insights. */
export const insights: InsightPost[] = [];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  featured: boolean;
  status: "live" | "open-source" | "placeholder";
  links: {
    live?: string;
    github?: string;
  };
  stack: string[];
  highlights: string[];
  caseStudy: {
    problem: string;
    approach: string;
    outcome: string;
    details: string[];
  };
  isPlaceholder?: boolean;
};

export const projects: Project[] = [
  {
    slug: "miss-minute",
    name: "MISS-MINUTE",
    tagline: "A personal AI agent for macOS",
    summary:
      "A personal AI agent for macOS, built around Miss Minute from Loki: a holographic desktop companion that talks, listens with push-to-talk, tracks tasks, sets reminders, checks calendars, opens apps, runs Shortcuts, searches the web, and can act on its own within configurable autonomy levels. Described from the public GitHub README.",
    featured: true,
    status: "open-source",
    links: {
      github: "https://github.com/RoshanGamage01/MISS-MINUTE",
    },
    stack: ["Swift", "SwiftUI", "macOS", "Agent tooling"],
    highlights: [
      "Desktop agent with speech, push-to-talk and proactive awareness",
      "Goals, roles, clones and computer-use tooling",
      "Local-first options including Gemma 4 via Ollama",
    ],
    caseStudy: {
      problem:
        "Most assistants wait for prompts and stay stuck in a chat box instead of living on the desktop and doing real Mac work.",
      approach:
        "Build a fan-project personal agent that renders a live SwiftUI character, speaks, listens, keeps memory/tasks/calendar context, and can observe or operate the Mac with explicit permission gates.",
      outcome:
        "An open-source macOS agent described in the public README, including autonomy modes, coding-job narration, roles/clones, and local or cloud model backends. Fan project for personal use; not affiliated with Marvel/Disney.",
      details: [
        "Tracks tasks, reminders, timers, calendar and long-term memory.",
        "Optional always-aware loop can act, offer, or skip based on policy.",
        "Computer control uses Screen Recording, Accessibility and Automation permissions with ask-first defaults.",
        "Requirements noted in README: macOS 14+, Xcode 15+, and an AI backend such as Ollama/Gemma 4 or cloud providers.",
      ],
    },
  },
  {
    slug: "mosaic",
    name: "Mosaic",
    tagline: "Reporting workspace for manufacturing and sales-force operations",
    summary:
      "A reporting workspace you install next to the systems a manufacturing or sales-force company already runs. Register a customer tenant, point Mosaic at their MongoDB database, and it reads operational records to open Monday-morning boards. People ask questions in plain language. Described from the public GitHub README.",
    featured: true,
    status: "open-source",
    links: {
      github: "https://github.com/RoshanGamage01/mosaic",
    },
    stack: ["Next.js", "MongoDB", "Node.js"],
    highlights: [
      "Per-tenant workspaces — companies never share a board",
      "Read-only MongoDB connections mapped to plant and sales processes",
      "Plain-language ask bar that builds charts from real records",
    ],
    caseStudy: {
      problem:
        "Plant and sales leads need boards that read their live operational data without writing queries or walking a heavyweight designer.",
      approach:
        "Register each customer as a tenant, connect MongoDB read-only, classify collections into manufacturing/sales concepts, and generate boards only when the records can answer the question.",
      outcome:
        "An installable Next.js reporting workspace with tenant isolation, catalog discovery, playbooks, dashboards and an optional OpenAI-compatible model for refining briefings.",
      details: [
        "Home surfaces this morning’s numbers, an ask bar, and sales or plant boards.",
        "Report specs are serialisable objects compiled into MongoDB aggregations.",
        "Optional MOSAIC_AI_* settings refine briefings; without a key the playbook still builds boards.",
        "README notes Node.js 20+, sample Mongo on port 47017, and deploy via npm run build && npm run start.",
      ],
    },
  },
  {
    slug: "warden",
    name: "Warden",
    tagline: "Self-hosted process manager for Node 18+",
    summary:
      "A self-hosted, PM2-equivalent process manager built in TypeScript for Node 18+. Manages any process with cluster mode, auto-restart, log streaming, SQLite metrics, Prometheus, and a live CLI dashboard. Described from the public GitHub README.",
    featured: true,
    status: "open-source",
    links: {
      github: "https://github.com/RoshanGamage01/warden",
      live: "http://warden.roshangamage.me/",
    },
    stack: ["TypeScript", "Node.js", "SQLite", "Prometheus"],
    highlights: [
      "Fork and Node.js cluster modes with zero-downtime reload",
      "Live `warden monit` dashboard and HTTP/Prometheus metrics",
      "Published as `@roshan-gamage/warden` on npm",
    ],
    caseStudy: {
      problem:
        "Teams need a self-hosted way to supervise processes with restarts, scaling, logs and telemetry without relying solely on proprietary managers.",
      approach:
        "Ship a TypeScript process manager with CLI (`warden` / `wdn`), ecosystem configs, persistence, startup unit generation and first-class telemetry.",
      outcome:
        "An open-source PM2-equivalent with cluster scaling, cron restarts, memory limits, SQLite time-series metrics and a Prometheus endpoint, as documented in the README.",
      details: [
        "Features include watch mode, rolling reload, log rotation and `save`/`resurrect` dumps.",
        "HTTP API exposes processes, summary and per-process metrics.",
        "Install via `npm install -g @roshan-gamage/warden` or from source.",
        "Public site linked from GitHub: http://warden.roshangamage.me/",
      ],
    },
  },
  {
    slug: "resonance",
    name: "Resonance",
    tagline: "Real-time guitar tuner in the browser",
    summary:
      "Real-time guitar tuner in the browser (React + TypeScript + Vite). Uses the Web Audio API AnalyserNode FFT for pitch detection. Described from the public GitHub README.",
    featured: true,
    status: "live",
    links: {
      github: "https://github.com/RoshanGamage01/resonance",
      live: "https://resonance.roshangamage.me/",
    },
    stack: ["React", "TypeScript", "Vite", "Web Audio API"],
    highlights: [
      "Microphone-based pitch detection via AnalyserNode FFT",
      "Deployed to a custom domain with GitHub Actions",
      "SEO meta, sitemap and web app manifest included",
    ],
    caseStudy: {
      problem:
        "Guitarists need a quick, browser-based tuner that works where a mic is available over localhost or HTTPS.",
      approach:
        "Build a React + TypeScript + Vite app that reads audio through the Web Audio API and detects pitch with AnalyserNode FFT.",
      outcome:
        "A live tuner at https://resonance.roshangamage.me/ with automated GitHub Pages deployment, as documented in the README.",
      details: [
        "Run locally with npm install && npm run dev; mic requires localhost or HTTPS.",
        "Workflow builds with VITE_BASE=/ for the custom domain CNAME.",
        "Canonical/Open Graph meta, robots.txt, sitemap.xml and manifest ship with the app.",
      ],
    },
  },
  {
    slug: "space-miner",
    name: "Space Miner",
    tagline: "First/third-person space exploration game in Godot 4",
    summary:
      "SPACE MINER: Beyond the Silence — a first/third-person space exploration game for desktop, built with Godot 4. Crash-land, mine, repair your ship, trade, fight and warp across a generated galaxy. Described from the public GitHub README.",
    featured: true,
    status: "open-source",
    links: {
      github: "https://github.com/RoshanGamage01/space-miner",
    },
    stack: ["Godot 4", "GDScript / Godot project"],
    highlights: [
      "Walkable planets, mining, crafting and ship flight",
      "Endless generated galaxy with authored story systems",
      "macOS install script and Godot 4.5 source workflow in README",
    ],
    caseStudy: {
      problem:
        "Build an open desktop game that combines on-foot exploration, mining, flight and interstellar travel.",
      approach:
        "Author a Godot 4 project with planetary terrain, tools, ship controls, stations and procedural systems, documented for macOS and source builds.",
      outcome:
        "A playable exploration game described in the README, with controls for foot and ship modes and export presets for desktop platforms.",
      details: [
        "Features include mining/crafting, flight, dockable stations and warp between systems.",
        "README documents a mac-build install script and Godot Import & Edit workflow.",
        "Apple Silicon or a dedicated GPU is recommended; graphics settings can be lowered in-game.",
      ],
    },
  },
  {
    slug: "chunked-file-upload",
    name: "Chunked File Upload",
    tagline: "Utility for large file uploads over WebSockets",
    summary:
      "A utility for handling large file uploads using chunked data transfer: a Node.js WebSocket back end and a TypeScript front-end client that splits files into chunks. Described from the public GitHub README.",
    featured: true,
    status: "open-source",
    links: {
      github: "https://github.com/RoshanGamage01/chunked-file-upload",
    },
    stack: ["Node.js", "TypeScript", "WebSocket"],
    highlights: [
      "Back-end uploadChunk handler writes incoming chunks to disk",
      "Front-end uploadFiles splits and streams chunks",
      "Real-time communication over WebSockets",
    ],
    caseStudy: {
      problem:
        "Large uploads need a practical way to transfer files in pieces with real-time feedback.",
      approach:
        "Provide a Node.js WebSocket server plus a TypeScript client that chunks files and sends them sequentially.",
      outcome:
        "A small open-source utility with separate Back-end and front-end modules, as documented in the README.",
      details: [
        "Server files noted: handleUpload.js and index.js.",
        "Client file noted: uploadHandler.ts with uploadFiles.",
        "README instructs running the server via node index.js from Back-end.",
      ],
    },
  },
];

/* -------------------------------------------------------------------------- */
/* Published helpers — UI should use these instead of raw draft arrays.       */
/* -------------------------------------------------------------------------- */

export function getPublishedProjects(): Project[] {
  return projects.filter(
    (project) => !project.isPlaceholder && project.status !== "placeholder"
  );
}

export function getProject(slug: string): Project | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((project) => project.featured);
}

export function getPublishedExperience(): TimelineItem[] {
  return experience.filter((item) => !item.isPlaceholder);
}

export function getPublishedTestimonials(): Testimonial[] {
  return testimonials.filter((item) => !item.isPlaceholder);
}

export function getPublishedInsights(): InsightPost[] {
  return insights.filter((item) => !item.isPlaceholder);
}

export function getPublishedServices() {
  return services.filter((item) => !("draft" in item && item.draft));
}

export function hasPublishedSkills(): boolean {
  return (
    skills.product.length > 0 ||
    skills.research.length > 0 ||
    skills.additional.length > 0
  );
}

export function getVisibleNavItems(): { href: string; label: string }[] {
  const items: { href: string; label: string; show: boolean }[] = [
    { href: "/#about", label: "About", show: true },
    { href: "/#services", label: "Services", show: getPublishedServices().length > 0 },
    { href: "/#projects", label: "Projects", show: true },
    { href: "/#skills", label: "Skills", show: hasPublishedSkills() },
    {
      href: "/#experience",
      label: "Experience",
      show: getPublishedExperience().length > 0,
    },
    {
      href: "/#testimonials",
      label: "Testimonials",
      show: getPublishedTestimonials().length > 0,
    },
    {
      href: "/#insights",
      label: "Insights",
      show: getPublishedInsights().length > 0,
    },
    { href: "/#contact", label: "Contact", show: true },
  ];
  return items.filter((item) => item.show).map(({ href, label }) => ({ href, label }));
}
