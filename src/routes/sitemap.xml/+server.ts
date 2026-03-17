import type { Project, BlogPostMeta } from '$lib/types';
import { slugFromPath } from '$lib/utils/blog';
import projectsData from '$lib/data/projects.json';

export const prerender = true;

const SITE_URL = 'https://holmstrom.se';

// AIDEV-NOTE: Sitemap is pre-rendered at build time by adapter-static
export function GET() {
	const staticPages = ['/', '/publications/', '/projects/', '/blog/'];

	const projects = (projectsData as Project[]).map((p) => `/projects/${p.id}/`);

	const postModules = import.meta.glob('/src/posts/*.md', { eager: true, import: 'metadata' });
	const blogSlugs = Object.entries(postModules)
		.filter(([, metadata]) => (metadata as Omit<BlogPostMeta, 'slug'>).published)
		.map(([path]) => `/blog/${slugFromPath(path)}/`);

	const allPages = [...staticPages, ...projects, ...blogSlugs];

	const urlEntries = allPages
		.map(
			(page) => `  <url>
    <loc>${SITE_URL}${page}</loc>
  </url>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml'
		}
	});
}
