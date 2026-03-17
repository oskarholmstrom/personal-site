<script lang="ts">
	import PublicationCard from '$lib/components/PublicationCard.svelte';
	import type { Publication } from '$lib/types';
	import publicationsData from '$lib/data/publications.json';

	const publications: Publication[] = (publicationsData as Publication[]).sort(
		(a, b) => b.year - a.year
	);
</script>

<svelte:head>
	<title>Publications — Oskar Holmström</title>
	<meta
		name="description"
		content="Research publications by Oskar Holmström on machine learning, multi-agent systems, and robotics."
	/>
	<meta property="og:title" content="Publications — Oskar Holmström" />
	<meta
		property="og:description"
		content="Research publications by Oskar Holmström on machine learning, multi-agent systems, and robotics."
	/>
	<meta property="og:url" content="https://holmstrom.se/publications/" />
	<meta property="og:type" content="website" />
</svelte:head>

<h1>Publications</h1>

{#each publications as publication (publication.id)}
	<PublicationCard {publication} />
{/each}

<style>
	h1 {
		margin-bottom: var(--spacing-6);
	}
</style>
