import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import type { BlogPostMeta } from '$lib/types';
import { slugFromPath } from '$lib/utils/blog';

type MdsvexModule = { default: Component; metadata: Omit<BlogPostMeta, 'slug'> };

export function entries() {
	const postModules = import.meta.glob('/src/posts/*.md', { eager: true, import: 'metadata' });

	return Object.entries(postModules)
		.filter(([, metadata]) => (metadata as Omit<BlogPostMeta, 'slug'>).published)
		.map(([path]) => ({ slug: slugFromPath(path) }));
}

export async function load({ params }) {
	const postModules = import.meta.glob('/src/posts/*.md') as Record<
		string,
		() => Promise<MdsvexModule>
	>;

	const match = Object.entries(postModules).find(
		([path]) => slugFromPath(path) === params.slug
	);

	if (!match) {
		error(404, 'Post not found');
	}

	const post = await match[1]();

	if (!post.metadata.published) {
		error(404, 'Post not found');
	}

	return {
		content: post.default,
		meta: { ...post.metadata, slug: params.slug } as BlogPostMeta
	};
}
