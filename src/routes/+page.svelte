<script lang="ts">
	import PublicationCard from '$lib/components/PublicationCard.svelte';
	import type { Publication } from '$lib/types';
	import publicationsData from '$lib/data/publications.json';

	const publications: Publication[] = (publicationsData as Publication[]).sort(
		(a, b) => b.year - a.year
	);
	const recentPublications = publications.slice(0, 3);
</script>

<svelte:head>
	<title>Oskar Holmström — Researcher & Developer</title>
	<meta
		name="description"
		content="Personal website of Oskar Holmström — researcher and developer working on machine learning, multi-agent systems, and robotics."
	/>
	<meta property="og:title" content="Oskar Holmström — Researcher & Developer" />
	<meta
		property="og:description"
		content="Personal website of Oskar Holmström — researcher and developer working on machine learning, multi-agent systems, and robotics."
	/>
	<meta property="og:url" content="https://holmstrom.se/" />
	<meta property="og:type" content="website" />
</svelte:head>

<div class="page">
	<section class="bio">
		<div class="bio-content">
			<h1>Oskar Holmström</h1>
			<p class="subtitle">Researcher and developer.</p>
			<p class="bio-text">
				I work at the intersection of machine learning and robotics, focusing on multi-agent
				coordination and representation learning. My research explores how autonomous systems
				can learn robust behaviours that transfer from simulation to the real world.
			</p>
		</div>
		<div class="photo-placeholder" aria-label="Profile photo placeholder">[Photo]</div>
	</section>

	<section class="publications">
		<h2>Recent Publications</h2>
		{#each recentPublications as publication (publication.id)}
			<PublicationCard {publication} />
		{/each}
		<a href="/publications/" class="view-all">View all publications &rarr;</a>
	</section>
</div>

<style>
	.page {
		padding-block: var(--spacing-4);
	}

	.bio {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--spacing-5);
		margin-block-end: var(--spacing-8);
	}

	.bio-content {
		order: 2;
	}

	.photo-placeholder {
		order: 1;
		width: 150px;
		height: 150px;
		border-radius: 50%;
		background-color: var(--color-border);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--color-muted);
		font-size: 0.9rem;
		flex-shrink: 0;
	}

	h1 {
		margin-block-start: 0;
		margin-block-end: var(--spacing-2);
	}

	.subtitle {
		color: var(--color-muted);
		font-size: 1.15rem;
		margin-block-start: 0;
		margin-block-end: var(--spacing-4);
	}

	.bio-text {
		line-height: 1.65;
		margin: 0;
	}

	.publications {
		margin-block-end: var(--spacing-7);
	}

	.publications h2 {
		margin-block-start: 0;
		margin-block-end: var(--spacing-4);
	}

	.view-all {
		display: inline-block;
		margin-block-start: var(--spacing-4);
		color: var(--color-accent);
		text-decoration: none;
	}

	.view-all:hover {
		text-decoration: underline;
	}

	@media (min-width: 640px) {
		.bio {
			flex-direction: row;
			align-items: flex-start;
		}

		.bio-content {
			order: 1;
		}

		.photo-placeholder {
			order: 2;
		}
	}
</style>
