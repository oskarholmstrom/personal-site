<script lang="ts">
	import type { BlogPostMeta } from '$lib/types';
	import { formatDate } from '$lib/utils/blog';

	let { post }: { post: BlogPostMeta } = $props();
</script>

<article class="blog-post-card">
	<h2>
		<a href="/blog/{post.slug}/">{post.title}</a>
	</h2>
	<time class="date" datetime={post.date}>{formatDate(post.date)}</time>
	<p class="summary">{post.summary}</p>
	{#if post.tags.length > 0}
		<ul class="tags" aria-label="Tags">
			{#each post.tags as tag (tag)}
				<li class="tag">{tag}</li>
			{/each}
		</ul>
	{/if}
</article>

<style>
	.blog-post-card {
		padding: var(--spacing-4) 0;
		border-bottom: 1px solid var(--color-border);
	}

	h2 {
		margin: 0 0 var(--spacing-2) 0;
		font-family: var(--font-heading);
		font-size: 1.25rem;
		line-height: 1.4;
	}

	h2 a {
		color: var(--color-accent);
		text-decoration: none;
	}

	h2 a:hover {
		text-decoration: underline;
	}

	.date {
		display: block;
		margin-bottom: var(--spacing-2);
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.85rem;
	}

	.summary {
		margin: 0 0 var(--spacing-3) 0;
		color: var(--color-text);
		line-height: 1.6;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--spacing-2);
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.tag {
		padding: var(--spacing-1) var(--spacing-3);
		background-color: var(--color-border);
		color: var(--color-muted);
		font-size: 0.8rem;
		border-radius: var(--radius);
	}
</style>
