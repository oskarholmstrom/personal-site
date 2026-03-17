export interface Publication {
	id: string;
	title: string;
	authors: string[];
	venue: string;
	year: number;
	url?: string;
	abstract?: string;
	tags: string[];
}

export interface Project {
	id: string;
	title: string;
	date: string;
	summary: string;
	tags: string[];
	featured: boolean;
}

export interface BlogPostMeta {
	title: string;
	date: string;
	summary: string;
	tags: string[];
	published: boolean;
	slug: string;
}

export type Mode = 'default' | 'terminal';

export interface ModeInfo {
	id: Mode;
	label: string;
	description: string;
}
