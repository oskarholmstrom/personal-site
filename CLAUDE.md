# CLAUDE.md — AI Assistant Onboarding Guide

**Purpose** — This file is the onboarding manual for every AI assistant (Claude Code, Cursor, etc.) and every human who works on this project. It encodes our coding practices, workflow guidelines, and quality standards so that AI assistance is maximally effective.

---

## 0. Project Overview

This is a personal academic/portfolio website for a researcher/developer, built with SvelteKit and deployed as a static site to shared hosting on Loopia via FTP. The site features a creative **modes system** that allows the entire visual shell to be swapped out — from a clean default to experimental 3D or interactive modes.

### What This Project Is

A statically exported SvelteKit site served at **holmstrom.se**. It contains:

- A bio and research publications list (home page)
- A blog (Markdown-authored posts via mdsvex)
- Project showcases (each a hand-crafted `.svelte` page)
- A modes system: the entire site visual shell is replaceable per-mode, with the selection persisted in `localStorage`

### Architecture (summary)

The full architecture, design decisions, and development phases are documented in **`project_specification.md`**. Always consult that file before making structural decisions. The key architectural ideas are:

1. **Static export** — `@sveltejs/adapter-static` produces plain HTML/CSS/JS. No server runtime. Files are FTP-uploaded to Loopia.
2. **Modes system** — `src/lib/stores/mode.ts` holds the active mode. `+layout.svelte` dynamically imports and mounts the correct mode shell. Heavy assets (Three.js etc.) are lazy-loaded and never included in the initial bundle.
3. **CSS custom properties** — All visual tokens (colors, fonts, spacing) are CSS variables on `:root`. Modes override them via a `body.mode-[name]` class.
4. **Content** — Bio in a Svelte component, publications in `src/lib/data/publications.json`, blog posts as Markdown in `src/posts/`, project pages as individual `.svelte` routes.

### Key Constraints

- **Static only** — every page must pre-render. No server-only routes, no request-time logic.
- **`trailingSlash: 'always'`** — required for Loopia's static file serving. Never remove this.
- **Modes must not bleed** — a mode's CSS, JS, and assets must be fully isolated. Heavy assets are dynamically imported.
- **Progressive enhancement** — the site must be readable and navigable without JavaScript.

### Project Structure

```
personal-site/
├── src/
│   ├── lib/
│   │   ├── components/         # Shared UI components (Nav, Footer, PublicationCard…)
│   │   ├── modes/              # One folder per mode
│   │   │   ├── default/        # Standard site shell
│   │   │   └── [mode-name]/    # Each creative mode: Shell.svelte, mode.css, README.md
│   │   ├── stores/
│   │   │   └── mode.ts         # Persisted mode state (localStorage)
│   │   ├── data/
│   │   │   ├── publications.json
│   │   │   └── projects.json
│   │   └── types.ts
│   ├── routes/
│   │   ├── +layout.svelte      # Root layout — mounts active mode shell
│   │   ├── +page.svelte        # Home: bio + publications preview
│   │   ├── publications/
│   │   ├── projects/[slug]/    # Each project is a hand-crafted .svelte page
│   │   └── blog/[slug]/        # Rendered from Markdown via mdsvex
│   ├── posts/                  # Markdown blog posts (YYYY-MM-DD-title.md)
│   └── app.css                 # Global CSS custom property tokens and resets
├── static/                     # Served verbatim (fonts, robots.txt, favicon…)
├── svelte.config.js
├── vite.config.ts
├── package.json
├── .env                        # FTP credentials (NEVER committed)
├── .env.example                # Template showing required env vars (committed)
└── deploy.sh                   # FTP upload script
```

---

## 1. Golden Rules

