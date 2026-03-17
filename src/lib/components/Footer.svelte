<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer>
	<div class="footer-inner">
		<p class="copyright">&copy; {currentYear} Oskar Holmstr&ouml;m</p>
		<nav aria-label="Footer links">
			<ul>
				<li>
					<a href="https://github.com/oskho" target="_blank" rel="noopener noreferrer">
						GitHub
					</a>
				</li>
				<li>
					<a href="mailto:oskar@holmstrom.se">Email</a>
				</li>
			</ul>
		</nav>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--color-border);
		margin-top: var(--spacing-8);
		padding: var(--spacing-6) var(--spacing-4);
	}

	.footer-inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--spacing-4);
		max-width: var(--max-width);
		margin: 0 auto;
	}

	.copyright {
		color: var(--color-muted);
		font-size: 0.875rem;
	}

	nav ul {
		display: flex;
		gap: var(--spacing-4);
		list-style: none;
		padding: 0;
	}

	nav a {
		color: var(--color-muted);
		font-size: 0.875rem;
	}

	nav a:hover {
		color: var(--color-text);
	}
</style>
