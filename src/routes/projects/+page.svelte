<script lang="ts">
	import ProjectCard from '$lib/components/ProjectCard.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Projects — Oskar Holmström</title>
	<meta
		name="description"
		content="Interactive projects and experiments by Oskar Holmström — canvas animations, creative coding, and more."
	/>
	<meta property="og:title" content="Projects — Oskar Holmström" />
	<meta
		property="og:description"
		content="Interactive projects and experiments by Oskar Holmström — canvas animations, creative coding, and more."
	/>
	<meta property="og:url" content="https://holmstrom.se/projects/" />
	<meta property="og:type" content="website" />
</svelte:head>

<h1>Projects</h1>

{#if data.projects.length > 0}
	<div class="project-list">
		{#each data.projects as project (project.id)}
			<ProjectCard {project} />
		{/each}
	</div>
{:else}
	<p class="empty">No projects yet.</p>
{/if}

<style>
	h1 {
		margin-bottom: var(--spacing-4);
	}

	.project-list {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-4);
	}

	.empty {
		color: var(--color-muted);
	}
</style>
