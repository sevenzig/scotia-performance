<script lang="ts">
  import ServiceCard from '$lib/components/ServiceCard.svelte';
  import HeroBanner from '$lib/components/HeroBanner.svelte';
  import { companyInfo, seoData, generateServicesHubSchema } from '$lib/data/companyInfo';
  import JsonLd from '$lib/components/JsonLd.svelte';
  import { Gauge, Wrench, Settings2, CircleDot, Snowflake } from '@lucide/svelte';

  // SEO data for the services index page
  const pageSEO = seoData.services;
  const ogImageUrl = `${companyInfo.website.baseUrl}${pageSEO.ogImage}`;

  const services = [
    {
      id: 'repair',
      title: 'Auto Repair',
      description: 'Brakes, engine, transmission, and electrical diagnosis for any make and model.',
      icon: Wrench,
      url: '/services/repair'
    },
    {
      id: 'maintenance',
      title: 'Maintenance',
      description: 'Oil changes, NYS inspections, and the scheduled service that keeps a car reliable.',
      icon: Settings2,
      url: '/services/maintenance'
    },
    {
      id: 'ac',
      title: 'Car AC Repair',
      description: 'Automotive air conditioning diagnosis, compressor and condenser repair, and refrigerant leaks.',
      icon: Snowflake,
      url: '/services/ac-replacement'
    },
    {
      id: 'tires-wheels',
      title: 'Tires & Wheels',
      description: 'Tire service, balancing, and alignment. This is not a retail tire-chain counter.',
      icon: CircleDot,
      url: '/services/tires-wheels'
    },
    {
      id: 'performance',
      title: 'Performance & Tuning',
      description: 'ECU tuning, suspension, and the performance work this shop actually does.',
      icon: Gauge,
      url: '/services/performance'
    }
  ];
</script>

<svelte:head>
  <title>{pageSEO.title}</title>
  <meta name="description" content={pageSEO.description} />
  <meta name="keywords" content={pageSEO.keywords} />
  <link rel="canonical" href={pageSEO.canonicalUrl} />

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content={pageSEO.title} />
  <meta property="og:description" content={pageSEO.description} />
  <meta property="og:url" content={pageSEO.canonicalUrl} />
  <meta property="og:image" content={ogImageUrl} />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={pageSEO.title} />
  <meta name="twitter:description" content={pageSEO.description} />
  <meta name="twitter:image" content={ogImageUrl} />
</svelte:head>

<JsonLd data={generateServicesHubSchema()} />

<!-- Hero Banner Section -->
<HeroBanner 
  title="Our Services"
  subtitle="Comprehensive automotive services for performance, repair, and maintenance"
  description={`${companyInfo.name} at ${companyInfo.address.full}. ${companyInfo.hours.summary} Call ${companyInfo.phone.formatted}.`}
  buttonText="Schedule Service"
  buttonHref="tel:5182801698"
/>

<section class="services-section">
  <div class="container">
    <div class="service-intro">
      <h2>What this shop works on</h2>
      <p>
        {companyInfo.name} is at {companyInfo.address.full}. {companyInfo.hours.summary}
        Call {companyInfo.phone.formatted}. Repair, brakes, oil changes, and inspections are the everyday work.
        Car AC, tires, and performance tuning each have their own page below.
      </p>
    </div>

    <!-- Services Grid -->
    <div class="services-grid">
      {#each services as service, index (service.id)}
        <div class="service-card {index === 0 ? 'featured' : ''}">
          {#if index === 0}
            <span class="featured-badge">Most Popular</span>
          {/if}
          <ServiceCard 
            title={service.title}
            description={service.description}
            icon={service.icon}
            link={service.url}
          />
        </div>
      {/each}
    </div>

    <!-- Call to Action Section -->
    <div class="cta-section">
      <h3>Ready to Schedule Service?</h3>
      <p>Contact Scotia Performance today for professional automotive services you can trust.</p>
      <div class="cta-buttons">
        <a href="tel:5182801698" class="btn-primary">Call (518) 280-1698</a>
        <a href="https://www.google.com/maps/search/?api=1&query=24+Sacandaga+Rd,+Scotia,+NY+12302" class="btn-secondary">Visit Our Shop</a>
      </div>
    </div>
  </div>
</section>

<style>
  /* Layout uses the shared global `.container` (1200, centered) from
     scss/components/_structure.scss — no local override needed. */

  /* Services Section */
  .services-section {
    padding: 4rem 0;
    background-color: #f9fafb;
  }

  /* Services Grid */
  .services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
    align-items: start;
  }

  .service-card {
    position: relative;
    
    /* CSS Custom Properties for hover effects */
    --accent-color: var(--scotia-blue, var(--color-scotia-navy));
    --glow-color: rgba(30, 58, 138, 0.4);
    --shadow-color: rgba(30, 58, 138, 0.25);
  }

  .service-card.featured {
    border-color: var(--accent-color);
    background: linear-gradient(135deg, rgba(30, 58, 138, 0.05), rgba(30, 58, 138, 0.1));
  }

  .featured-badge {
    position: absolute;
    top: -0.75rem;
    left: 1.5rem;
    background-color: var(--accent-color);
    color: white;
    padding: 0.375rem 1rem;
    border-radius: 1rem;
    font-size: 1rem;
    font-weight: 600;
    z-index: 3;
  }

  /* Service Introduction */
  .service-intro {
    max-width: 800px;
    margin: 0 auto 3rem;
    text-align: center;
    
    h2 {
      font-size: 1.75rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--color-scotia-navy);
    }
    
    p {
      color: #6b7280;
      line-height: 1.6;
      margin-bottom: 1rem;
      font-size: 1.125rem;
    }
  }

  /* Call to Action Section */
  .cta-section {
    text-align: center;
    padding: 2rem;
    background-color: white;
    border-radius: 1rem;
    border: 1px solid #e5e7eb;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    margin-bottom: 3rem;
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
    text-decoration: none;
    display: inline-block;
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
    text-decoration: none;
    display: inline-block;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .btn-secondary:hover {
    background-color: var(--color-scotia-navy);
    color: white;
  }

  /* Respect reduced motion preferences */
  @media (prefers-reduced-motion: reduce) {
    .btn-primary:hover {
      transform: none;
    }
  }

  /* Responsive adjustments */
  @media (min-width: 768px) {
    .services-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 2.5rem;
    }
  }

  @media (min-width: 1024px) {
    .services-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 3rem;
    }
  }

  @media (min-width: 1200px) {
    .services-grid {
      grid-template-columns: repeat(4, 1fr);
      gap: 2rem;
    }
  }

  @media (max-width: 768px) {
    .services-section {
      padding: 3rem 0;
    }

    .services-grid {
      grid-template-columns: 1fr;
      gap: 1.5rem;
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
</style> 