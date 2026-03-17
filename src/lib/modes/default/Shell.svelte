<script lang="ts">
	import type { Snippet } from 'svelte';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<a href="#main-content" class="skip-link">Skip to content</a>

<Nav />

<main id="main-content" class="content">
	{@render children()}
</main>

<Footer />

<style>
	.skip-link {
		position: absolute;
		top: -100%;
		left: var(--spacing-4);
		z-index: 10000;
		padding: var(--spacing-2) var(--spacing-4);
		background-color: var(--color-accent);
		color: var(--color-bg);
		font-weight: 600;
		font-size: 0.875rem;
		border-radius: var(--radius);
		text-decoration: none;
	}

	.skip-link:focus {
		top: var(--spacing-2);
	}

	.content {
		max-width: var(--max-width);
		margin: 0 auto;
		padding-inline: var(--spacing-4);
		padding-block: var(--spacing-6);
	}
</style>
