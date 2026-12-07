<script lang="ts">
  import SectionHeading from './SectionHeading.svelte';

  const categories = [
    {
      label: "Engine & Electrical",
      services: [
        {
          title: "Engine Diagnostics & Repair",
          description: "Computer diagnostics, troubleshooting, and repair for all engine issues. Check engine light specialists."
        },
        {
          title: "Transmission Service",
          description: "Automatic and manual transmission repair, fluid services, and diagnostics for all makes and models."
        },
        {
          title: "Electrical Diagnostics",
          description: "Battery, alternator, starter, and wiring diagnosis and repair for complete electrical system issues."
        }
      ]
    },
    {
      label: "Safety & Ride",
      services: [
        {
          title: "Brake Service",
          description: "Complete brake system diagnosis and replacement — pads, rotors, calipers, and brake lines."
        },
        {
          title: "Suspension Work",
          description: "Shocks, struts, alignment services, and complete suspension system repairs for a smoother ride."
        },
        {
          title: "AC Service",
          description: "AC system diagnosis, recharge, and repair. Keep your vehicle comfortable year-round."
        }
      ]
    },
    {
      label: "Routine Maintenance",
      services: [
        {
          title: "Oil Changes",
          description: "Conventional, synthetic blend, or full synthetic. Includes a complimentary multi-point inspection."
        },
        {
          title: "Tire Service",
          description: "Rotation, balancing, repairs, and replacement. All major tire brands available."
        },
        {
          title: "State Inspections",
          description: "NYS certified inspection station. Quick and thorough vehicle safety inspections."
        }
      ]
    }
  ];
</script>

<section class="services" id="services">
  <div class="container">
    <SectionHeading
      title="Maintenance & Repair Services"
      subtitle="Professional service for every part of your vehicle — from routine maintenance to complex repairs."
    />
    <div class="category-grid">
      {#each categories as category}
        <div class="category">
          <div class="category-header">
            <span class="category-label">{category.label}</span>
          </div>
          <ul class="service-list">
            {#each category.services as service}
              <li class="service-item">
                <strong class="service-name">{service.title}</strong>
                <span class="service-desc">{service.description}</span>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .services {
    padding-block: 4.5rem;
    background-color: #edf2fb;
  }

  @media (min-width: 768px) {
    .services {
      padding-block: 5rem;
    }
  }

  /* ── Category grid ──────────────────────────────────── */
  .category-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }

  @media (min-width: 640px) {
    .category-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 2rem;
    }
  }

  /* ── Category header ────────────────────────────────── */
  .category-header {
    padding-block-end: 0.75rem;
    margin-block-end: 1.25rem;
    border-block-end: 2px solid var(--color-scotia-blue);
  }

  .category-label {
    font-family: var(--font-primary);
    font-size: 0.6875rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--color-scotia-blue);
  }

  /* ── Service list ───────────────────────────────────── */
  .service-list {
    display: flex;
    flex-direction: column;
  }

  .service-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding-block: 1rem;
    border-block-end: 1px solid #d1dbe8;
  }

  .service-item:first-child {
    padding-block-start: 0;
  }

  .service-item:last-child {
    border-block-end: none;
    padding-block-end: 0;
  }

  .service-name {
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--color-scotia-navy);
    line-height: 1.3;
  }

  .service-desc {
    font-size: 0.8125rem;
    color: var(--color-scotia-slate, #334155);
    line-height: 1.55;
  }
</style>
