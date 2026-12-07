<script lang="ts">
  import HeroBanner from '$lib/components/HeroBanner.svelte';
  import PerformanceServiceCard from '$lib/components/PerformanceServiceCard.svelte';
  import PerformanceServicesGrid from '$lib/components/PerformanceServicesGrid.svelte';
  import CallToAction from '$lib/components/CallToAction.svelte';
  import Button from '$lib/components/Button.svelte';
  import { companyInfo, generateServiceSchema } from '$lib/data/companyInfo';
  import JsonLd from '$lib/components/JsonLd.svelte';
  import { maintenanceServices, featuredMaintenanceServices } from '$lib/data/maintenanceServices';

  // SEO: canonical, absolute OG image, and NAP/geo-consistent schema
  const canonicalUrl = `${companyInfo.website.baseUrl}/services/maintenance`;
  const ogImageUrl = `${companyInfo.website.baseUrl}/images/garage.jpg`;
  const serviceSchema = generateServiceSchema({
    name: 'Scotia Performance - Maintenance Services',
    description: 'Professional automotive maintenance services including oil changes, brake service, scheduled maintenance, and state inspections',
    path: '/services/maintenance',
    label: 'Maintenance',
    serviceType: ['Oil Change', 'Brake Service', 'State Inspection', 'Scheduled Maintenance', 'Automotive Repair']
  });
  
  // State management with Svelte 5 runes
  let openAccordionItems = $state(new Set<string>());
  
  // Derived values for better performance
  const serviceIds = $derived(maintenanceServices.map(service => service.id));
  const isValidService = $derived((hash: string) => serviceIds.includes(hash));

  // Accordion interaction handlers
  function toggleAccordion(serviceId: string) {
    if (openAccordionItems.has(serviceId)) {
      openAccordionItems.delete(serviceId);
    } else {
      openAccordionItems.add(serviceId);
    }
    // Trigger reactivity
    openAccordionItems = new Set(openAccordionItems);
  }

  function handleKeyPress(event: KeyboardEvent, serviceId: string) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleAccordion(serviceId);
    }
  }

  // Contact via phone for quote requests
  function requestQuote() {
    window.location.href = companyInfo.phone.link;
  }

  // Handle accordion expansion from URL hash
  function handleHashChange() {
    const hash = window.location.hash.slice(1); // Remove # symbol
    if (hash && isValidService(hash)) {
      // Expand the accordion item that matches the hash
      openAccordionItems.add(hash);
      openAccordionItems = new Set(openAccordionItems);
      
      // Wait for Svelte's reactivity to update the DOM
      setTimeout(() => {
        // Check if accordion is actually expanded in the DOM
        const element = document.getElementById(hash);
        const accordionContent = element?.querySelector('.accordion-content');
        
        if (element && accordionContent?.classList.contains('expanded')) {
          // Accordion is expanded, wait for animation to complete then scroll
          setTimeout(() => {
            element.scrollIntoView({ 
              behavior: 'smooth', 
              block: 'start' 
            });
          }, 350); // Wait for 300ms transition + buffer
        } else if (element) {
          // Accordion not expanded yet, try again
          setTimeout(() => handleHashChange(), 50);
        }
      }, 10); // Small delay for Svelte reactivity
    }
  }

  // Use $effect for proper lifecycle management and cleanup
  $effect(() => {
    if (typeof window === 'undefined') return;
    
    // Handle initial page load with hash
    const handleInitial = () => handleHashChange();
    setTimeout(handleInitial, 100);
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    // Cleanup on component destroy
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  });
</script>

<svelte:head>
  <title>Maintenance Services | Scotia Performance Auto</title>
  <meta name="description" content="Professional auto maintenance services including oil changes, brake service, scheduled maintenance, and state inspections from Scotia Performance Auto.">
  <meta name="keywords" content="auto maintenance, oil change, brake service, state inspection, scheduled maintenance, Scotia NY, automotive repair" />
  <link rel="canonical" href={canonicalUrl} />
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Maintenance Services | Scotia Performance Auto" />
  <meta property="og:description" content="Professional automotive maintenance services including oil changes, brake service, and scheduled maintenance in Scotia, NY." />
  <meta property="og:image" content={ogImageUrl} />
  <meta property="og:url" content={canonicalUrl} />
  
  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:title" content="Maintenance Services | Scotia Performance Auto" />
  <meta property="twitter:description" content="Professional automotive maintenance services including oil changes, brake service, and scheduled maintenance in Scotia, NY." />
  <meta property="twitter:image" content={ogImageUrl} />
  
</svelte:head>

<JsonLd data={serviceSchema} />

