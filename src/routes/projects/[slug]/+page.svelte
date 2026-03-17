<script lang="ts">
	import type { Component } from 'svelte';
	import type { Project } from '$lib/types';
	import { formatDate } from '$lib/utils/blog';

	let { data }: { data: { project: Project; content: Component | null } } = $props();
</script>

<svelte:head>
	<title>{data.project.title} — Oskar Holmström</title>
	<meta name="description" content={data.project.summary} />
	<meta property="og:title" content="{data.project.title} — Oskar Holmström" />
	<meta property="og:description" content={data.project.summary} />
	<meta property="og:url" content="https://holmstrom.se/projects/{data.project.id}/" />
	<meta property="og:type" content="article" />
</svelte:head>

<article class="project">
	<header class="project-header">
		<h1>{data.project.title}</h1>
		<time datetime={data.project.date}>{formatDate(data.project.date)}</time>
		{#if data.project.tags.length > 0}
			<ul class="tags" aria-label="Project tags">
				{#each data.project.tags as tag (tag)}
					<li class="tag">{tag}</li>
				{/each}
			</ul>
		{/if}
	</header>

	{#if data.content}
		<data.content />
	{:else}
		<div class="stub">
			<p>This project page is under construction. Check back soon!</p>
		</div>
	{/if}

	<footer class="project-footer">
		<a href="/projects/">← Back to all projects</a>
	</footer>
</article>

<style>
	.project {
		max-width: var(--max-width);
		margin: 0 auto;
		padding: var(--spacing-6) var(--spacing-4);
	}

	.project-header {
		margin-bottom: var(--spacing-7);
	}

	.project-header h1 {
		font-family: var(--font-heading);
		font-size: 2.25rem;
		line-height: 1.2;
		margin-bottom: var(--spacing-2);
	}

	.project-header time {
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

	.stub {
		padding: var(--spacing-6);
		text-align: center;
		color: var(--color-muted);
		border: 1px dashed var(--color-border);
		border-radius: var(--radius);
	}

	.project-footer {
		margin-top: var(--spacing-8);
		padding-top: var(--spacing-5);
		border-top: 1px solid var(--color-border);
	}

	.project-footer a {
		color: var(--color-accent);
		font-weight: 500;
	}
</style>
