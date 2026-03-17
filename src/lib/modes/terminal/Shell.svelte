<script lang="ts">
	import type { Snippet } from 'svelte';
	import './mode.css';
	import TerminalNav from './TerminalNav.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<!-- AIDEV-NOTE: CRT effects (scanlines, text glow) are purely cosmetic via scoped CSS -->
<div class="terminal-shell">
	<a href="#main-content" class="skip-link">Skip to content</a>
	<TerminalNav />

	<main id="main-content" class="content">
		{@render children()}
	</main>

	<Footer />
</div>

<style>
	.terminal-shell {
		min-height: 100dvh;
		position: relative;
		text-shadow: 0 0 4px var(--color-accent);
	}

	/* AIDEV-NOTE: Scanline overlay — pointer-events: none keeps content clickable */
	.terminal-shell::after {
		content: '';
		position: fixed;
		inset: 0;
		pointer-events: none;
		z-index: 9999;
		background: repeating-linear-gradient(
			to bottom,
			transparent 0px,
			transparent 2px,
			rgba(0, 0, 0, 0.15) 2px,
			rgba(0, 0, 0, 0.15) 4px
		);
	}

	.content {
		max-width: var(--max-width);
		margin: 0 auto;
		padding-inline: var(--spacing-4);
		padding-block: var(--spacing-6);
	}

	.skip-link {
		position: absolute;
		top: -100%;
		left: var(--spacing-4);
		z-index: 10000;
		padding: var(--spacing-2) var(--spacing-4);
		background-color: var(--color-accent);
		color: var(--color-bg);
		font-family: var(--font-mono);
		font-weight: 600;
		font-size: 0.875rem;
		border-radius: var(--radius);
		text-decoration: none;
	}

	.skip-link:focus {
		top: var(--spacing-2);
	}
</style>
