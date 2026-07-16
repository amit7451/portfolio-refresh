# Amit Kumar — Portfolio ("Field Trail" theme)

A personal portfolio built as a naturalist's field journal: sections read
like journal entries along a trail, the primary nav is a hand-drawn trail
map, and the chat widget is a small stacked-stone "cairn" instead of the
usual chat-bubble mascot.

Built with **Next.js (Pages Router)**, plain **CSS Modules** (no Tailwind,
no UI kit, no animation library) so every visual decision is explicit and
easy to swap.

## Quick start

```bash
npm install
cp .env.example .env.local   # then edit values as needed
npm run dev                  # http://localhost:3000
```

```bash
npm run build
npm run start                # production server
```

## Project structure

```
components/
  layout/       Layout, TrailNav (signature nav), Footer, PageShell
  sections/     One file per content section (Hero, About, Experience,
                 Projects, ActivityTrail, UiIdeas, Blog, Contact) — each
                 is used BOTH inline on the home page and standalone on
                 its own /page route, so there is only one place to edit
                 a section's markup.
  cairnbot/      The chatbot widget (mascot + panel + dummy Q&A rules)
  seo/           <Seo> — per-page <title>/meta wrapper
  ui/            Small shared primitives (SectionHeading)
hooks/
  useTrailReveal.js     IntersectionObserver scroll-reveal (no library)
  useActiveSection.js   Scroll-spy that drives the TrailNav highlight
lib/
  siteData.js    ALL COPY LIVES HERE. Profile, skills, experience,
                 projects, blog posts, nav waypoints — edit this one
                 file to update content anywhere it's used.
  github.js      Client-side GitHub profile + contribution fetchers
  leetcode.js    Client-side LeetCode stats fetcher
styles/
  tokens.css     Design tokens: color, type, spacing, shape, motion —
                 change a value here and it ripples through the site.
  globals.css    Reset, base type, paper texture, shared keyframes.
pages/
  index.js               Home — every section in one scroll
  about.js               Standalone About page
  experience.js          Standalone Experience page
  activity.js            Standalone GitHub/LeetCode "Trail Log" page
  ui-ideas.js            Standalone UI-ideas pinboard page
  contact.js             Standalone Contact page
  projects/index.js      Projects index
  projects/[slug].js     Individual case-study page (3 dummy slots:
                          project-1, project-2, project-3)
  blog/index.js          Blog / field-notes index
  blog/[slug].js         Individual post page (3 dummy posts)
  404.js                 Custom not-found page
```

## Why it's structured this way

Each section (`components/sections/*`) is a single component reused by
both the home page and its own route. Want to change how "Experience"
looks? Edit `Experience.js`/`.module.css` once — the home page and
`/experience` both update. Want to replace the chatbot entirely? Delete
`components/cairnbot/` and the `<CairnBot />` line in `Layout.js` — nothing
else references it.

## Content — what's real vs. dummy

Everything under `lib/siteData.js` sourced from the résumé (name, role,
summary, skills, experience, education, certifications, the two shipped
projects — Rentra and goCab) is real. Anything else is a clearly
commented `// dummy` placeholder:

- The **3 project case-study pages** (`project-1/2/3`) — intentionally
  empty beyond a title, per the brief. Fill in `caseStudyProjects` in
  `lib/siteData.js` and write the body in `pages/projects/[slug].js`.
- The **3 blog posts** — same pattern, via `posts` in `siteData.js`.
- The **UI Ideas pinboard** — placeholder tiles; the upload control is
  disabled (`components/sections/UiIdeas.js`) until you wire up real
  storage (S3, Cloudinary, etc).
- The **contact form** posts to a dummy endpoint
  (`NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`) — point it at a real handler
  (Formspree, a serverless function, your own API route) when ready.
- **LeetCode stats** fall back to dummy numbers until you set a real
  `NEXT_PUBLIC_LEETCODE_USERNAME` (LeetCode has no official public API,
  so this calls a configurable community stats endpoint with a graceful
  fallback — see `lib/leetcode.js`).
- **GitHub stats/contributions** call the real public GitHub API and a
  community contributions API — they'll show live data for
  `amit7451` out of the box, and fall back to sample data if a request
  fails (see `lib/github.js`).

## Environment variables

See `.env.example` for the full list with comments. Copy it to
`.env.local` before running the dev server. Nothing in this project
requires a secret key — every `NEXT_PUBLIC_*` var is safe to expose in
the browser (usernames and public API base URLs only).

## Design notes

- **Palette / type / spacing / shape** are all CSS custom properties in
  `styles/tokens.css` — deliberately not the "cream background + terracotta
  serif" look that's become an AI-portfolio default; this uses a deeper
  moss/lichen/clay palette instead, paired with **Fraunces** (display) +
  **Archivo** (body) + **IBM Plex Mono** (labels/data).
- The **TrailNav** side rail is the signature element: a hand-drawn SVG
  trail line that fills in as you scroll past each section, matching the
  hiking/valley imagery in the hero photo.
- Motion is restrained and respects `prefers-reduced-motion` everywhere
  (see the media query at the bottom of `globals.css`).
- Fully responsive: the side rail collapses into a top bar + drawer under
  900px, all grids collapse to a single column, and type scales with
  `clamp()` rather than fixed breakpoints.

## Swapping the hero image

Replace `public/images/hero-trail.png` and update `heroImage` in
`lib/siteData.js` if you change the filename. The `<Image>` component in
`components/sections/Hero.js` uses the real width/height of the current
artwork (1717×916) — update those two numbers if you swap in an image
with a different aspect ratio.
