import type { Project } from '$lib/types';
import projectsData from '$lib/data/projects.json';

export function load() {
	const projects = (projectsData as Project[]).sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
	);
	return { projects };
}
