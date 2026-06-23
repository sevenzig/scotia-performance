<script lang="ts">
	/**
	 * SectionHeading — design-system primitive for section titles.
	 *
	 * Standardizes the title (and optional subtitle) typography and the spacing
	 * around it so every section reads identically. The block owns the gap to the
	 * content that follows it (`--section-heading-gap`); consumers should not add
	 * their own margins to the title/subtitle.
	 */
	interface Props {
		/** The section title text. */
		title: string;
		/** Optional supporting copy shown beneath the title. */
		subtitle?: string;
		/** Optional id for the heading (anchor targets / aria-labelledby). */
		id?: string;
		/** Horizontal alignment of the heading block. */
		align?: 'center' | 'left';
	}

	let { title, subtitle, id, align = 'center' }: Props = $props();
</script>

<div class="section-heading" class:left={align === 'left'}>
	<h2 {id}>{title}</h2>
	{#if subtitle}
		<p class="subtitle">{subtitle}</p>
	{/if}
</div>

<style>
	.section-heading {
		margin-bottom: var(--section-heading-gap, 3rem);
		text-align: center;
	}

	.section-heading.left {
		text-align: left;
	}

	h2 {
		margin: 0;
		font-family: var(--font-primary);
		font-size: clamp(2rem, 4vw, 2.5rem);
		font-weight: var(--font-weight-bold, 700);
		line-height: 1.2;
		color: var(--color-scotia-navy);
		/* Override the global decorative <h2> defaults (inline-block + ::after bar)
		   so section headings stay clean and consistently centered. */
		display: block;
	}

	h2::after {
		content: none;
	}

	.subtitle {
		max-width: 600px;
		margin: 0.75rem auto 0;
		font-size: 1.125rem;
		line-height: 1.5;
		color: var(--scotia-gray, #6b7280);
	}

	.section-heading.left .subtitle {
		margin-left: 0;
		margin-right: 0;
	}

	@media (max-width: 768px) {
		.section-heading {
			margin-bottom: var(--section-heading-gap-mobile, 2rem);
		}

		.subtitle {
			font-size: 1rem;
		}
	}
</style>
