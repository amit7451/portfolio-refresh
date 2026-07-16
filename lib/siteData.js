/**
 * lib/siteData.js
 * ------------------------------------------------------------------
 * Single source of truth for all site copy. Nothing below is fetched
 * from a CMS (yet) — swap this module for a real data source later
 * without touching any component markup.
 *
 * Anything not present in the source resume is filled in with a
 * clearly labeled "dummy" placeholder value so the layout can be
 * judged before real content exists.
 * ------------------------------------------------------------------
 */

export const profile = {
  name: "Amit Kumar",
  role: "Full-Stack Engineer",
  tagline: "I build the trail before I walk it — MERN, Flutter, and the odd Docker container.",
  location: "Ghaziabad, India", // dummy: confirm current city
  email: "amitkumarstm1507@gmail.com",
  phone: "+91 7323006476",
  github: "https://github.com/amit7451",
  githubUsername: "amit7451",
  linkedin: "https://linkedin.com/in/amit-devspace",
  leetcodeUsername: "dummy_leetcode_handle", // dummy: replace with real handle
  portfolioUrl: "https://amitkumar.dummy.dev", // dummy
  resumeFile: "/amit-kumar-resume.pdf", // real resume PDF, served from /public
  heroImage: "/images/hero-trail.png",
  summary:
    "Full-stack engineer (MERN · Flutter · Docker) with 1+ year shipping production features for 1,000+ users at a funded startup. Built real-time WebSocket systems, automated delivery workflows, and managed VPS infrastructure end to end. AWS Accredited Machine Learning Engineer – Associate.",
};

export const skills = {
  languages: ["JavaScript", "Dart", "C/C++", "Python"],
  frontend: ["React.js", "Flutter", "HTML/CSS"],
  backend: [
    "Node.js",
    "Express.js",
    "RESTful APIs",
    "WebSockets",
    "JWT",
    "MongoDB",
    "Firebase",
  ],
  devops: [
    "Docker",
    "Linux/VPS",
    "Google Cloud",
    "Git & GitHub",
    "Razorpay",
    "Google Maps APIs",
    "OneSignal",
    "Cloudinary",
  ],
  core: [
    "Data Structures & Algorithms",
    "System Design",
    "Problem Solving",
    "Communication",
  ],
};

export const experience = [
  {
    id: "doordripp",
    role: "Software Development Engineer, CTO",
    org: "Doordripp Private Limited",
    orgUrl: "https://doordripp.com",
    start: "Mar 2026",
    end: "Present",
    location: "Remote", // dummy: confirm
    stack: [
      "MERN",
      "RESTful APIs",
      "Razorpay",
      "Google Maps",
      "OneSignal",
      "Cloudinary",
      "Webhooks",
      "VPS",
    ],
    highlights: [
      "Engineered scalable REST APIs with JWT auth, reducing average response time by ~25% through query optimization, serving 1,000+ active users.",
      "Built role-based dashboards (Admin, Manager, Delivery Partner) with real-time WebSocket sync.",
      "Automated delivery workflows, cutting manual ops time by ~40%.",
      "Diagnosed and resolved a critical Razorpay webhook race condition causing ~3% duplicate charges; enforced idempotency keys to prevent recurrence.",
      "Deployed and maintained a production VPS (Ubuntu) serving 1,000+ users with 99.5%+ uptime using Nginx + PM2 process management.",
    ],
  },
];

export const education = [
  {
    id: "kiet",
    school: "KIET Group of Institutions, Ghaziabad",
    credential: "B.Tech — Computer Science & Engineering",
    period: "2024 – Present",
    detail: "CGPA: 8.98 / 10.0 (after 3rd semester)",
  },
  {
    id: "rise-xii",
    school: "Resonance International School, Muzaffarpur",
    credential: "Senior Secondary (CBSE, XII)",
    period: "2024",
    detail: "92.0%",
  },
  {
    id: "rise-x",
    school: "Resonance International School, Muzaffarpur",
    credential: "Secondary (CBSE, X)",
    period: "2022",
    detail: "94.6%",
  },
];

export const certifications = [
  {
    id: "aws-mle",
    title: "AWS Certified Machine Learning Engineer – Associate",
    issuer: "AWS",
    url: "#", // dummy: paste real Credly link
  },
  {
    id: "aws-ccp",
    title: "AWS Certified Cloud Practitioner",
    issuer: "AWS",
    url: "#", // dummy: paste real Credly link
  },
  {
    id: "ai-everyone",
    title: "AI for Everyone",
    issuer: "Coursera",
    url: "#", // dummy: paste real Coursera link
  },
];

