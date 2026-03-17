<script lang="ts">
	import { MODES, modeState, setMode } from '$lib/stores/mode.svelte';
	import type { Mode } from '$lib/types';

	let open = $state(false);
	let panelEl: HTMLDivElement | undefined = $state(undefined);
	let toggleEl: HTMLButtonElement | undefined = $state(undefined);

	function handleToggle() {
		open = !open;
	}

	function handleSelect(mode: Mode) {
		setMode(mode);
		open = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			open = false;
			toggleEl?.focus();
		}
	}

	function handleWindowClick(event: MouseEvent) {
		if (!open) return;

		const target = event.target as Node;
		if (
			panelEl &&
			!panelEl.contains(target) &&
			toggleEl &&
			!toggleEl.contains(target)
		) {
			open = false;
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} onclick={handleWindowClick} />

<div class="mode-switcher">
	{#if open}
		<div class="mode-panel" bind:this={panelEl} role="radiogroup" aria-label="Select site mode">
			{#each MODES as mode (mode.id)}
				<button
					class="mode-option"
					class:active={modeState.current === mode.id}
					role="radio"
					aria-checked={modeState.current === mode.id}
					onclick={() => handleSelect(mode.id)}
				>
					<span class="mode-label">{mode.label}</span>
					<span class="mode-description">{mode.description}</span>
				</button>
			{/each}
		</div>
	{/if}

	<button
		class="mode-toggle"
		bind:this={toggleEl}
		onclick={handleToggle}
		aria-expanded={open}
		aria-haspopup="true"
		aria-label="Switch site mode"
	>
		<svg
			width="18"
			height="18"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="3" />
			<path
				d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
			/>
		</svg>
		<span class="mode-toggle-label">Mode</span>
	</button>
</div>

<style>
	.mode-switcher {
		position: fixed;
		bottom: var(--spacing-5);
		right: var(--spacing-5);
		z-index: 9999;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: var(--spacing-2);
	}

	.mode-toggle {
		display: inline-flex;
		align-items: center;
		gap: var(--spacing-2);
		padding: var(--spacing-2) var(--spacing-3);
		background-color: var(--color-bg);
		color: var(--color-muted);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		cursor: pointer;
		font-size: 0.8125rem;
		line-height: 1;
		box-shadow: 0 1px 3px rgb(0 0 0 / 0.08);
		transition:
			color 0.15s ease,
			border-color 0.15s ease,
			box-shadow 0.15s ease;
	}

	.mode-toggle:hover,
	.mode-toggle:focus-visible {
		color: var(--color-text);
		border-color: var(--color-accent);
		box-shadow: 0 2px 8px rgb(0 0 0 / 0.12);
		outline: none;
	}

	.mode-toggle-label {
		user-select: none;
	}

	.mode-panel {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-1);
		min-width: 14rem;
		padding: var(--spacing-2);
		background-color: var(--color-bg);
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		box-shadow: 0 4px 16px rgb(0 0 0 / 0.12);
	}

	.mode-option {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-1);
		width: 100%;
		padding: var(--spacing-2) var(--spacing-3);
		background: none;
		border: 1px solid transparent;
		border-radius: var(--radius);
		color: var(--color-text);
		cursor: pointer;
		text-align: left;
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease;
	}

	.mode-option:hover {
		background-color: color-mix(in srgb, var(--color-accent) 6%, transparent);
		border-color: var(--color-border);
	}

	.mode-option:focus-visible {
		outline: 2px solid var(--color-accent);
		outline-offset: -2px;
	}

	.mode-option.active {
		background-color: color-mix(in srgb, var(--color-accent) 10%, transparent);
		border-color: var(--color-accent);
	}

	.mode-label {
		font-size: 0.875rem;
		font-weight: 600;
		line-height: 1.2;
	}

	.mode-description {
		font-size: 0.75rem;
		color: var(--color-muted);
		line-height: 1.3;
	}
</style>
