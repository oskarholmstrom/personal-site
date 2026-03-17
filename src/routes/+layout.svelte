<script lang="ts">
	import '../app.css';
	import { browser } from '$app/environment';
	import { modeState } from '$lib/stores/mode.svelte';
	import DefaultShell from '$lib/modes/default/Shell.svelte';
	import ModeSwitcher from '$lib/components/ModeSwitcher.svelte';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	// AIDEV-NOTE: Body class management — adds/removes mode class for CSS custom property overrides
	$effect(() => {
		if (browser) {
			const className = `mode-${modeState.current}`;
			document.body.classList.add(className);
			return () => {
				document.body.classList.remove(className);
			};
		}
	});

	// AIDEV-NOTE: localStorage persistence — writes mode on change, separate from store for SSR safety
	$effect(() => {
		if (browser) {
			localStorage.setItem('site-mode', modeState.current);
		}
	});
</script>

<svelte:head>
	<meta property="og:site_name" content="Oskar Holmström" />
	<meta property="og:locale" content="en_GB" />

	<script
		data-goatcounter="https://oskarholmstrom.goatcounter.com/count"
		async
		src="//gc.zgo.at/count.js"
	></script>
</svelte:head>

{#if modeState.current === 'default'}
	<DefaultShell {children} />
{:else if modeState.current === 'terminal'}
	{#await import('$lib/modes/terminal/Shell.svelte') then { default: TerminalShell }}
		<TerminalShell {children} />
	{/await}
{/if}

<ModeSwitcher />
