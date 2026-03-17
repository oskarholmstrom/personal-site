<script lang="ts">
	import type { Publication } from '$lib/types';

	let { publication }: { publication: Publication } = $props();
</script>

<article class="publication-card">
	<h3>
		{#if publication.url}
			<a href={publication.url} target="_blank" rel="noopener noreferrer">
				{publication.title}
			</a>
		{:else}
			{publication.title}
		{/if}
	</h3>
	<p class="authors">{publication.authors.join(', ')}</p>
	<p class="venue-year">
		<em>{publication.venue}</em>
		<span class="year">{publication.year}</span>
	</p>
</article>

<style>
	.publication-card {
		padding: var(--spacing-3) 0;
		border-bottom: 1px solid var(--color-border);
	}

	h3 {
		margin: 0 0 var(--spacing-2) 0;
		font-size: 1.1rem;
		line-height: 1.4;
	}

	h3 a {
		color: var(--color-accent);
		text-decoration: none;
	}

	h3 a:hover {
		text-decoration: underline;
	}

	.authors {
		margin: 0 0 var(--spacing-2) 0;
		color: var(--color-muted);
		font-size: 0.95rem;
	}

	.venue-year {
		margin: 0;
		font-size: 0.9rem;
		display: flex;
		align-items: baseline;
		gap: var(--spacing-2);
	}

	.year {
		font-family: var(--font-mono);
	}
</style>
