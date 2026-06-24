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
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 1.5rem;
    margin-bottom: 3rem;
  }

  @media (max-width: 768px) {
    .performance-services-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
