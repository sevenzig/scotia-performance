<script lang="ts">
  import SectionHeading from './SectionHeading.svelte';
  import PerformanceServiceCard from './PerformanceServiceCard.svelte';
  import PerformanceServicesGrid from './PerformanceServicesGrid.svelte';

  const services = [
    {
      title: "Performance Tuning",
      description: "Professional ECU tuning and calibration for maximum power and efficiency. Custom mapping for your specific vehicle and performance goals."
    },
    {
      title: "Forced Induction Systems",
      description: "Turbocharger and supercharger installations, upgrades, and tuning. Complete forced induction solutions from bolt-on kits to custom turbo systems."
    },
    {
      title: "Engine Performance",
      description: "Complete engine modification and performance enhancement services. Turbo/supercharger installation and custom engine builds."
    },
    {
      title: "Speed Shop Services",
      description: "Complete aftermarket modifications and performance parts installation. Racing preparation and custom fabrication work."
    },
    {
      title: "Specialty Vehicle Tuning",
      description: "Brand-specific tuning expertise for Corvette, VW/Audi, Mercedes, Subaru, and other performance vehicles."
    },
    {
      title: "Suspension & Handling Upgrades",
      description: "Complete suspension system upgrades including coilovers, sway bars, strut braces, and alignment services to improve handling and vehicle dynamics."
    }
  ];
</script>

<section class="performance-services" id="performance-services">
  <div class="container">
    <SectionHeading
      title="Performance Services"
      subtitle="Unleash your vehicle's true potential with Scotia Performance's comprehensive automotive tuning and performance services."
    />

    <div class="stats-bar">
      <div class="stat-item">
        <span class="stat-value stat-value--num">4.7★</span>
        <span class="stat-label">41 reviews on Google</span>
      </div>
      <div class="stat-item">
        <span class="stat-value stat-value--num">10+ Years</span>
        <span class="stat-label">Under current ownership</span>
      </div>
      <div class="stat-item">
        <span class="stat-value stat-value--phrase">Any Make, Model & Year</span>
        <span class="stat-label">No brand restrictions</span>
      </div>
      <div class="stat-item">
        <span class="stat-value stat-value--phrase">We Don't Upsell</span>
        <span class="stat-label">Only fix what needs fixing</span>
      </div>
    </div>

    <PerformanceServicesGrid>
      {#each services as service, index}
        <PerformanceServiceCard
          title={service.title}
          description={service.description}
          featured={index === 0}
        />
      {/each}
    </PerformanceServicesGrid>

    <div class="cta-section">
      <h3>Ready to Boost Your Performance?</h3>
      <p>Contact Scotia Performance today for a consultation and discover what your vehicle can truly achieve.</p>
      <div class="cta-buttons">
        <a href="tel:+15182801698" class="btn-primary">Schedule Consultation</a>
        <a href="/services/performance" class="btn-secondary">Explore Performance Services</a>
      </div>
    </div>
  </div>
</section>

<style>
  .performance-services {
    padding-block: 3rem;
    background-color: var(--color-scotia-navy);
  }

  @media (min-width: 768px) {
    .performance-services {
      padding-block: 5rem;
    }
  }

  /* ── Section heading on dark ───────────────────────────── */
  :global(.performance-services .section-heading h2) {
    color: #ffffff;
  }
  :global(.performance-services .section-heading .subtitle) {
    color: rgba(255, 255, 255, 0.65);
  }

  /* ── Stats bar ─────────────────────────────────────────── */
  .stats-bar {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1px;
    background-color: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.75rem;
    overflow: hidden;
    margin-block-end: 3.5rem;
  }

  @media (min-width: 640px) {
    .stats-bar {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  .stat-item {
    background-color: var(--color-scotia-navy);
    text-align: center;
    padding: 1.5rem 1.25rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
  }

  /* Large treatment for numbers */
  .stat-value--num {
    font-family: var(--font-primary);
    font-size: clamp(1.75rem, 3vw, 2.5rem);
    font-weight: 800;
    color: #ffffff;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  /* Compact treatment for phrases */
  .stat-value--phrase {
    font-family: var(--font-primary);
    font-size: clamp(0.875rem, 1.5vw, 1rem);
    font-weight: 700;
    color: #ffffff;
    line-height: 1.25;
  }

  .stat-label {
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.5);
  }

  /* ── Service cards on dark background ─────────────────── */
  :global(.performance-services .performance-service-card) {
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 2px 8px rgba(0, 0, 0, 0.2);
  }

  :global(.performance-services .performance-service-card.featured) {
    background: linear-gradient(145deg, #162760, #1e3a8a);
    border-color: rgba(255, 255, 255, 0.15);
  }
  :global(.performance-services .performance-service-card.featured h3) {
    color: #ffffff;
  }
  :global(.performance-services .performance-service-card.featured p) {
    color: rgba(255, 255, 255, 0.72);
  }
  :global(.performance-services .performance-service-card.featured .featured-badge) {
    background-color: var(--color-scotia-red, #e63946);
  }

  /* ── CTA section ───────────────────────────────────────── */
  .cta-section {
    text-align: center;
    padding: 1.75rem 1.25rem;
    background-color: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 1rem;
  }

  .cta-section h3 {
    font-size: clamp(1.375rem, 2.5vw, 1.75rem);
    font-weight: 700;
    margin-block: 0 0.75rem;
    color: #ffffff;
  }

  .cta-section p {
    color: rgba(255, 255, 255, 0.65);
    max-width: 560px;
    margin-block: 0 1.75rem;
    margin-inline: auto;
    font-size: 1.0625rem;
    line-height: 1.55;
  }

  .cta-buttons {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .btn-primary,
  .btn-secondary {
    width: 100%;
    max-width: 280px;
  }

  @media (min-width: 640px) {
    .cta-buttons {
      flex-direction: row;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn-primary,
    .btn-secondary {
      width: auto;
      max-width: none;
    }
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    background-color: var(--color-scotia-red, #e63946);
    color: white;
    padding-block: 0.875rem;
    padding-inline: 1.75rem;
    border: 2px solid var(--color-scotia-red, #e63946);
    border-radius: var(--radius-lg, 0.5rem);
    font-weight: 700;
    box-shadow: 0 4px 16px rgba(230, 57, 70, 0.4);
    transition: background-color 0.25s, box-shadow 0.25s;
  }

  .btn-primary:hover {
    background-color: #c82834;
    border-color: #c82834;
    box-shadow: 0 6px 20px rgba(230, 57, 70, 0.5);
  }

  .btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    background: transparent;
    color: rgba(255, 255, 255, 0.85);
    padding-block: 0.875rem;
    padding-inline: 1.75rem;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: var(--radius-lg, 0.5rem);
    font-weight: 600;
    transition: border-color 0.25s, color 0.25s, background-color 0.25s;
  }

  .btn-secondary:hover {
    border-color: rgba(255, 255, 255, 0.7);
    color: #ffffff;
    background-color: rgba(255, 255, 255, 0.08);
  }

  @media (min-width: 768px) {
    .cta-section {
      padding: 2.5rem 2rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .btn-primary,
    .btn-secondary {
      transition: none;
    }
  }
</style>
