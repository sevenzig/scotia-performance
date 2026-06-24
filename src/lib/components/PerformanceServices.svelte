<script lang="ts">
  import SectionHeading from './SectionHeading.svelte';
  import PerformanceServiceCard from './PerformanceServiceCard.svelte';
  import PerformanceServicesGrid from './PerformanceServicesGrid.svelte';

  // Performance services data - based on search query analysis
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
        <span class="stat-value">15+</span>
        <span class="stat-label">Years Experience</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">1,500+</span>
        <span class="stat-label">Vehicles Serviced</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">25+</span>
        <span class="stat-label">Race Builds</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">4.7★</span>
        <span class="stat-label">Customer Rating</span>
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
        <button class="btn-primary">Schedule Consultation</button>
        <button class="btn-secondary">View Our Work</button>
      </div>
    </div>
  </div>
</section>

<style>
  /* Performance Services Section */
  .performance-services {
    padding: 4rem 0;
    background-color: #f9fafb;
  }

  /* Stats Bar */
  .stats-bar {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1.5rem;
    margin-bottom: 3rem;
  }

  .stat-item {
    text-align: center;
    padding: 1.5rem;
    background-color: white;
    border-radius: 0.5rem;
    border: 1px solid #e5e7eb;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .stat-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
  }

  .stat-value {
    display: block;
    font-size: 2rem;
    font-weight: 700;
    color: var(--color-scotia-navy);
    margin-bottom: 0.5rem;
  }

  .stat-label {
    font-size: 0.875rem;
    color: #6b7280;
  }

  /* Call to Action Section */
  .cta-section {
    text-align: center;
    padding: 2rem;
    background-color: white;
    border-radius: 1rem;
    border: 1px solid #e5e7eb;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .cta-section h3 {
    font-size: 1.75rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
    color: var(--color-scotia-navy);
  }

  .cta-section p {
    color: #6b7280;
    margin-bottom: 1.5rem;
    font-size: 1.125rem;
  }

  .cta-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }

  .btn-primary {
    background-color: var(--color-scotia-navy);
    color: white;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
  }

  .btn-primary:hover {
    background-color: #1e40af;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(30, 58, 138, 0.3);
  }

  .btn-secondary {
    background: transparent;
    color: var(--color-scotia-navy);
    padding: 0.75rem 1.5rem;
    border: 2px solid var(--color-scotia-navy);
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .btn-secondary:hover {
    background-color: var(--color-scotia-navy);
    color: white;
  }

  /* Respect reduced motion preferences */
  @media (prefers-reduced-motion: reduce) {
    .stat-item {
      transition: none;
    }

    .stat-item:hover {
      transform: none;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .btn-primary:hover {
      transform: none;
    }
  }

  /* Responsive adjustments */
  @media (max-width: 768px) {
    .performance-services {
      padding: 3rem 0;
    }

    .stats-bar {
      grid-template-columns: repeat(2, 1fr);
    }

    .stat-value {
      font-size: 1.5rem;
    }

    .cta-buttons {
      flex-direction: column;
      align-items: center;
    }

    .btn-primary,
    .btn-secondary {
      width: 100%;
      max-width: 280px;
    }
  }

  @media (max-width: 480px) {
    .stats-bar {
      grid-template-columns: 1fr;
    }
  }
</style> 