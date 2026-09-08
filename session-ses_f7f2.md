# Remaining project tasks

**Session ID:** ses_f7f2d671effePHNiWXXatq1Dom
**Created:** 9/8/2026, 12:41:20 PM
**Updated:** 9/8/2026, 12:50:12 PM

---

## User

what is remaining in this project

---

## Assistant (Plan · Big Pickle · 515.3s)

_Thinking:_

The user wants to know what's remaining in this project. Let me first explore the codebase to understand what this project is about and what might be incomplete or remaining.

**Tool: task**

**Input:**
```json
{
  "description": "Explore project structure",
  "prompt": "Explore the project at C:\\Users\\USER\\Documents\\myrax\\edgeAgency thoroughly. I need to understand:\n\n1. What kind of project is this? (Read package.json, README, any config files)\n2. What's the overall file structure?\n3. Are there any TODO comments, FIXME, HACK, or incomplete markers in the code?\n4. Are there any empty or stub files?\n5. Check for any incomplete components, pages, or features\n6. Look at any task lists, roadmap files, or project planning docs\n7. Check git status for any uncommitted work or recent changes\n\nReturn a comprehensive summary of:\n- What the project is\n- What appears to be built/completed\n- What appears to be incomplete, missing, or remaining\n- Any TODOs or markers left in the code",
  "subagent_type": "explore"
}
```

**Output:**
```
<task id="ses_f7f2cc7aeffeGOp039cFbLUtVN" state="completed">
<task_result>
The exploration is fully complete. There are no outstanding search tasks — every source file, config, data file, public asset, and git history has been reviewed. Let me deliver the comprehensive summary that was pending.

---

## Project Summary: The Edge Agent (`edgeAgency`)

### What It Is
An **AI-native agency website** for `theedgeagent.com` — a single-page marketing site + blog + AI-powered admin dashboard for a company that takes businesses "from experimenting with AI to operating with it."

- **Version**: 0.1.0
- **Branch**: `myrax`
- **Working tree**: Clean (no uncommitted changes)

### Tech Stack
| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript (strict) |
| Build | Vite 6 with manual chunk splitting (motion, firebase, router) |
| Styling | Tailwind CSS v4 (custom theme via `@theme`) |
| Animation | GSAP (ScrollTrigger, ScrollToPlugin), Framer Motion |
| Auth/DB | Firebase Auth + Firestore (lazy-initialized) |
| AI | Google Gemini API (`gemini-2.5-flash`) — direct `fetch`, no SDK |
| Rich Text | TipTap (StarterKit + Color + Highlight + Image + Underline + TextAlign + Placeholder) |
| SEO | `react-helmet-async` (dynamic meta tags, OpenGraph, canonical URLs) |
| Deploy | Vercel (SPA rewrite to `index.html`) |
| Fonts | Sora (sans), JetBrains Mono (mono) |

### What's Built (Complete Features)

**Public site (3 pages):**
- **Landing page** (`/`) — 16 sections: Hero, Agency Storytelling, Services Grid, Dashboard Demo (React JSON sandbox), Process Timeline, BentoCompare, Integration Cloud, Verticals Showcase, Security Shield, Engagements + Pricing, Demo/CTA, Footer, EdgeAIChatbot (floating), Fixed Film Background
- **Blog index** (`/blog`) — Searchable, filterable by tag, mobile drawer filters
- **Blog post** (`/blog/:slug`) — SEO meta via Firestore, back button, reading time, AI content generation support

**Admin panel (8 pages, auth-gated):**
- **Login** (`/admin/login`) — Google OAuth
- **Overview** — Platform stats from Firestore (posts, users, views, team members), auto-post scheduling
- **Dashboard** — A/B experiments grid with mock data
- **Blog Manager** — CRUD for posts (published/draft/scheduled states), seed 6 posts on first use, AI quick-publish (generate + auto-seo + publish in one click)
- **Post Editor** — TipTap rich editor, live SEO score, AI assistant panel (generate draft, outline, rewrite, optimize for SEO), focus keyword + meta tags
- **SEO Tools** — AI keyword research, trending topics, full SEO analyzer (client-side heuristic scoring), SERP preview
- **Team Manager** — CRUD team members (name, role, bio, avatar URL, status, featured)
- **Settings** — Hero media config (video/image toggle, URL, poster, overlays)

**AI integration:**
- `gemini.ts` — API client with system prompt guardrails, confidential topic blocking, allowed-anchor detection
- `aiContent.ts` — Draft generation, outline, rewrite, SEO optimization, excerpt, meta tags, keyword research, trending topics, client-side SEO analyzer
- `autoPost.ts` — Trend-driven auto-posting (client-side cron when admin dashboard is open), configurable niches/interval/word count
- `chatEngine.ts` — Keyword-matching fallback for the EdgeAI chatbot (always returns offline message, Gemini not wired into chat)

**SEO infrastructure:**
- `robots.txt` — Explicitly allows all major AI crawlers (GPTBot, ClaudeBot, PerplexityBot, etc.)
- `llms.txt` — LLM-optimized site description with services, blog links, key facts, contact
- `sitemap.xml` — 7 URLs (homepage, blog index, 6 seed posts)
- `_redirects` — SPA fallback for non-Vercel hosting

**Data layer (Firestore):**
- `blogPosts` — Full CRUD with status (published/draft/scheduled), SEO metadata, AI flag, word count
- `teamMembers` — CRUD with featured flag, join date, avatar
- `settings` — Hero media config, auto-post config
- `users` — Admin roles (super_admin, admin), founder bootstrap via `ADMIN_EMAILS`
- `adminInvites` — Invitation system with expiry

### What's Missing / Incomplete

| Gap | Details |
|---|---|
| **No README** | Only `INSTRUCTION.md` (design brief) exists. No setup/contribution docs. |
| **No tests** | Zero test files, no test framework in dependencies, no test scripts in `package.json`. |
| **No dark mode** | `color-scheme: light` hardcoded; CSS uses `-dark` variable names but they map to light colors. |
| **EdgeAI chatbot is disconnected** | `EdgeAIChat.tsx` only uses `chatEngine.ts` (keyword matching). Gemini is not wired in. The chat engine always returns an offline/fallback message. |
| **Blog index is static** | `BlogIndex.tsx` hardcodes `seedPosts` from `data/blog.ts` instead of fetching from Firestore. `BlogPost.tsx` does fetch from Firestore but falls back to seed data. |
| **Auto-post is client-side only** | `useAutoPostRunner` only fires when the admin dashboard is open in a browser tab. No server-side cron. |
| **Newsletter popup is localStorage only** | Captured emails go nowhere — no backend, no Firestore, no email service integration. |
| **`BentoCompare` uses local images** | References `src/assets/o.jpg` and `src/assets/logo.jpg` which are generic placeholder-looking images. |
| **`.env.example` contains a real API key** | The Gemini API key in `.env.example` appears to be a real key, not a placeholder (`AIzaSy...`). Potential security concern if committed. |
| **No CI/CD** | No GitHub Actions, no linting pipeline, no type-check gate. |
| **`tsconfig.json` disables `noUnusedLocals` and `noUnusedParameters`** | Dead code won't be caught at compile time. |

### Git History (Last 5 Commits)
Recent work added the entire admin panel (BlogManager, PostEditor, SEO Tools, TeamManager, Settings), the AI content generation library, auto-posting, Firestore blog store, the TipTap editor, SEO analyzer, and branded the landing page logo/avatar. The bulk of the 3,672 lines added were admin-side features.

---

That covers the full state of the project. There are no further files to explore or hidden markers to find. If you want to take the next action — address a specific gap, start building something new, or dive deeper into any section — just let me know.
</task_result>
</task>
```

