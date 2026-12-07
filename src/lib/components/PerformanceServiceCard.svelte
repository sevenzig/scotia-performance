<script lang="ts">
  import type { Snippet } from 'svelte';

  const {
    title,
    description,
    link,
    featured = false,
    featuredBadge = 'Most Popular',
    children
  } = $props<{
    title: string;
    description: string;
    link?: string;
    featured?: boolean;
    featuredBadge?: string;
    children?: Snippet;
  }>();
</script>

{#if link}
  <a
    href={link}
    class="performance-service-card"
    class:featured
  >
    {#if featured}
      <span class="featured-badge">{featuredBadge}</span>
    {/if}
    <h3>{title}</h3>
    <p>{description}</p>
    {@render children?.()}
  </a>
{:else}
  <div class="performance-service-card" class:featured>
    {#if featured}
      <span class="featured-badge">{featuredBadge}</span>
    {/if}
    <h3>{title}</h3>
    <p>{description}</p>
    {@render children?.()}
  </div>
{/if}

<style>
  .performance-service-card {
    display: block;
    min-width: 0;
    background-color: white;
    padding: 1.75rem;
    border-radius: 0.75rem;
    border: 1px solid #e5e7eb;
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    position: relative;
    box-shadow: var(--shadow-sm);
    text-decoration: none;
    color: inherit;
    height: 100%;

    --accent-color: var(--scotia-blue, var(--color-scotia-navy));
    --glow-color: rgba(30, 58, 138, 0.4);
    --shadow-color: rgba(30, 58, 138, 0.25);
    --shimmer-color: rgba(255, 255, 255, 0.6);
  }

  .performance-service-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      110deg,
      transparent 25%,
      var(--shimmer-color) 45%,
      var(--shimmer-color) 55%,
      transparent 75%
    );
    transform: translateX(-100%);
    transition: transform 0.6s ease;
    z-index: 1;
    pointer-events: none;
    border-radius: 0.75rem;
    opacity: 0;
    clip-path: inset(0 0 0 0 round 0.75rem);
  }

  .performance-service-card:hover {
    transform: translateY(-10px);
    border-color: var(--accent-color);
    box-shadow:
      0 20px 40px var(--shadow-color),
      0 10px 20px rgba(0, 0, 0, 0.1),
      0 0 0 1px var(--accent-color),
      0 0 20px var(--glow-color);
  }

  .performance-service-card:hover::before {
    transform: translateX(100%);
    opacity: 1;
  }

  .performance-service-card:not(:hover)::before {
    transform: translateX(-100%);
    opacity: 0;
    transition: transform 0s, opacity 0.2s ease;
  }

  .performance-service-card > * {
    position: relative;
    z-index: 2;
  }

  .performance-service-card.featured {
    border-color: var(--accent-color);
    background: linear-gradient(135deg, rgba(30, 58, 138, 0.05), rgba(30, 58, 138, 0.1));
    --glow-color: rgba(30, 58, 138, 0.6);
    --shadow-color: rgba(30, 58, 138, 0.35);
  }

  .featured-badge {
    position: absolute;
    top: -0.75rem;
    inset-inline-start: 1.5rem;
    background-color: var(--accent-color);
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 1rem;
    font-size: 0.75rem;
    font-weight: 600;
    z-index: 3;
  }

  .performance-service-card h3 {
    color: var(--accent-color);
    margin-bottom: 1rem;
    font-weight: 600;
    font-size: 1.25rem;
  }

  .performance-service-card p {
    color: #374151;
    line-height: 1.6;
    margin: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .performance-service-card {
      transition: none;
    }

    .performance-service-card:hover {
      transform: none;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .performance-service-card::before {
      display: none;
    }
  }
</style>