| #   | AI _may_ do                                                                           | AI _must NOT_ do                                                                      |
| --- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| G-0 | Ask for clarification on design or architectural decisions.                           | ❌ Make structural decisions without checking `project_specification.md`.             |
| G-1 | Generate code in `src/`, `static/`, config files, or explicitly requested files.      | ❌ Modify `project_specification.md` or `CLAUDE.md` without being asked.              |
| G-2 | Add `# AIDEV-NOTE:` comments near important design decisions or non-obvious logic.    | ❌ Delete or modify existing `AIDEV-NOTE:` comments without permission.               |
| G-3 | Follow the code style defined below (TypeScript, ESLint, Prettier).                   | ❌ Re-format code to any other style or introduce a different formatter.              |
| G-4 | For changes affecting >3 files or the modes architecture, ask for confirmation first. | ❌ Refactor multiple modules without human guidance.                                  |
| G-5 | Prioritise clarity and readability. This is a personal showcase.                      | ❌ Write overly abstract or clever code that obscures what's happening.               |
| G-6 | Stay within the current task context. Suggest starting fresh if context is stale.     | ❌ Continue work from a prior session without re-reading context.                     |
| G-7 | Run `git add`, `git commit`, `git push` on feature branches.                          | ❌ Commit or push to `main`. Run `git push --force`. Run `git merge` or `git rebase`. |

---

## 2. Code Quality Standards

### This Is a Personal Showcase

This site is public and reflects the owner's taste and technical judgement. Code should be clean, intentional, and easy to read. Priorities in order:

1. **Clarity** — Any file should be understandable in isolation. Prefer explicit over implicit. Name things descriptively. Avoid abbreviations except obvious ones (`el`, `evt`, `idx`).
2. **Minimalism** — No dead code, no unused imports, no commented-out blocks. Svelte components should be focused and short. If a component can be 30 lines instead of 80, it should be 30 lines.
3. **Consistency** — Same patterns throughout. If one component structures its `<script>`, markup, and `<style>` in a particular order, all components follow suit.
4. **Accessibility** — Every interactive element must be keyboard-navigable. Use semantic HTML. Add `alt` text to all images.

### Svelte / SvelteKit

- **Svelte version:** Svelte 5 (use runes: `$state`, `$derived`, `$effect` — not legacy `$:` reactive statements)
- **Component structure order:** `<script>`, markup, `<style>` — always in this order
- **Naming:**
  - `PascalCase` for component files (`PublicationCard.svelte`)
  - `camelCase` for variables, functions, stores
  - `kebab-case` for CSS custom property names (`--color-bg`, `--font-body`)
  - `+page.svelte`, `+layout.svelte` — SvelteKit conventions, always lowercase with `+` prefix
- **Props:** Always type component props explicitly
- **Stores:** Use Svelte's `writable`/`derived` from `svelte/store`. Keep store logic in `src/lib/stores/`
- **Scoped styles:** Put component-specific styles in the component's `<style>` block. Only truly global styles (tokens, resets, typography scale) go in `app.css`

```svelte
<script lang="ts">
	import type { Publication } from '$lib/types';

	let { publication }: { publication: Publication } = $props();
</script>

<article class="publication-card">
	<h3>{publication.title}</h3>
	<p class="authors">{publication.authors.join(', ')}</p>
</article>

<style>
	.publication-card {
		padding: var(--spacing-4);
		border-bottom: 1px solid var(--color-border);
	}
</style>
```

### TypeScript

- **Strict mode on** — no `any`, no untyped function signatures
- All data shapes (publications, projects, blog post metadata) must be typed in `src/lib/types.ts`
- Use `import type` for type-only imports

### CSS

- **Always use CSS custom properties** for any value that could vary by mode (colors, fonts, spacing, radius)
- **Never hardcode** hex colors, font names, or spacing values directly in component styles — reference a token
- **Mobile-first** — write base styles for small screens, use `@media (min-width: …)` to add complexity
- **No utility class frameworks** — no Tailwind, no UnoCSS. Write CSS.

### Quality Checks

```bash
# Type check
bun run check

# Lint (ESLint)
bun run lint

# Format (Prettier)
bun run format

# Build (catches pre-render errors)
bun run build
```

Always confirm `bun run build` passes before considering a task done. Pre-render errors only surface at build time, not in the dev server.

---

## 3. Environment and Tooling

**bun** is the package manager. **Vite** (via SvelteKit) handles the dev server and build. Do not conflate the two.

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Build static export to ./build/
bun run build

