<script lang="ts">
  import type { Component } from 'svelte';

  const { title, description, link = '#', icon = null } = $props<{
    title: string;
    description: string;
    link?: string;
    icon?: Component | null;
  }>();
</script>

<div class="service-card">
  {#if icon}
    {@const Icon = icon}
    <div class="service-card__icon">
      <Icon />
    </div>
  {/if}
  <h3 class="service-card__title">{title}</h3>
  <p class="service-card__description">{description}</p>
  <a href={link} class="service-card__link">Learn More</a>
</div>

<style>
  .service-card {
    background-color: var(--color-scotia-white);
    border-radius: var(--border-radius-lg);
    box-shadow: var(--shadow-sm);
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;

    /* Responsive height constraints following best practices */
    height: 40vh;
    min-height: 450px;
    max-height: 700px;
    
    /* Essential for proper layout */
    overflow: hidden;
    
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  
  @media (min-width: 768px) {
    .service-card {
      /* Desktop - slightly taller */
      height: 45vh;
      /* min-height and max-height remain the same */
      min-height: 450px;
      max-height: 700px;
    }
  }
  
  .service-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
  
  .service-card__icon {
    margin-bottom: 0.75rem;
    color: var(--color-scotia-blue);
    flex-shrink: 0;
  }
  
  .service-card__icon svg {
    width: 48px;
    height: 48px;
  }
  
  .service-card__title {
    font-family: var(--font-primary);
    font-weight: 600;
    font-size: var(--font-size-xl);
    color: var(--color-scotia-blue);
    margin-bottom: 0.5rem;
    flex-shrink: 0;
  }
  
  .service-card__description {
    color: var(--color-scotia-slate);
    font-size: 1rem;
    margin-bottom: 1.5rem;
    flex-grow: 1;
    line-height: 1.6;
    overflow-y: auto;
  }
  
  .service-card__link {
    font-family: var(--font-primary);
    font-weight: 500;
    color: var(--color-scotia-blue);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    margin-top: auto;
    flex-shrink: 0;
  }
  
  .service-card__link::after {
    content: '';
    width: 6px;
    height: 6px;
    border-top: 2px solid var(--color-scotia-blue);
    border-right: 2px solid var(--color-scotia-blue);
    transform: rotate(45deg);
    margin-left: 0.25rem;
    transition: transform 0.3s ease;
  }
  
  .service-card__link:hover {
    color: var(--color-scotia-navy);
  }
  
  .service-card__link:hover::after {
    transform: translateX(4px) rotate(45deg);
  }
  
  /* Respect reduced motion preferences */
  @media (prefers-reduced-motion: reduce) {
    .service-card {
      transition: none;
    }
    
    .service-card:hover {
      transform: none;
    }
    
    .service-card__link::after {
      transition: none;
    }
    
    .service-card__link:hover::after {
      transform: rotate(45deg);
    }
  }
</style> 