import type { BlogPostMeta } from '$lib/types';

/** Strips date prefix and extension from a post filename: `2025-06-15-hello-world.md` → `hello-world` */
export function slugFromPath(path: string): string {
	const filename = path.split('/').pop() ?? '';
	return filename.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '');
}

/** Sorts posts by date descending (newest first). */
export function sortPosts(posts: BlogPostMeta[]): BlogPostMeta[] {
	return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** Formats `YYYY-MM-DD` as "15 June 2025". */
export function formatDate(dateStr: string): string {
	const date = new Date(dateStr + 'T00:00:00');
	return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
