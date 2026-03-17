<script lang="ts">
	import { page } from '$app/state';

	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/publications/', label: 'Publications' },
		{ href: '/projects/', label: 'Projects' },
		{ href: '/blog/', label: 'Blog' }
	] as const;

	// AIDEV-NOTE: Home uses exact match; all other routes use startsWith for nested paths
	function isActive(href: string): boolean {
		const pathname = page.url.pathname;
		if (href === '/') return pathname === '/';
		return pathname.startsWith(href);
	}
</script>

<nav class="nav" aria-label="Main navigation">
	<div class="nav-inner">
		<a href="/" class="site-name">holmstrom.se</a>
		<ul class="nav-links">
			{#each links as link (link.href)}
				<li>
					<a href={link.href} class:active={isActive(link.href)} aria-current={isActive(link.href) ? 'page' : undefined}>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</div>
</nav>

<style>
	.nav {
		padding: var(--spacing-4) var(--spacing-5);
		border-bottom: 1px solid var(--color-border);
	}

	.nav-inner {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-4);
		max-width: var(--max-width);
		margin: 0 auto;
	}

	.site-name {
		font-family: var(--font-body);
		font-weight: 700;
		font-size: 1.125rem;
		color: var(--color-text);
		text-decoration: none;
	}

	.site-name:hover {
		text-decoration: none;
		color: var(--color-accent);
	}

	.nav-links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--spacing-4);
		list-style: none;
		padding: 0;
	}

	.nav-links a {
		color: var(--color-muted);
		font-family: var(--font-body);
		font-size: 0.9375rem;
		text-decoration: none;
		transition: color 0.15s ease;
	}

	.nav-links a:hover {
		color: var(--color-text);
		text-decoration: none;
	}

	.nav-links a.active {
		color: var(--color-accent);
		font-weight: 600;
	}

	@media (min-width: 640px) {
		.nav-inner {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}
	}
</style>
