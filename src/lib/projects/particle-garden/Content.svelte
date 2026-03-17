<script lang="ts">
	interface Particle {
		x: number;
		y: number;
		vx: number;
		vy: number;
		radius: number;
		alpha: number;
	}

	const PARTICLE_COUNT = 200;
	const ATTRACT_STRENGTH = 0.0003;
	const DRIFT_SPEED = 0.3;
	const DAMPING = 0.998;
	const EDGE_BOUNCE = -0.8;

	// AIDEV-NOTE: Fallback colors must match :root defaults in app.css
	const DEFAULT_ACCENT = '#2563eb';
	const DEFAULT_BG = '#ffffff';

	let containerEl: HTMLDivElement | undefined = $state();
	let canvasEl: HTMLCanvasElement | undefined = $state();
	let canvasWidth = $state(800);
	let canvasHeight = $state(500);

	let mouseX = $state<number | null>(null);
	let mouseY = $state<number | null>(null);
	let mouseOver = $state(false);

	let accentColor = $state(DEFAULT_ACCENT);
	let bgColor = $state(DEFAULT_BG);

	function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
		const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
		if (!result) return null;
		return {
			r: parseInt(result[1], 16),
			g: parseInt(result[2], 16),
			b: parseInt(result[3], 16)
		};
	}

	function createParticles(width: number, height: number): Particle[] {
		const particles: Particle[] = [];
		for (let i = 0; i < PARTICLE_COUNT; i++) {
			particles.push({
				x: Math.random() * width,
				y: Math.random() * height,
				vx: (Math.random() - 0.5) * DRIFT_SPEED,
				vy: (Math.random() - 0.5) * DRIFT_SPEED,
				radius: 1 + Math.random() * 3,
				alpha: 0.2 + Math.random() * 0.6
			});
		}
		return particles;
	}

	let particles: Particle[] = [];

	// AIDEV-NOTE: ResizeObserver tracks container size so the canvas stays responsive
	$effect(() => {
		if (!containerEl) return;

		const observer = new ResizeObserver((entries) => {
			for (const entry of entries) {
				canvasWidth = entry.contentRect.width;
			}
		});

		observer.observe(containerEl);

		return () => observer.disconnect();
	});

	// AIDEV-NOTE: Re-read CSS custom properties when accent/bg might change (e.g. mode switch)
	$effect(() => {
		if (!canvasEl) return;

		function readColors() {
			const styles = getComputedStyle(canvasEl!);
			accentColor = styles.getPropertyValue('--color-accent').trim() || DEFAULT_ACCENT;
			bgColor = styles.getPropertyValue('--color-bg').trim() || DEFAULT_BG;
		}

		readColors();

		const colorObserver = new MutationObserver(readColors);
		colorObserver.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['class', 'style']
		});
		colorObserver.observe(document.body, {
			attributes: true,
			attributeFilter: ['class', 'style']
		});

		return () => colorObserver.disconnect();
	});

	// AIDEV-NOTE: Main animation loop — uses requestAnimationFrame with proper cleanup
	$effect(() => {
		if (!canvasEl) return;

		const ctx = canvasEl.getContext('2d');
		if (!ctx) return;

		const w = canvasWidth;
		const h = canvasHeight;

		if (particles.length === 0 || particles.length !== PARTICLE_COUNT) {
			particles = createParticles(w, h);
		}

		let animationId: number;

		function draw() {
			if (!ctx) return;

			const rgb = hexToRgb(accentColor);
			const r = rgb?.r ?? 37;
			const g = rgb?.g ?? 99;
			const b = rgb?.b ?? 235;

			ctx.fillStyle = bgColor;
			ctx.fillRect(0, 0, w, h);

			const isMouseActive = mouseOver && mouseX !== null && mouseY !== null;

			for (const p of particles) {
				// Mouse attraction
				if (isMouseActive) {
					const dx = mouseX! - p.x;
					const dy = mouseY! - p.y;
					const distSq = dx * dx + dy * dy;
					const dist = Math.sqrt(distSq);
					if (dist > 1) {
						p.vx += dx * ATTRACT_STRENGTH;
						p.vy += dy * ATTRACT_STRENGTH;
					}
				} else {
					// Gentle random drift when no mouse
					p.vx += (Math.random() - 0.5) * 0.02;
					p.vy += (Math.random() - 0.5) * 0.02;
				}

				// Apply velocity damping
				p.vx *= DAMPING;
				p.vy *= DAMPING;

				// Clamp velocity to prevent particles from moving too fast
				const maxSpeed = 2;
				const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
				if (speed > maxSpeed) {
					p.vx = (p.vx / speed) * maxSpeed;
					p.vy = (p.vy / speed) * maxSpeed;
				}

				// Update position
				p.x += p.vx;
				p.y += p.vy;

				// Bounce off edges
				if (p.x < p.radius) {
					p.x = p.radius;
					p.vx *= EDGE_BOUNCE;
				} else if (p.x > w - p.radius) {
					p.x = w - p.radius;
					p.vx *= EDGE_BOUNCE;
				}

				if (p.y < p.radius) {
					p.y = p.radius;
					p.vy *= EDGE_BOUNCE;
				} else if (p.y > h - p.radius) {
					p.y = h - p.radius;
					p.vy *= EDGE_BOUNCE;
				}

				// Draw particle
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
				ctx.fill();
			}

			animationId = requestAnimationFrame(draw);
		}

		animationId = requestAnimationFrame(draw);

		return () => cancelAnimationFrame(animationId);
	});

	function handleMouseMove(event: MouseEvent) {
		if (!canvasEl) return;
		const rect = canvasEl.getBoundingClientRect();
		mouseX = event.clientX - rect.left;
		mouseY = event.clientY - rect.top;
	}

	function handleMouseEnter() {
		mouseOver = true;
	}

	function handleMouseLeave() {
		mouseOver = false;
		mouseX = null;
		mouseY = null;
	}
</script>

<div class="particle-garden" bind:this={containerEl}>
	<!-- AIDEV-NOTE: canvas uses aria-label for accessibility; fallback text for no-JS -->
	<canvas
		bind:this={canvasEl}
		width={canvasWidth}
		height={canvasHeight}
		aria-label="Interactive particle animation — particles attract toward your cursor"
		onmousemove={handleMouseMove}
		onmouseenter={handleMouseEnter}
		onmouseleave={handleMouseLeave}
	>
		Particle animation: 200 colored particles drift and attract toward your cursor.
	</canvas>
	<p class="description">
		This canvas contains {PARTICLE_COUNT} particles drifting through space. Move your cursor over the
		canvas to attract them — they will gently gravitate toward your pointer and bounce off the edges.
		The particle colors reflect the current site mode.
	</p>
</div>

<style>
	.particle-garden {
		width: 100%;
		max-width: var(--max-width);
	}

	canvas {
		display: block;
		width: 100%;
		height: 500px;
		border-radius: var(--radius);
		border: 1px solid var(--color-border);
	}

	.description {
		margin-top: var(--spacing-4);
		font-family: var(--font-body);
		font-size: 0.95rem;
		color: var(--color-muted);
		line-height: 1.6;
	}
</style>