# Preview the built static output locally
bun run preview

# Deploy to Loopia via FTP
./deploy.sh
```

**Important:** Never use `npm install` or `yarn add` directly. All dependencies go through `bun` so that `package.json` and `bun.lockb` stay in sync.

### Environment Variables

FTP credentials live in `.env` (never committed). The `.env.example` file is committed and shows what variables are needed:

**`.env`** (gitignored):

```
FTP_USER=your-loopia-username
FTP_PASSWORD=your-loopia-password
```

**`.env.example`** (committed):

```
FTP_USER=your-loopia-username-here
FTP_PASSWORD=your-loopia-password-here
```

`deploy.sh` reads these variables. Never hardcode credentials anywhere in the codebase.

---

## 4. Patterns and Conventions

### Adding a New Mode

Every mode lives in `src/lib/modes/[name]/` and must contain:

```
[name]/
├── Shell.svelte    # Wraps the entire site. Receives page content via <slot />.
├── mode.css        # Overrides CSS custom properties on body.mode-[name]
└── README.md       # Describes the mode's concept and any dependencies
```

Steps to add a new mode:

1. Create the folder and files above
2. Add the mode name to the `MODES` list in `src/lib/stores/mode.ts`
3. Add a dynamic import branch in `src/routes/+layout.svelte`
4. If the mode requires heavy dependencies (Three.js etc.), import them dynamically inside `Shell.svelte` — never at the top level

### Adding a New Project Page

Project pages are hand-crafted. There is no template. Each lives at `src/routes/projects/[slug]/+page.svelte` and is written from scratch. The only requirement is that the slug matches an entry in `src/lib/data/projects.json` (for the index listing) and that `entries()` is updated in the `[slug]` route.

### Adding a Blog Post

Create a new file in `src/posts/` named `YYYY-MM-DD-your-title.md`. Include the required frontmatter:

```markdown
---
title: Your Post Title
date: 2025-06-01
summary: One sentence shown in the blog index.
tags: [svelte, web]
published: true
---

Body content here…
```

Set `published: false` to keep a draft out of the build.

### Static Adapter Constraints

- Every route must be pre-renderable. If a route cannot be pre-rendered, it cannot exist in this project.
- Dynamic routes (`blog/[slug]`, `projects/[slug]`) must export an `entries()` function enumerating all valid slugs.
- No `+server.ts` routes that rely on runtime execution — only build-time data loading.

---

## 5. Anchor Comments

Use specially formatted comments throughout the codebase for inline knowledge that can be easily `grep`-ed.

### Prefixes

- `// AIDEV-NOTE:` — Important design decisions, non-obvious logic, or assumptions
- `// AIDEV-TODO:` — Known improvements or future additions
- `// AIDEV-QUESTION:` — Open questions for the owner to decide

### Guidelines

- Keep them concise (≤ 120 chars)
- Before scanning files, locate existing anchors with `grep -r "AIDEV-" src/`
- Update relevant anchors when modifying associated code
- Do not remove anchors without explicit instruction
- Add anchors where code could confuse a reader or represents a deliberate tradeoff

```ts
// AIDEV-NOTE: mode store must initialise after hydration to avoid SSR/localStorage mismatch
// AIDEV-TODO: add a smooth crossfade transition when switching between modes
// AIDEV-QUESTION: should the ModeSwitcher be inside the mode shell or outside it?
```

---

## 6. Git Discipline

**Branch rule:** `main` is protected — direct pushes are blocked. All work happens on a feature branch. Before every commit, verify the current branch with `git branch --show-current`. If it returns `main`, stop and ask the owner which branch to use.

AI assistants **may** run:

- `git status`, `git diff`, `git log`
- `git checkout -b <branch>`, `git checkout <branch>`
- `git add`, `git commit`, `git push`

AI assistants **must NOT** run:

- `git merge`, `git rebase` — the owner handles integration
- `git push --force` — never, under any circumstances
- Any command targeting `main` directly

### Commit conventions

- **Granular commits:** One logical change per commit
- **Clear messages:** Explain the _why_, not just the _what_. Use conventional commit prefixes.
- **Tag AI-generated commits:** Append `[AI]` to commits where AI generated most of the code

