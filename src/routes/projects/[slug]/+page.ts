import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import type { Project } from '$lib/types';
import projectsData from '$lib/data/projects.json';

export function entries() {
	return (projectsData as Project[]).map((p) => ({ slug: p.id }));
}

export async function load({ params }) {
	const project = (projectsData as Project[]).find((p) => p.id === params.slug);
	if (!project) error(404, 'Project not found');

	// AIDEV-NOTE: content components live in src/lib/projects/[id]/Content.svelte
	// Projects without a Content.svelte show a "coming soon" stub
	const modules = import.meta.glob('/src/lib/projects/*/Content.svelte');
	const modulePath = `/src/lib/projects/${params.slug}/Content.svelte`;
	let content: Component | null = null;

	if (modules[modulePath]) {
		const mod = await modules[modulePath]();
		content = (mod as { default: Component }).default;
	}

	return { project, content };
}
