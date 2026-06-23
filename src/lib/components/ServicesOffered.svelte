<script lang="ts">
  import SectionHeading from './SectionHeading.svelte';
  import Card from './Card.svelte';

  // Services data - could be made props or moved to a store if needed in the future
  const services = [
    {
      title: "AC Service",
      description: "AC system diagnosis, recharge, and repair. Keep your vehicle cool and comfortable."
    },
    {
      title: "Brake Service",
      description: "Complete brake system diagnostics, repair and replacement. Includes pads, rotors, calipers, and brake lines."
    },
    {
      title: "Engine Diagnostics & Repair",
      description: "Computer diagnostics, troubleshooting, and repair for all engine issues. Check engine light specialists."
    },
    {
      title: "Transmission Service",
      description: "Automatic and manual transmission repair, fluid services, and diagnostics for all makes and models."
    },
    {
      title: "Oil Changes",
      description: "Regular maintenance with conventional, synthetic blend, or full synthetic oil. Includes multi-point inspection."
    },
    {
      title: "Suspension Work",
      description: "Shocks, struts, alignment services, and complete suspension system repairs for a smoother ride."
    },
    {
      title: "Tire Service",
      description: "Tire rotation, balancing, repairs, and replacement. All major tire brands available."
    },
    {
      title: "State Inspections",
      description: "NYS certified inspection station. Quick and thorough vehicle safety inspections."
    },
    {
      title: "Electrical Diagnostics",
      description: "Complete electrical system diagnosis and repair. Battery, alternator, starter, and wiring issues resolved."
    }
  ];

</script>

<section class="services" id="services">
  <div class="container">
    <SectionHeading
      title="Maintenance & Repair Services"
      subtitle="Professional automotive repair and maintenance services to keep your vehicle running safely and reliably."
    />
    
    <div class="services-grid">
      {#each services as service, index}
        <Card featured={index === 0} class="p-8 rounded-[0.75rem]">
          <h3 class="card-title">{service.title}</h3>
          <p class="card-text">{service.description}</p>
          {#if index === 0}
            <span class="featured-badge">High Demand</span>
          {/if}
        </Card>
      {/each}
    </div>
  </div>
</section>

<style>
  /* Services Section */
  .services {
    padding: 4rem 0;
    background-color: white;
    overflow: visible;
  }
  
  .services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
  }
  
  .featured-badge {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background-color: var(--color-scotia-navy);
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 1rem;
    font-size: 0.75rem;
    font-weight: 600;
    z-index: 10;
  }
  
  .card-title {
    color: var(--color-scotia-navy);
    margin-bottom: 1rem;
    font-weight: 600;
    font-size: 1.25rem;
  }

  .card-text {
    color: #374151;
    line-height: 1.6;
  }
  
  /* Responsive adjustments */
  @media (max-width: 768px) {
    .services {
      padding: 3rem 0;
    }

    .services-grid {
      grid-template-columns: 1fr;
      padding-top: 1rem;
    }
  }
</style> 