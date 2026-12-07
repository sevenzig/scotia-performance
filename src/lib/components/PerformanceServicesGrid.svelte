<script lang="ts">
  import type { Snippet } from 'svelte';

  const { children } = $props<{ children: Snippet }>();
</script>

<div class="performance-services-grid">
  {@render children()}
</div>

<style>
  .performance-services-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
    margin-bottom: 3rem;
  }

  @media (min-width: 640px) {
    .performance-services-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    /* Featured card (first child) spans full row */
    .performance-services-grid > :global(*:first-child) {
      grid-column: 1 / -1;
    }
  }

  @media (min-width: 1024px) {
    .performance-services-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
</style>
