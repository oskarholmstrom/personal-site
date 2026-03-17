<script lang="ts">
	import type { Component } from 'svelte';
	import type { BlogPostMeta } from '$lib/types';
	import { formatDate } from '$lib/utils/blog';

	let { data }: { data: { content: Component; meta: BlogPostMeta } } = $props();
</script>

<svelte:head>
	<title>{data.meta.title} — Oskar Holmström</title>
	<meta name="description" content={data.meta.summary} />
	<meta property="og:title" content="{data.meta.title} — Oskar Holmström" />
	<meta property="og:description" content={data.meta.summary} />
	<meta property="og:url" content="https://holmstrom.se/blog/{data.meta.slug}/" />
	<meta property="og:type" content="article" />
</svelte:head>

<article class="post">
	<header class="post-header">
		<h1>{data.meta.title}</h1>
		<time datetime={data.meta.date}>{formatDate(data.meta.date)}</time>
		{#if data.meta.tags.length > 0}
			<ul class="tags" aria-label="Post tags">
				{#each data.meta.tags as tag (tag)}
					<li class="tag">{tag}</li>
				{/each}
			</ul>
		{/if}
	</header>

	<div class="prose">
		<data.content />
	</div>

	<footer class="post-footer">
		<a href="/blog/">← Back to all posts</a>
	</footer>
</article>

<style>
	.post {
		max-width: var(--max-width);
		margin: 0 auto;
		padding: var(--spacing-6) var(--spacing-4);
	}

	.post-header {
		margin-bottom: var(--spacing-7);
	}

	.post-header h1 {
		font-family: var(--font-heading);
		font-size: 2.25rem;
		line-height: 1.2;
		margin-bottom: var(--spacing-2);
	}

	.post-header time {
		display: block;
		color: var(--color-muted);
		font-size: 0.9rem;
		margin-bottom: var(--spacing-3);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--spacing-2);
		list-style: none;
		padding: 0;
	}

	.tag {
		background-color: var(--color-border);
		color: var(--color-text);
		font-size: 0.8rem;
		padding: var(--spacing-1) var(--spacing-2);
		border-radius: var(--radius);
	}

	/* Prose — :global() targets mdsvex-rendered content */
	.prose {
		max-width: 65ch;
		line-height: 1.75;
	}

	.prose :global(h1) {
		font-family: var(--font-heading);
		font-size: 2rem;
		margin-top: var(--spacing-7);
		margin-bottom: var(--spacing-4);
	}

	.prose :global(h2) {
		font-family: var(--font-heading);
		font-size: 1.5rem;
		margin-top: var(--spacing-7);
		margin-bottom: var(--spacing-3);
	}

	.prose :global(h3) {
		font-family: var(--font-heading);
		font-size: 1.25rem;
		margin-top: var(--spacing-6);
		margin-bottom: var(--spacing-3);
	}

	.prose :global(h4) {
		font-family: var(--font-heading);
		font-size: 1.1rem;
		margin-top: var(--spacing-5);
		margin-bottom: var(--spacing-2);
	}

	.prose :global(p) {
		margin-bottom: var(--spacing-4);
	}

	.prose :global(blockquote) {
		border-left: 3px solid var(--color-accent);
		padding-left: var(--spacing-4);
		margin: var(--spacing-4) 0;
		font-style: italic;
		color: var(--color-muted);
	}

	.prose :global(ul),
	.prose :global(ol) {
		padding-left: var(--spacing-5);
		margin-bottom: var(--spacing-4);
	}

	.prose :global(li) {
		margin-bottom: var(--spacing-1);
	}

	.prose :global(code) {
		font-family: var(--font-mono);
		background-color: var(--color-code-inline-bg);
		padding: var(--spacing-1) var(--spacing-2);
		border-radius: var(--radius);
		font-size: 0.875em;
	}

	.prose :global(pre) {
		background-color: var(--color-code-bg);
		color: var(--color-code-text);
		padding: var(--spacing-4);
		border-radius: var(--radius);
		overflow-x: auto;
		margin-bottom: var(--spacing-4);
	}

	.prose :global(pre code) {
		background: none;
		padding: 0;
		border-radius: 0;
		font-size: 0.875rem;
		color: inherit;
	}

	.prose :global(a) {
		color: var(--color-accent);
	}

	.prose :global(a:hover) {
		text-decoration: underline;
	}

	.prose :global(hr) {
		border: none;
		border-top: 1px solid var(--color-border);
		margin: var(--spacing-7) 0;
	}

	.prose :global(img) {
		max-width: 100%;
		border-radius: var(--radius);
	}

	.post-footer {
		margin-top: var(--spacing-8);
		padding-top: var(--spacing-5);
		border-top: 1px solid var(--color-border);
	}

	.post-footer a {
		color: var(--color-accent);
		font-weight: 500;
	}
</style>
