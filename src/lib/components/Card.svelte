<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * Card — design-system surface primitive (Tailwind-first).
	 *
	 * Standardizes the white surface used across the site: radius, border,
	 * shadow, padding, and the hover lift. Use it for grid items like service,
	 * review, and diagnostic cards instead of re-implementing the same block.
	 */
	interface Props {
		/** Card contents. */
		children: Snippet;
		/** Emphasized variant (navy border + subtle navy gradient). */
		featured?: boolean;
		/** Disable the hover lift (e.g. for static info tiles). */
		interactive?: boolean;
		/** Extra utility classes to merge onto the card. */
		class?: string;
	}

	let { children, featured = false, interactive = true, class: extra = '' }: Props = $props();

	const base = 'relative rounded-lg border p-6 shadow-sm transition duration-300';
	const surface = $derived(
		featured
			? 'border-scotia-navy bg-gradient-to-br from-scotia-navy/5 to-scotia-navy/10'
			: 'border-gray-200 bg-white'
	);
	const hover = $derived(
		interactive ? 'motion-safe:hover:-translate-y-1 hover:border-scotia-navy hover:shadow-lg' : ''
	);
	const classes = $derived(`${base} ${surface} ${hover} ${extra}`.trim());
</script>

<div class={classes}>
	{@render children()}
</div>