/**
 * Real shipped projects, pulled from the resume, shown as a compact
 * "field notes" list — separate from the three placeholder case
 * studies below, which are the ones requested to stay empty/dummy.
 */
export const shippedProjects = [
  {
    id: "rentra",
    name: "Rentra — Flats & Hostels Near You",
    description:
      "Cross-platform, broker-free rental marketplace for discovering, listing and booking rooms near workplaces and colleges. Architected for 500+ concurrent users with Firebase real-time sync and Cloudinary CDN delivery, cutting image load time by ~35%.",
    stack: [
      "Flutter",
      "Firebase",
      "Node.js",
      "Razorpay",
      "Google Maps APIs",
      "OneSignal",
      "Cloudinary",
    ],
    links: {
      playstore: "#", // dummy: paste real Play Store link
      github: "https://github.com/amit7451/Rentra",
      linkedin: "#", // dummy
    },
  },
  {
    id: "gocab",
    name: "goCab — Real-Time Cab Booking",
    description:
      "Full-stack cab booking platform with Socket.IO room-based driver–passenger matching and a full trip-state machine (idle → requested → accepted → in-progress → completed), dynamic fare calculation and route optimization.",
    stack: ["MERN", "Google Maps APIs", "WebSockets", "Render", "OneSignal", "Cloudinary"],
    links: {
      live: "#", // dummy: paste real deployed link
      github: "https://github.com/amit7451/goCab",
      linkedin: "#", // dummy
    },
  },
];

/**
 * The three placeholder "case study" project pages the brief asked
 * for — intentionally empty beyond a title/slug so real write-ups can
 * be dropped in later without touching routing or layout.
 */
export const caseStudyProjects = [
  {
    slug: "project-1",
    title: "Project 1", // dummy
    tagline: "Case study coming soon.", // dummy
    cover: null,
    stack: [], // dummy
    year: "2026", // dummy
  },
  {
    slug: "project-2",
    title: "Project 2", // dummy
    tagline: "Case study coming soon.", // dummy
    cover: null,
    stack: [], // dummy
    year: "2026", // dummy
  },
  {
    slug: "project-3",
    title: "Project 3", // dummy
    tagline: "Case study coming soon.", // dummy
    cover: null,
    stack: [], // dummy
    year: "2026", // dummy
  },
];

/**
 * UI Ideas gallery — a place to upload hero/landing UI inspiration for
 * feedback. Entirely dummy placeholders until real uploads exist.
 */
export const uiIdeas = [
  {
    id: "idea-1",
    title: "Untitled hero concept", // dummy
    note: "Dummy placeholder — upload a screenshot to replace this tile.",
    image: null,
    tags: ["hero", "dummy"],
  },
  {
    id: "idea-2",
    title: "Untitled hero concept", // dummy
    note: "Dummy placeholder — upload a screenshot to replace this tile.",
    image: null,
    tags: ["landing", "dummy"],
  },
  {
    id: "idea-3",
    title: "Untitled hero concept", // dummy
    note: "Dummy placeholder — upload a screenshot to replace this tile.",
    image: null,
    tags: ["dummy"],
  },
];

/**
 * Blog / articles — system design, bugs, AI notes. All dummy until
 * real posts are written; each still gets a real working route.
 */
export const posts = [
  {
    slug: "dummy-post-one",
    title: "Notes on a webhook race condition", // dummy title, loosely nods to resume bullet
    excerpt:
      "Dummy placeholder excerpt — a short write-up on diagnosing and fixing duplicate-charge races with idempotency keys.",
    tag: "System Design",
    date: "2026-01-01", // dummy
    readMins: 6, // dummy
    body: "", // dummy — empty until the real article is written
  },
  {
    slug: "dummy-post-two",
    title: "A WebSocket sync bug, in the wild", // dummy
    excerpt: "Dummy placeholder excerpt — chasing a stale-state bug across three role-based dashboards.",
    tag: "Bugs",
    date: "2026-01-01", // dummy
    readMins: 8, // dummy
    body: "",
  },
  {
    slug: "dummy-post-three",
    title: "What 'AI-assisted' actually meant on my last sprint", // dummy
    excerpt: "Dummy placeholder excerpt — a practical, unglamorous look at using AI tools inside a real codebase.",
    tag: "AI",
    date: "2026-01-01", // dummy
    readMins: 5, // dummy
    body: "",
  },
];

export const navWaypoints = [
  { id: "home", label: "Trailhead", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "activity", label: "Trail Log", href: "/#activity" },
  { id: "ui-ideas", label: "UI Ideas", href: "/#ui-ideas" },
  { id: "blog", label: "Field Notes", href: "/#blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
];
