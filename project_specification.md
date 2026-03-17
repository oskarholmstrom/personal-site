# Personal Website — Project Specification

**holmstrom.se** · Built with SvelteKit · Deployed to Loopia via FTP

---

## Overview

A personal academic/portfolio website with a creative "modes" system that allows the entire site to be replaced by alternate visual experiences. The site is statically exported and served from shared hosting. It starts simple — a bio and publications — and grows over time to include project showcases, a blog, and experimental 3D/interactive modes.

---

## Tech Stack

| Concern                | Choice                                | Rationale                                                                                                 |
| ---------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Framework              | SvelteKit                             | File-based routing, excellent DX, reactive by default                                                     |
| Rendering              | Static export (`adapter-static`)      | Required for Loopia FTP shared hosting                                                                    |
| Styling                | Plain CSS + CSS custom properties     | Maximum flexibility for creative modes; no framework opinions                                             |
| Content — Blog         | Markdown via `mdsvex`                 | Write posts as `.md` files, rendered at build time                                                        |
| Content — Publications | JSON data file                        | Structured, easy to edit, no CMS needed                                                                   |
| Content — Bio          | Svelte component with inline content  | Simple enough not to need a file format                                                                   |
| Project pages          | Individual `.svelte` routes           | Full per-page control over layout, CSS, and JS                                                            |
| 3D / WebGL             | Threlte (Svelte wrapper for Three.js) | Svelte-native API; lazy-loaded per mode                                                                   |
| Analytics              | GoatCounter                           | Privacy-first, no cookies, no GDPR issues, free for personal sites                                        |
| Deployment             | FTP to `ftpcluster.loopia.se`         | Static export folder uploaded manually or via script                                                      |
| Package manager        | `bun`                                 | Faster installs than npm/pnpm; used as package manager only — Vite still handles the dev server and build |

---

## Repository Structure

```
personal-site/
├── src/
│   ├── lib/
│   │   ├── components/         # Shared UI components
│   │   │   ├── Nav.svelte
│   │   │   ├── Footer.svelte
│   │   │   └── PublicationCard.svelte
│   │   ├── modes/              # One folder per mode
│   │   │   ├── default/        # The standard site shell
│   │   │   ├── terminal/       # Example creative mode
│   │   │   └── [mode-name]/
│   │   ├── stores/
│   │   │   └── mode.ts         # Persisted mode state (localStorage)
│   │   ├── data/
│   │   │   └── publications.json
│   │   └── types.ts
│   ├── routes/
│   │   ├── +layout.svelte      # Root layout — mounts the active mode shell
│   │   ├── +page.svelte        # Home: bio + publications
│   │   ├── publications/
│   │   │   └── +page.svelte
│   │   ├── projects/
│   │   │   ├── +page.svelte    # Project index
│   │   │   └── [slug]/
│   │   │       └── +page.svelte  # Each project is a custom .svelte page
│   │   └── blog/
│   │       ├── +page.svelte    # Blog index
│   │       └── [slug]/
│   │           └── +page.svelte  # Rendered from .md via mdsvex
│   ├── posts/                  # Markdown blog posts
│   │   └── YYYY-MM-DD-title.md
│   └── app.css                 # Global CSS variables and resets
├── static/                     # Copied verbatim to build output
│   └── fonts/
├── svelte.config.js
├── vite.config.ts
├── package.json
└── deploy.sh                   # FTP upload script (uses lftp or ncftp)
```

---

## Architecture: The Modes System

### Concept

A **mode** is a self-contained visual shell that wraps the entire site. The content (bio, publications, blog posts) remains the same; the mode controls layout, typography, color, motion, and optionally 3D scenes. Users select a mode via a persistent UI element; the selection is saved to `localStorage` and restored on next visit.

### Implementation

**`src/lib/stores/mode.ts`** holds the active mode as a Svelte store, initialized from `localStorage`:

```ts
// Pseudocode — Claude Code will implement
const mode = writable(localStorage.getItem('mode') ?? 'default');
mode.subscribe((v) => localStorage.setItem('mode', v));
```

**`src/routes/+layout.svelte`** dynamically imports and mounts the active mode's shell component. Heavy assets (Three.js, Threlte) are loaded only when a 3D mode is activated — never on initial page load:

```svelte
<!-- Pseudocode -->
{#if $mode === 'default'}
	<DefaultShell><slot /></DefaultShell>
{:else if $mode === 'terminal'}
	{#await import('$lib/modes/terminal/Shell.svelte') then { default: Shell }}
		<Shell><slot /></Shell>
	{/await}
{/if}
```

Each mode shell receives page content via `<slot />` and may choose to render it as-is, transform it, or replace it entirely with its own presentation.

### Mode Anatomy

Each mode lives in `src/lib/modes/[name]/` and contains:

```
terminal/
├── Shell.svelte       # Wraps the whole site
├── mode.css           # Mode-scoped CSS variables and overrides
├── README.md          # What this mode is and how it works
└── [optional 3D or canvas components]
```

### CSS Variable Architecture

The default mode defines the design token layer in `app.css`. Creative modes override these tokens — a single class swap on `<body>` changes the entire visual character:

```css
/* app.css — default tokens */
:root {
	--color-bg: #ffffff;
	--color-text: #1a1a1a;
	--color-accent: #0057ff;
	--font-body: 'Inter', sans-serif;
	--font-mono: 'JetBrains Mono', monospace;
	--spacing-unit: 8px;
	--radius: 4px;
}

/* terminal/mode.css — overrides */
body.mode-terminal {
	--color-bg: #0d0d0d;
	--color-text: #00ff41;
	--color-accent: #00ff41;
	--font-body: var(--font-mono);
}
```

---

## Content Architecture

### Bio

Authored directly in `src/routes/+page.svelte` or a dedicated `Bio.svelte` component. No file format needed — it changes rarely.

### Publications

Stored in `src/lib/data/publications.json`. Each entry:

```json
{
	"id": "holmstrom-2024-example",
	"title": "Paper Title",
	"authors": ["A. Holmström", "B. Coauthor"],
	"venue": "Conference / Journal Name",
	"year": 2024,
	"url": "https://arxiv.org/...",
	"abstract": "Optional short abstract.",
	"tags": ["machine learning", "robotics"]
}
```

### Blog Posts

Markdown files in `src/posts/`. Frontmatter defines metadata:

```markdown
---
title: Post Title
date: 2025-03-01
summary: One sentence summary shown in the blog index.
tags: [svelte, web]
published: true
---

Post body in Markdown...
```

`mdsvex` renders these at build time. A SvelteKit route loader reads all posts, parses frontmatter, and builds the index page.

### Project Pages

Each project is a hand-crafted `+page.svelte` file at `src/routes/projects/[slug]/`. There is no template — each page is written from scratch to suit the project's presentation needs. A project may use canvas animations, 3D viewers, interactive demos, or anything else. Shared data (project title, date, short description) lives in `src/lib/data/projects.json` for use in the project index listing.

---

## Deployment

### Build & Upload

```bash
# Build static export
bun run build
# Output is in ./build/

# Upload to Loopia via FTP
lftp -c "open ftpcluster.loopia.se; user <username> <password>; mirror -R build/ /public_html/; quit"
```

A `deploy.sh` script in the repo root wraps this. Credentials are stored in a local `.env` file (gitignored).

### SvelteKit Static Adapter Constraints

- All pages must be pre-renderable (no server-only routes or server-side session logic)
- Dynamic routes (blog/`[slug]`, projects/`[slug]`) must use `entries()` to enumerate all paths at build time
- Client-side JavaScript handles interactivity (mode switching, 3D, etc.) after the static HTML is served