---

## Assistant (Plan · Big Pickle · 14.4s)

_Thinking:_

The user asked what's remaining in the project. I have a comprehensive summary now. Let me present it concisely.

## The Edge Agent (`edgeAgency`) — Status Summary

**What it is:** AI-native agency website for `theedgeagent.com` — React 18 + TypeScript + Vite + Tailwind v4 + Firebase + Gemini AI.

### What's Built
- **Landing page** (16 sections), **Blog** (index + post), **Admin panel** (8 pages)
- AI content generation (drafts, SEO optimization, keyword research)
- TipTap rich editor, auto-posting, team management, settings
- SEO infrastructure (robots.txt, llms.txt, sitemap, meta tags)

### What's Remaining

| Priority | Gap | Impact |
|---|---|---|
| **High** | EdgeAI chatbot is disconnected — only uses keyword fallback, Gemini not wired in | Core feature broken |
| **High** | Blog index loads from hardcoded seed data, not Firestore | Content isn't dynamic |
| **High** | No README — no setup/contribution docs | Onboarding blocker |
| **High** | `.env.example` may contain a real API key | Security risk |
| **Medium** | No tests at all — no framework, no test files | Quality assurance |
| **Medium** | No CI/CD pipeline (no linting, no type-check gate) | Deployment reliability |
| **Medium** | Newsletter popup captures emails to localStorage only — no backend | Lost leads |
| **Medium** | Auto-posting is client-side only — no server-side cron | Stops when tab closes |
| **Low** | No dark mode | UX polish |
| **Low** | `BentoCompare` uses placeholder images | Visual quality |
| **Low** | `tsconfig.json` disables `noUnusedLocals`/`noUnusedParameters` | Dead code won't be caught |

Want me to tackle any of these? I can start with the high-priority items or whichever you'd prefer.

---

