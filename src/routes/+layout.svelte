<script lang="ts">
	import '../app.css';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<Nav />

<main class="content">
	{@render children()}
</main>

<Footer />

<style>
	.content {
		max-width: var(--max-width);
		margin: 0 auto;
		padding-inline: var(--spacing-4);
		padding-block: var(--spacing-6);
	}
</style>
