import type { BlogPostMeta } from '$lib/types';
import { slugFromPath, sortPosts } from '$lib/utils/blog';

export function load() {
	const postModules = import.meta.glob('/src/posts/*.md', { eager: true, import: 'metadata' });

	const posts: BlogPostMeta[] = Object.entries(postModules)
		.map(([path, metadata]) => ({
			...(metadata as Omit<BlogPostMeta, 'slug'>),
			slug: slugFromPath(path)
		}))
		.filter((post) => post.published);

	return { posts: sortPosts(posts) };
}
