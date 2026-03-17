# Adding a New Project Page

## Steps

1. **Add an entry to `src/lib/data/projects.json`:**

   ```json
   {
     "id": "your-project-slug",
     "title": "Your Project Title",
     "date": "2026-03-01",
     "summary": "A one-sentence description shown on the project index.",
     "tags": ["tag1", "tag2"],
     "featured": true
   }
   ```

   The `id` field becomes the URL slug: `/projects/your-project-slug/`.

2. **Create a content component at `src/lib/projects/your-project-slug/Content.svelte`:**

   This is a standard Svelte component — it can contain anything: canvas animations, interactive demos, embedded visualisations, or plain HTML.

   ```svelte
   <script lang="ts">
     // Your project logic here
   </script>

   <div class="your-project">
     <!-- Your project content -->
   </div>

   <style>
     /* Scoped styles for your project */
   </style>
   ```

   Projects without a `Content.svelte` will show a "coming soon" stub on their page.

3. **Verify the build:**

   ```bash
   bun run build
   ```

   This ensures the new page pre-renders correctly. The `[slug]` route's `entries()` function automatically discovers all projects from `projects.json`.

## Guidelines

- Project content components control their own layout — there's no `.prose` wrapper like blog posts have.
- Use CSS custom properties (`--color-accent`, `--color-text`, etc.) so your project adapts to different modes.
- If your project needs heavy dependencies (Three.js, D3, etc.), import them dynamically inside your `Content.svelte` to keep them out of other pages' bundles.
- Add `role` and `aria-label` attributes to non-text content (canvas, SVG) for accessibility.
