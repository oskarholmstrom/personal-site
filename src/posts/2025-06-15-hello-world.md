---
title: Hello, World
date: '2025-06-15'
summary: A first post to test the blog setup — covering Markdown features, code snippets, and general formatting.
tags: [meta, web]
published: true
---

# Hello, World

This is the inaugural post on my personal site. It exists partly to say hello, and partly to exercise all the Markdown features the blog supports.

## Why a blog?

I wanted a space to write about things I'm working on — research ideas, side projects, tools I find useful — without the constraints of a formal publication. A blog is low-friction and easy to maintain, especially when it's just Markdown files in a Git repo.

## Formatting showcase

Here's a quick tour of what works.

### Text styles

You can write **bold text**, *italic text*, and `inline code`. You can also combine them: ***bold and italic***.

### Links

Here's a [link to SvelteKit's documentation](https://svelte.dev/docs/kit) and one to [MDN Web Docs](https://developer.mozilla.org).

### Blockquotes

> The best way to predict the future is to invent it.
>
> — Alan Kay

### Lists

Unordered:

- Static site generation with SvelteKit
- Markdown blog posts via mdsvex
- CSS custom properties for theming
- A modes system for creative exploration

Ordered:

1. Write a Markdown file
2. Add frontmatter metadata
3. Build the site
4. Deploy via FTP

### Code blocks

A TypeScript function:

```typescript
function slugFromPath(path: string): string {
  const filename = path.split('/').pop() ?? '';
  return filename.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '');
}
```

Some CSS:

```css
:root {
  --color-bg: #ffffff;
  --color-text: #1a1a1a;
  --color-accent: #2563eb;
}
```

And a simple shell command:

```bash
bun run build && bun run preview
```

### Images and horizontal rules

---

That covers the basics. More posts to come.