### Future: CI/CD (Optional)

A GitHub Actions workflow can automate builds and FTP upload on push to `main`. This is optional but recommended once the site is in active use.

---

## Development Phases

Claude Code should implement phases in order. Each phase is a discrete, shippable increment. Complete all checklist items before moving to the next phase.

---

### Phase 1 — Foundation

_Goal: A working SvelteKit project that builds, runs locally, and can be deployed to Loopia._

- [x] Initialise SvelteKit project with `bunx sv create` (TypeScript, ESLint, Prettier, select Bun as package manager)
- [x] Install and configure `@sveltejs/adapter-static`
- [x] Configure `svelte.config.js` with `adapter-static`, `prerender: true`, and `trailingSlash: 'always'` (required for Loopia's static hosting)
- [x] Install `mdsvex` and wire it into `svelte.config.js`
- [x] Create `app.css` with CSS custom property token definitions (colors, typography, spacing)
- [x] Create root `+layout.svelte` importing `app.css` and rendering a basic `<slot />`
- [x] Create `deploy.sh` with FTP upload command (placeholder credentials)
- [x] Verify `bun run build` produces a valid `build/` directory
- [x] Add `.gitignore` (node_modules, build, .env)
- [x] Commit initial working skeleton

---

### Phase 2 — Core Content: Bio & Publications

_Goal: The home page shows a bio and a publications list. The site looks presentable._

- [x] Create `src/lib/data/publications.json` with 2–3 placeholder entries covering the full data schema
- [x] Create `PublicationCard.svelte` component rendering title, authors, venue, year, and a link
- [x] Create `src/routes/+page.svelte` with two sections: Bio and Publications
- [x] Bio section: short text, photo placeholder
- [x] Publications section: loads and renders `publications.json`, sorted by year descending
- [x] Create `Nav.svelte` with links to Home, Publications, Projects, Blog
- [x] Create `Footer.svelte` with name and optional links
- [x] Wire Nav and Footer into `+layout.svelte`
- [x] Apply base styles: readable typography, comfortable spacing, responsive layout (mobile-first)
- [x] Create `/publications` route that shows the full publications list (the home page shows a preview)
- [x] Verify all pages pre-render cleanly with `bun run build`

---

### Phase 3 — Modes System (Infrastructure)

_Goal: The mode switcher exists and works. At least one non-default mode is implemented._

- [x] Create `src/lib/stores/mode.svelte.ts` — `$state`-based mode store persisted to `localStorage`, with a defined list of available modes
- [x] Create `src/lib/modes/default/Shell.svelte` — extracts current layout/nav/footer into this component
- [x] Refactor `+layout.svelte` to dynamically import and mount the active mode shell, passing `children` snippet through
- [x] Create a `ModeSwitcher.svelte` component — renders available modes as selectable options (fixed corner button with panel)
- [x] Mount `ModeSwitcher` in a persistent location (fixed bottom-right corner, outside the mode shell)
- [x] Implement `src/lib/modes/terminal/Shell.svelte` as the first creative mode:
  - [x] Green-on-black CRT aesthetic
  - [x] Monospace font throughout
  - [x] Navigation rendered as typed commands (`visitor@holmstrom.se:~$ cd /path`)
  - [x] CSS variables override via `body.mode-terminal`
  - [x] Content (bio, publications) still rendered — just re-skinned
- [x] Verify mode selection persists across page refreshes and navigation
- [x] Verify Three.js / Threlte is NOT loaded unless a 3D mode is active (no heavy deps in bundle)

---

### Phase 4 — Blog

_Goal: Blog posts authored in Markdown render as full pages. An index lists all posts._

- [x] Install and verify `mdsvex` processes `.md` files in `src/posts/`
- [x] Create a SvelteKit server load function that reads all posts from `src/posts/`, parses frontmatter, and returns sorted post metadata
- [x] Create `src/routes/blog/+page.svelte` — blog index listing title, date, summary per post
- [x] Create `src/routes/blog/[slug]/+page.svelte` — renders a single post
- [x] Implement `entries()` on the `[slug]` route to enumerate all posts at build time (required for static export)
- [x] Add `published: false` draft support — drafts excluded from index and build
- [x] Style the blog: readable line length (~65ch), comfortable line height, code block syntax highlighting (use `shiki` or `prism` via mdsvex plugin)
- [x] Add a sample blog post demonstrating Markdown features (headings, code, links, images)
- [x] Add blog link to Nav

---

### Phase 5 — Projects

_Goal: A projects index page exists, and at least one custom project page is implemented._

- [x] Create `src/lib/data/projects.json` with schema: `{ id, title, date, summary, tags, featured }`
- [x] Create `src/routes/projects/+page.svelte` — index of projects, loaded from `projects.json`
- [x] Create `src/routes/projects/[slug]/+page.svelte` — stub that explains this is a custom page (each real project will replace this with bespoke content)
- [x] Implement `entries()` on `[slug]` route
- [x] Create one real example project page (e.g. a canvas animation or interactive demo) to establish the pattern
- [x] Document in a `CONTRIBUTING.md` how to add a new project page

---

### Phase 6 — Polish & SEO

_Goal: The site is production-ready, fast, discoverable, and has analytics._

- [x] Add `<svelte:head>` metadata (title, description) to every route
- [x] Create a dynamic `sitemap.xml` generated at build time
- [x] Add `robots.txt` to `static/`
- [x] Add Open Graph tags for social sharing previews
- [x] Audit and optimise web font loading (`font-display: swap`, preload hints)
- [x] Run Lighthouse audit; address any score below 90 on Performance and Accessibility
- [x] Add skip-to-content link for accessibility
- [x] Ensure all interactive elements are keyboard-navigable
- [ ] Test on Firefox, Chrome, Safari, and mobile browsers
- [x] Set up GoatCounter analytics: create a free account at goatcounter.com, add the script snippet to `+layout.svelte` inside `<svelte:head>`, verify it records page views in the GoatCounter dashboard
- [x] Confirm GoatCounter fires on client-side navigation between SvelteKit routes (it handles this automatically, but verify)

---

## Key Dependencies (Initial)

```json
{
	"devDependencies": {
		"@sveltejs/adapter-static": "latest",
		"@sveltejs/kit": "latest",
		"mdsvex": "latest",
		"svelte": "latest",
		"typescript": "latest",
		"vite": "latest"
	}
}
```

When you are ready to build a 3D mode, add `@threlte/core` and `three` as dependencies at that point. They should be dynamically imported so they are never included in the initial page bundle.

---

## Design Principles

1. **Content first.** The default mode is clean, typographically sound, and fast. Creative modes are opt-in.
2. **Modes are isolated.** A mode's CSS, JS, and assets must not leak into other modes or slow down initial load.
3. **Static always wins.** No feature should require server-side execution at request time. Keep `adapter-static` as the deployment target.
4. **Each project page is unique.** Project routes are hand-authored; they are a canvas, not a template.
5. **Progressive enhancement.** The site is readable and navigable without JavaScript. Modes, 3D, and interactivity layer on top.

---

## Open Questions (Decide Before or During Development)

- **Domain subdomain:** The canonical address is `holmstrom.se` (no www). Configure Loopia DNS to redirect `www.holmstrom.se` → `holmstrom.se`. Set `trailingSlash: 'always'` in SvelteKit config.
- **Photo/assets:** Where do author photos and project images live? (Recommendation: `static/images/`, referenced as `/images/filename.jpg`)
- **Contact:** Will there be a contact form or just an email link? (Forms require a third-party service like Formspree on static hosting.)
- **Mode ideas:** Brainstorm and list the creative modes you want to build — this shapes what CSS variables need to exist in the default token set.
