<script lang="ts">
	import BlogPostCard from '$lib/components/BlogPostCard.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Blog — Oskar Holmström</title>
	<meta
		name="description"
		content="Blog posts by Oskar Holmström on software development, research, and technology."
	/>
	<meta property="og:title" content="Blog — Oskar Holmström" />
	<meta
		property="og:description"
		content="Blog posts by Oskar Holmström on software development, research, and technology."
	/>
	<meta property="og:url" content="https://holmstrom.se/blog/" />
	<meta property="og:type" content="website" />
</svelte:head>

<h1>Blog</h1>

{#if data.posts.length > 0}
	<div class="post-list">
		{#each data.posts as post (post.slug)}
			<BlogPostCard {post} />
		{/each}
	</div>
{:else}
	<p class="empty">No posts yet.</p>
{/if}

<style>
	h1 {
		margin-bottom: var(--spacing-4);
	}

	.post-list {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-4);
	}

	.empty {
		color: var(--color-muted);
	}
</style>
