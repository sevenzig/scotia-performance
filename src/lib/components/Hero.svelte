<script lang="ts">
  import { businessHoursService } from '$lib/services/BusinessHoursService';
  import { Clock, MapPin } from '@lucide/svelte';
  import { companyInfo } from '$lib/data/companyInfo';
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';

  let hoursText = $state('Hours available by phone');
  let mounted = $state(false);

  function updateBusinessHours() {
    if (!browser) return;
    try {
      const status = businessHoursService.getCurrentStatus();
      hoursText = status.message || 'Hours available by phone';
    } catch (error) {
      console.warn('Error updating business hours:', error);
      hoursText = 'Hours available by phone';
    }
  }

  onMount(() => {
    mounted = true;
    updateBusinessHours();
    const interval = setInterval(updateBusinessHours, 60000);
    return () => clearInterval(interval);
  });
</script>

<section class="hero">
  <div class="container">
    <div class="hero-content">
      <h1>Scotia Performance Auto</h1>
      <h2>Professional Auto Service & Repair</h2>
      <p class="hero-description">Specializing in performance tuning, maintenance, and repairs for all makes and models. Our skilled technicians deliver exceptional service with transparency and integrity.</p>
      <a href="tel:+15182801698" class="cta-button">Schedule Service: (518) 280-1698</a>
    </div>
    <div class="info-card">
      <div class="info-items">
        <div class="info-item">
          <span class="info-icon">{#if mounted}<Clock size={16} />{/if}</span>
          <span class="info-text">{hoursText || 'Hours available by phone'}</span>
        </div>
        <div class="info-item">
          <span class="info-icon">{#if mounted}<MapPin size={16} />{/if}</span>
          <span class="info-text"><a href={`https://www.google.com/maps/search/?api=1&query=${companyInfo.address.coordinates.latitude},${companyInfo.address.coordinates.longitude}`} class="address-link">24 Sacandaga Rd, Scotia, NY 12302</a></span>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    background-color: var(--scotia-blue);
    background-image: linear-gradient(rgba(15, 23, 42, 0.72), rgba(15, 23, 42, 0.78)), url('/images/optimized/garage-lg.webp');
    background-size: cover;
    background-position: center;
    color: white;
    padding-block: 3.5rem;
    position: relative;
    min-height: clamp(460px, 60dvh, 680px);
    display: flex;
    align-items: center;
  }

  @media (min-width: 768px) {
    .hero {
      background-image: linear-gradient(rgba(15, 23, 42, 0.72), rgba(15, 23, 42, 0.78)), url('/images/optimized/garage-xl.webp');
    }
  }

  @media (min-width: 1367px) {
    .hero {
      background-image: linear-gradient(rgba(15, 23, 42, 0.72), rgba(15, 23, 42, 0.78)), url('/images/optimized/garage-xxl.webp');
    }
  }

  @media (min-width: 768px) {
    .hero {
      padding-block: 4.5rem;
      min-height: clamp(500px, 64dvh, 720px);
    }
  }

  .container {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  /* ── Hero content (leads) ───────────────────────────── */
  .hero-content {
    text-align: center;
    max-width: 760px;
    margin-inline: auto;
  }

  .hero-content h1 {
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-weight: 700;
    font-size: clamp(2rem, 4.5vw, 3.25rem);
    line-height: 1.15;
    margin-block: 0 0.75rem;
    color: white;
    text-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
  }

  .hero-content h2 {
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-weight: 500;
    font-size: clamp(1.125rem, 2vw, 1.5rem);
    line-height: 1.3;
    margin-block: 0 1rem;
    color: rgba(255, 255, 255, 0.95);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  }

  .hero-description {
    margin-block: 0 2rem;
    margin-inline: auto;
    max-width: 600px;
    line-height: 1.6;
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.9);
  }

  @media (min-width: 768px) {
    .hero-description {
      font-size: 1.125rem;
    }
  }

  .cta-button {
    display: inline-block;
    background-color: var(--color-scotia-red, #e63946);
    padding-block: 0.875rem;
    padding-inline: 2rem;
    font-weight: 600;
    font-size: 1.125rem;
    color: white;
    text-decoration: none;
    border-radius: var(--radius-md, 0.375rem);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    transition: background-color 0.25s ease, transform 0.2s ease, box-shadow 0.25s ease;
    max-width: 100%;
    text-align: center;
    box-sizing: border-box;
  }

  .cta-button:hover {
    background-color: #c82834;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
  }

  /* ── Info card (trails) ─────────────────────────────── */
  .info-card {
    background-color: rgba(15, 23, 42, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(8px);
    padding-block: 0.5rem;
    padding-inline: 1.25rem;
    border-radius: var(--radius-lg, 0.5rem);
    margin-block-start: 2.5rem;
    margin-inline: auto;
    max-width: 100%;
    width: fit-content;
  }

  .info-items {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    align-items: center;
    text-align: center;
  }

  @media (min-width: 601px) {
    .info-items {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 0.5rem 1.5rem;
      text-align: start;
    }
  }

  .info-item {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .info-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  .info-icon :global(svg) {
    stroke: rgba(255, 255, 255, 0.75);
    display: block;
  }

  .info-text {
    font-size: 0.8125rem;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.35;
  }

  .address-link,
  .address-link:visited,
  .address-link:link {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    -webkit-text-fill-color: rgba(255, 255, 255, 0.8);
  }

  .address-link:hover {
    color: white;
    text-decoration: underline;
    -webkit-text-fill-color: white;
  }


  @media (prefers-reduced-motion: reduce) {
    .cta-button {
      transition: none;
    }
  }
</style>
