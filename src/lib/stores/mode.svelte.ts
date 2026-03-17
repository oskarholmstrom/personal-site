import { browser } from '$app/environment';
import type { Mode, ModeInfo } from '$lib/types';

export const MODES: ModeInfo[] = [
	{ id: 'default', label: 'Default', description: 'Clean, minimal academic style' },
	{ id: 'terminal', label: 'Terminal', description: 'CRT terminal aesthetic' }
];

const STORAGE_KEY = 'site-mode';
const MODE_IDS = MODES.map((m) => m.id);

function getInitialMode(): Mode {
	if (browser) {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored && MODE_IDS.includes(stored as Mode)) {
			return stored as Mode;
		}
	}
	return 'default';
}

// AIDEV-NOTE: $effect for localStorage persistence lives in +layout.svelte (needs component context)
export const modeState = $state({ current: getInitialMode() });

export function setMode(mode: Mode): void {
	if (MODE_IDS.includes(mode)) {
		modeState.current = mode;
	}
}