<!-- Hero Banner Section -->
<HeroBanner
  title="Professional Maintenance Services"
  subtitle="Keep Your Vehicle Running Smoothly"
  description="Expert automotive maintenance services to ensure your vehicle's reliability, safety, and longevity. From routine oil changes to comprehensive inspections, our experienced technicians deliver quality service you can trust."
  buttonText="Schedule Service"
  buttonHref="tel:5182801698"
  backgroundImage="/images/garage.jpg"
/>

<main class="maintenance-page">
  <!-- Stats Section -->
  <section class="stats-section" aria-labelledby="stats-heading">
    <div class="container">
      <h2 id="stats-heading" class="visually-hidden">Maintenance Statistics</h2>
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
    </div>
  </section>

  <!-- Featured Services Cards -->
  <section class="featured-services" aria-labelledby="featured-heading">
    <div class="container">
      <h2 id="featured-heading">Our Most Popular Maintenance Services</h2>
      <p class="section-subtitle">Essential maintenance services to keep your vehicle safe, reliable, and performing at its best</p>
      
      <PerformanceServicesGrid>
        {#each featuredMaintenanceServices as service, index}
          <PerformanceServiceCard
            title={service.title}
            description={service.description}
            link={service.link}
            featured={index === 0}
          />
        {/each}
      </PerformanceServicesGrid>
    </div>
  </section>

  <!-- Comprehensive Services Accordion -->
  <section class="services-accordion" aria-labelledby="accordion-heading">
    <div class="container">
      <h2 id="accordion-heading">Complete Maintenance Services Catalog</h2>
      <p class="section-subtitle">Explore our full range of automotive maintenance and repair services</p>
      
      <div class="accordion-container">
        {#each maintenanceServices as service}
          {@const Icon = service.icon}
          <div 
            class="accordion-item" 
            id={service.id}
            role="region"
            aria-labelledby="accordion-header-{service.id}"
          >
            <button
              class="accordion-header"
              id="accordion-header-{service.id}"
              aria-expanded={openAccordionItems.has(service.id)}
              aria-controls="accordion-content-{service.id}"
              onclick={() => toggleAccordion(service.id)}
              onkeypress={(event: KeyboardEvent) => handleKeyPress(event, service.id)}
            >
              <div class="accordion-icon">
                <Icon />
              </div>
              <div class="accordion-text">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {#if service.interval}
                  <span class="service-interval">Recommended: {service.interval}</span>
                {/if}
              </div>
              <div class="accordion-toggle" aria-hidden="true">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  stroke-width="2" 
                  stroke-linecap="round" 
                  stroke-linejoin="round"
                  class="chevron {openAccordionItems.has(service.id) ? 'expanded' : ''}"
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </div>
            </button>
            
            <div 
              class="accordion-content {openAccordionItems.has(service.id) ? 'expanded' : ''}"
              id="accordion-content-{service.id}"
              aria-hidden={!openAccordionItems.has(service.id)}
            >
              <div class="accordion-inner">
                <h4>Services Include:</h4>
                <ul class="services-list">
                  {#each service.services as serviceItem}
                    <li>{serviceItem}</li>
                  {/each}
                </ul>
                {#if service.estimatedTime}
                  <div class="service-details">
                    <p><strong>Estimated Time:</strong> {service.estimatedTime}</p>
                  </div>
                {/if}
                <div class="accordion-actions">
                  <Button variant="primary" onClick={() => requestQuote()}>
                    Schedule Service
                  </Button>
                </div>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Call to Action -->
  <CallToAction
    title="Ready to Schedule Your Maintenance?"
    description="Keep your vehicle running at its best with professional maintenance from Scotia Performance. Our experienced technicians are ready to help."
    phone="(518) 280-1698"
    buttonText="Schedule Service"
  />
</main>

<style lang="scss">
  @use 'sass:color';
  @use '../../../scss/core/variables' as *;
  @use '../../../scss/core/mixins' as *;

  // Stats Section
  .stats-section {
    background-color: $scotia-navy;
    padding: $spacing-6 0;
  }

  .stats-bar {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1px;
    background-color: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.75rem;
    overflow: hidden;

    @include sm {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  .stat-item {
    background-color: $scotia-navy;
    text-align: center;
    padding: $spacing-6 $spacing-4;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
  }

  .stat-value--num {
    font-family: $font-primary;
    font-size: clamp(1.75rem, 3vw, 2.5rem);
    font-weight: 800;
    color: #ffffff;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  .stat-value--phrase {
    font-family: $font-primary;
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

  // Featured Services Section
  .featured-services {
    padding: $spacing-8 0 $spacing-2 0;
    background-color: #f9fafb;

    h2 {
      @include heading-1;
      & {
        text-align: center;
        color: $scotia-blue;
        margin-bottom: $spacing-4;
      }
    }

    .section-subtitle {
      @include body-text;
      text-align: center;
      color: $scotia-gray;
      max-width: 600px;
      margin: 0 auto $spacing-12;
      font-size: $font-size-lg;
    }
  }

  // Accordion Section
  .services-accordion {
    padding: $spacing-16 0;
    background-color: $scotia-light;

    h2 {
      @include heading-1;
      & {
        text-align: center;
        color: $scotia-blue;
        margin-bottom: $spacing-4;
      }
    }

    .section-subtitle {
      @include body-text;
      text-align: center;
      color: $scotia-gray;
      max-width: 700px;
      margin: 0 auto $spacing-12;
      font-size: $font-size-lg;
    }
  }

  .accordion-container {
    max-width: 900px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: $spacing-4;
  }

  .accordion-item {
    @include card;
    background-color: $white;
    overflow: hidden;
    @include transition(box-shadow);
    // Add scroll margin to account for fixed header
    scroll-margin-top: 120px;

    &:hover {
      box-shadow: $shadow-lg;
    }
  }

  .accordion-header {
    @include button-reset;
    width: 100%;
    padding: $spacing-5;
    display: flex;
    align-items: flex-start;
    gap: $spacing-4;
    text-align: left;
    cursor: pointer;
    @include transition(background-color);

    &:hover {
      background-color: rgba($scotia-blue, 0.02);
    }

    &:focus-visible {
      outline: 2px solid $scotia-blue;
      outline-offset: -2px;
    }

    &[aria-expanded="true"] {
      border-bottom: 1px solid rgba($scotia-gray, 0.1);
    }
  }

  .accordion-icon {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    color: $scotia-blue;
    margin-top: $spacing-1;

    :global(svg) {
      width: 100%;
      height: 100%;
    }
  }

  .accordion-text {
    flex: 1;
    min-width: 0;

    h3 {
      @include heading-3;
      & {
        color: $scotia-blue;
        margin-bottom: $spacing-2;
        font-size: $font-size-lg;

        @include md {
          font-size: $font-size-xl;
        }
      }
    }

    p {
      @include body-text;
      color: $scotia-gray;
      line-height: 1.6;
      margin: 0 0 $spacing-2;
    }

    .service-interval {
      @include body-text;
      font-size: $font-size-sm;
      color: $scotia-blue;
      font-weight: $font-weight-medium;
      background-color: rgba($scotia-blue, 0.1);
      padding: 0.25rem 0.5rem;
      border-radius: 0.25rem;
      display: inline-block;
    }
  }

  .accordion-toggle {
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    color: $scotia-gray;
    margin-top: $spacing-1;

    .chevron {
      width: 100%;
      height: 100%;
      @include transition(transform);

      &.expanded {
        transform: rotate(180deg);
      }
    }
  }

  .accordion-content {
    max-height: 0;
    overflow: hidden;
    @include transition(max-height);

    &.expanded {
      max-height: 1000px;
    }
  }

  .accordion-inner {
    padding: 0 $spacing-5 $spacing-5;
    border-top: 1px solid rgba($scotia-gray, 0.1);
    padding-top: $spacing-5;

    h4 {
      @include heading-3;
      & {
        color: $scotia-blue;
        margin-bottom: $spacing-4;
        font-size: $font-size-base;
      }
    }
  }

  .services-list {
    list-style: none;
    margin: 0 0 $spacing-6;
    padding: 0;

    li {
      @include body-text;
      color: $scotia-gray;
      padding: $spacing-2 0;
      padding-left: $spacing-6;
      position: relative;
      line-height: 1.5;

      &::before {
        content: "✓";
        position: absolute;
        left: 0;
        color: $scotia-blue;
        font-weight: $font-weight-bold;
      }
    }
  }

  .service-details {
    margin-bottom: $spacing-4;
    padding: $spacing-3;
    background-color: rgba($scotia-blue, 0.05);
    border-radius: 0.5rem;

    p {
      @include body-text;
      margin: 0;
      color: $scotia-gray;
      font-size: $font-size-sm;
    }
  }

  .accordion-actions {
    display: flex;
    justify-content: flex-start;
    margin-top: $spacing-6;
  }

  // Responsive adjustments
  @include sm {
    .accordion-header {
      padding: $spacing-6;
      gap: $spacing-5;
    }

    .accordion-inner {
      padding: 0 $spacing-6 $spacing-6;
      padding-top: $spacing-6;
    }
  }

  // Accessibility improvements
  @media (prefers-reduced-motion: reduce) {
    .accordion-content {
      transition: none;
    }

    .chevron {
      transition: none;
    }
  }

  // Focus management for keyboard navigation
  .accordion-header:focus {
    position: relative;
    z-index: 2;
  }

  // Screen reader only content
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }

</style>