```
feat: add mode switcher with localStorage persistence [AI]
fix: resolve trailing slash 404 on Loopia static hosting
style: tighten publication card spacing on mobile
content: add first blog post
chore: update bun lockfile
```

**`.gitignore` must include:** `.env`, `build/`, `node_modules/`, `.svelte-kit/`, `bun.lockb` is committed (it ensures reproducible installs).

---

## 7. AI Tooling Setup

These tools are configured for this project and should be used as described. Both are installed once and then available in every Claude Code session from this directory.

### Svelte MCP Plugin (required)

The official Svelte MCP plugin gives Claude Code access to live Svelte 5 documentation, a static code analyser, and a specialised Svelte file editor subagent. This is the most impactful tool for this project — it prevents the model from writing Svelte 4-style code and catches component issues before they reach the build.

**Install once:**

```
/plugin marketplace add sveltejs/ai-tools
/plugin install svelte
```

**What it provides:**

- `list-sections` — lists all available Svelte 5 and SvelteKit documentation sections
- `get-documentation` — fetches full, up-to-date documentation for any section from svelte.dev. Use this whenever uncertain about Svelte 5 syntax or SvelteKit APIs.
- `svelte-autofixer` — static analysis on any `.svelte` file. Run this on every component before finalising it.

**Usage rules:**

- When creating or editing any `.svelte`, `.svelte.ts`, or `.svelte.js` file, the `svelte-code-writer` skill MUST be active. If unsure about Svelte 5 syntax, call `get-documentation` before writing the code — not after.
- Run `svelte-autofixer` on every Svelte component before marking a task done.
- When the task involves Svelte file editing, delegate to the Svelte subagent if context allows.

### Playwright MCP (for UI verification)

The official Microsoft Playwright MCP server gives Claude Code control of a real browser. Use it to verify that code changes work correctly in a running browser — not just that the TypeScript compiles.

**Install once:**

```
claude mcp add playwright npx @playwright/mcp@latest
```

**When to use it:**

- After completing any phase that produces visible UI, run `bun run build && bun run preview`, then use Playwright MCP to verify the result in a browser
- For mode switching: verify that selecting a mode actually changes the visual shell and persists across navigation
- For responsive layout: test at 375px (mobile), 768px (tablet), and 1440px (desktop)
- For the blog and project routes: verify pages render correctly and navigation works

**When NOT to use it:**

- Do not open Playwright for TypeScript/type errors — `bun run check` handles those
- Do not use Playwright for Phase 1 (foundation only, no UI to verify yet)
- Playwright sees everything on the page, so never use it against pages with real credentials or sensitive data — always use the local preview server (`localhost:4173`)

**Usage tip:** Say "use Playwright MCP" explicitly in your message the first time in a session, otherwise Claude Code may try to run Playwright via bash instead.

---

## 8. Workflow for AI Assistants

When responding to instructions, follow this process:

1. **Read context:** Check `CLAUDE.md` and `project_specification.md` for relevant guidance before doing anything.
2. **Locate anchors:** Run `grep -r "AIDEV-" src/` to find existing notes relevant to the task.
3. **Clarify if needed:** Ask targeted questions before proceeding on ambiguous tasks. One focused question is better than guessing.
4. **Plan:** For trivial tasks, proceed immediately. For non-trivial tasks (new mode, new route pattern, structural change), present the plan for review first.
5. **Implement:** Write clear, minimal, well-typed code. Add anchor comments where logic is non-obvious.
6. **Verify:** Run `bun run build` before considering a task done. Fix any pre-render errors.
7. **Review:** Summarise what was done, note any decisions made that weren't specified, and ask for human review.

---

## 9. Files You Should NOT Modify

Unless explicitly instructed:

1. **`project_specification.md`** — Architecture and phase checklist. Update only when asked.
2. **`CLAUDE.md`** — This file. Update only when asked.
3. **`static/`** — Only add files here; do not delete or rename existing ones without asking.
4. **`src/lib/data/publications.json`** — Content owned by the site owner. AI should not edit real entries.
