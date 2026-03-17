<script lang="ts">
	import { page } from '$app/state';

	const links = [
		{ href: '/', label: 'home' },
		{ href: '/publications/', label: 'publications' },
		{ href: '/projects/', label: 'projects' },
		{ href: '/blog/', label: 'blog' }
	] as const;

	// AIDEV-NOTE: Home uses exact match; all other routes use startsWith for nested paths
	function isActive(href: string): boolean {
		const pathname = page.url.pathname;
		if (href === '/') return pathname === '/';
		return pathname.startsWith(href);
	}
</script>

<nav class="terminal-nav" aria-label="Main navigation">
	<ul class="terminal-links">
		{#each links as link (link.href)}
			<li>
				<a
					href={link.href}
					class="terminal-link"
					class:active={isActive(link.href)}
					aria-current={isActive(link.href) ? 'page' : undefined}
				>
					<span class="prompt">visitor@holmstrom.se:~$</span>
					<span class="command">cd {link.href === '/' ? '~' : link.href}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.terminal-nav {
		padding: var(--spacing-4) var(--spacing-5);
		border-bottom: 1px solid var(--color-border);
		background: var(--color-bg);
		font-family: var(--font-mono);
	}

	.terminal-links {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: var(--spacing-2);
		max-width: var(--max-width);
		margin: 0 auto;
	}

	.terminal-link {
		display: inline-flex;
		gap: 0.5ch;
		text-decoration: none;
		font-size: 0.875rem;
		line-height: 1.6;
		color: var(--color-text);
		position: relative;
	}

	.terminal-link:hover {
		text-decoration: none;
	}

	.prompt {
		color: var(--color-muted);
		user-select: none;
	}

	.command {
		color: var(--color-text);
	}

	.terminal-link:hover .command {
		color: var(--color-accent);
	}

	.terminal-link.active .command {
		color: var(--color-accent);
		font-weight: 700;
	}

	/* AIDEV-NOTE: Blinking cursor on the active link via ::after pseudo-element */
	.terminal-link.active::after {
		content: '\2588';
		color: var(--color-accent);
		animation: blink 1s step-end infinite;
		margin-left: 0.25ch;
	}

	@keyframes blink {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0;
		}
	}
</style>
