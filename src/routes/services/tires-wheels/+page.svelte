<script lang="ts">
  import HeroBanner from '$lib/components/HeroBanner.svelte';
  import ServiceCard from '$lib/components/ServiceCard.svelte';
  import CallToAction from '$lib/components/CallToAction.svelte';
  import Button from '$lib/components/Button.svelte';
  import { companyInfo, generateServiceSchema } from '$lib/data/companyInfo';
  import JsonLd from '$lib/components/JsonLd.svelte';
  import { tiresWheelsServices, featuredTireWheelServices } from '$lib/data/tiresWheelsServices';

  // SEO: canonical, absolute OG image, and NAP/geo-consistent schema
  const canonicalUrl = `${companyInfo.website.baseUrl}/services/tires-wheels`;
  const ogImageUrl = `${companyInfo.website.baseUrl}/images/garage.jpg`;
  const serviceSchema = generateServiceSchema({
    name: 'Scotia Performance - Tire & Wheel Services',
    description: 'Professional tire and wheel services including performance tires, custom wheels, precision alignment, and track preparation',
    path: '/services/tires-wheels',
    label: 'Tires & Wheels',
    serviceType: ['Performance Tires', 'Custom Wheels', 'Wheel Alignment', 'Tire Installation', 'Track Preparation']
  });
  
  // State management with Svelte 5 runes
  let openAccordionItems = $state(new Set<string>());
  
  // Derived values for better performance
  const serviceIds = $derived(tiresWheelsServices.map(service => service.id));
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
  <title>Tire & Wheel Services | Scotia Performance Auto</title>
  <meta name="description" content="Professional tire and wheel services including performance tires, custom wheels, precision alignment, and track preparation from Scotia Performance Auto.">
  <meta name="keywords" content="performance tires, custom wheels, wheel alignment, tire installation, track tires, Scotia NY, automotive performance" />
  <link rel="canonical" href={canonicalUrl} />
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Tire & Wheel Services | Scotia Performance Auto" />
  <meta property="og:description" content="Professional tire and wheel services including performance tires, custom wheels, and precision alignment in Scotia, NY." />
  <meta property="og:image" content={ogImageUrl} />
  <meta property="og:url" content={canonicalUrl} />
  
  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:title" content="Tire & Wheel Services | Scotia Performance Auto" />
  <meta property="twitter:description" content="Professional tire and wheel services including performance tires, custom wheels, and precision alignment in Scotia, NY." />
  <meta property="twitter:image" content={ogImageUrl} />
  
</svelte:head>

<JsonLd data={serviceSchema} />

<!-- Hero Banner Section -->
<HeroBanner
  title="Tire & Wheel Services"
  subtitle="Performance Tires & Custom Wheels"
  description="Complete tire and wheel services from performance compounds to lightweight racing wheels. Our expertise covers everything from street performance to track-day preparation with professional installation and precision alignment."
  buttonText="Get Quote"
  buttonHref="tel:5182801698"
  backgroundImage="/images/garage.jpg"
/>

<main class="tires-wheels-page">
  <!-- Stats Section -->
  <section class="stats-section" aria-labelledby="stats-heading">
    <div class="container">
      <h2 id="stats-heading" class="visually-hidden">Tire & Wheel Statistics</h2>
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
      <h2 id="featured-heading">Our Premium Tire & Wheel Services</h2>
      <p class="section-subtitle">Expert tire and wheel services to enhance your vehicle's performance, handling, and appearance</p>
      
      <div class="services-grid">
        {#each featuredTireWheelServices as service}
          <ServiceCard 
            title={service.title}
            description={service.description}
            icon={service.icon}
            link={service.link}
          />
        {/each}
      </div>
    </div>
  </section>

  <!-- Comprehensive Services Accordion -->
  <section class="services-accordion" aria-labelledby="accordion-heading">
    <div class="container">
      <h2 id="accordion-heading">Complete Tire & Wheel Services Catalog</h2>
      <p class="section-subtitle">Explore our full range of tire and wheel services for street, track, and show applications</p>
      
      <div class="accordion-container">
        {#each tiresWheelsServices as service}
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
                <div class="service-badges">
                  {#if service.serviceTime}
                    <span class="time-badge">
                      Service Time: {service.serviceTime}
                    </span>
                  {/if}
                  {#if service.recommendedFor && service.recommendedFor.length > 0}
                    <span class="application-badge">
                      Best For: {service.recommendedFor[0]}
                    </span>
                  {/if}
                </div>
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
                
                {#if service.performanceFeatures && service.performanceFeatures.length > 0}
                  <div class="performance-features">
                    <h4>Performance Features:</h4>
                    <ul class="features-list">
                      {#each service.performanceFeatures as feature}
                        <li>{feature}</li>
                      {/each}
                    </ul>
                  </div>
                {/if}
                
                {#if service.benefits && service.benefits.length > 0}
                  <div class="benefits-section">
                    <h4>Key Benefits:</h4>
                    <ul class="benefits-list">
                      {#each service.benefits as benefit}
                        <li>{benefit}</li>
                      {/each}
                    </ul>
                  </div>
                {/if}
                
                {#if service.recommendedFor && service.recommendedFor.length > 0}
                  <div class="recommended-for">
                    <h4>Recommended For:</h4>
                    <div class="recommendation-tags">
                      {#each service.recommendedFor as recommendation}
                        <span class="recommendation-tag">{recommendation}</span>
                      {/each}
                    </div>
                  </div>
                {/if}
                
                <div class="accordion-actions">
                  <Button variant="primary" onClick={() => requestQuote()}>
                    Get Quote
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
    title="Ready to Upgrade Your Wheels & Tires?"
    description="Contact Scotia Performance for professional tire and wheel services — from daily drivers to track builds."
    phone="(518) 280-1698"
    buttonText="Get Quote"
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
    background-color: $white;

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

  .services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: $spacing-4;
    align-items: start;
    margin-bottom: $spacing-8;
  }

  // Override ServiceCard styling to match performance page
  :global(.services-grid .service-card) {
    background-color: $white;
    padding: $spacing-4;
    border-radius: 0.75rem;
    border: 1px solid rgba($scotia-gray, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    position: relative;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    
    /* CSS Custom Properties for hover effects */
    --accent-color: #{$scotia-blue};
    --glow-color: rgba(26, 93, 173, 0.4);
    --shadow-color: rgba(26, 93, 173, 0.25);
    --shimmer-color: rgba(255, 255, 255, 0.6);

    // Shimmer effect
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(
        110deg,
        transparent 20%,
        var(--shimmer-color) 40%,
        var(--shimmer-color) 60%,
        transparent 80%
      );
      transform: translateX(-100%);
      transition: transform 0.6s ease;
      z-index: 1;
      pointer-events: none;
      border-radius: 0.75rem;
      opacity: 0;
    }

    &:hover {
      transform: translateY(-8px);
      border-color: var(--accent-color);
      box-shadow: 
        0 20px 40px var(--shadow-color),
        0 10px 20px rgba(0, 0, 0, 0.1),
        0 0 0 1px var(--accent-color),
        0 0 20px var(--glow-color);

      &::before {
        transform: translateX(100%);
        opacity: 1;
      }
    }

    &:not(:hover)::before {
      transform: translateX(-100%);
      opacity: 0;
      transition: transform 0s, opacity 0.2s ease;
    }

    // Ensure content stays above shimmer effect
    > * {
      position: relative;
      z-index: 2;
    }
  }

  :global(.services-grid .service-card__icon) {
    margin-bottom: $spacing-2;
    color: $scotia-blue;
    flex-shrink: 0;

    svg {
      width: 32px;
      height: 32px;
    }
  }

  :global(.services-grid .service-card__title) {
    font-family: $font-primary;
    font-weight: $font-weight-semibold;
    font-size: $font-size-base;
    color: $scotia-blue;
    margin-bottom: $spacing-2;
    line-height: 1.2;
    flex-shrink: 0;
  }

  :global(.services-grid .service-card__description) {
    color: $scotia-gray;
    font-size: $font-size-xs;
    margin-bottom: $spacing-2;
    line-height: 1.4;
    flex-grow: 1;
  }

  :global(.services-grid .service-card__link) {
    display: inline-flex; // Show the link
    align-items: center;
    color: $scotia-blue;
    text-decoration: none;
    font-weight: $font-weight-medium;
    font-size: $font-size-xs;
    margin-top: auto;
    flex-shrink: 0;
    @include transition(color);

    &:hover {
      color: color.adjust($scotia-blue, $lightness: -10%);
      text-decoration: underline;
    }

    &::after {
      content: '';
      width: 4px;
      height: 4px;
      border-top: 1px solid currentColor;
      border-right: 1px solid currentColor;
      transform: rotate(45deg);
      margin-left: 0.25rem;
      transition: transform 0.3s ease;
    }

    &:hover::after {
      transform: translateX(2px) rotate(45deg);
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
      margin: 0 0 $spacing-3;
    }

    .service-badges {
      display: flex;
      flex-wrap: wrap;
      gap: $spacing-2;
      margin-top: $spacing-2;
    }

    .time-badge, .application-badge {
      @include body-text;
      font-size: $font-size-xs;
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
      max-height: 2000px;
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

  .services-list, .features-list, .benefits-list {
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

  .performance-features {
    margin-bottom: $spacing-6;
    padding: $spacing-4;
    background-color: rgba($scotia-blue, 0.05);
    border-radius: 0.5rem;
    border-left: 4px solid $scotia-blue;

    h4 {
      margin-bottom: $spacing-3;
      color: $scotia-blue;
    }

    .features-list li::before {
      content: "⚡";
      font-size: $font-size-sm;
    }
  }

  .benefits-section {
    margin-bottom: $spacing-6;
    padding: $spacing-4;
    background-color: rgba(#22c55e, 0.05);
    border-radius: 0.5rem;
    border-left: 4px solid #22c55e;

    h4 {
      margin-bottom: $spacing-3;
      color: #22c55e;
    }

    .benefits-list li::before {
      content: "✨";
      color: #22c55e;
      font-size: $font-size-sm;
    }
  }

  .recommended-for {
    margin-bottom: $spacing-6;

    h4 {
      margin-bottom: $spacing-3;
      color: $scotia-blue;
    }

    .recommendation-tags {
      display: flex;
      flex-wrap: wrap;
      gap: $spacing-2;
    }

    .recommendation-tag {
      @include body-text;
      font-size: $font-size-xs;
      font-weight: $font-weight-medium;
      background-color: rgba($scotia-blue, 0.1);
      color: $scotia-blue;
      padding: 0.375rem 0.75rem;
      border-radius: 1rem;
      border: 1px solid rgba($scotia-blue, 0.2);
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

    .services-grid {
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    }
  }

  @include md {
    .services-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: $spacing-3;
    }
  }

  @include lg {
    .services-grid {
      grid-template-columns: repeat(4, 1fr);
      gap: $spacing-3;
    }

    :global(.services-grid .service-card) {
      padding: $spacing-3;
    }

    :global(.services-grid .service-card__icon svg) {
      width: 28px;
      height: 28px;
    }

    :global(.services-grid .service-card__title) {
      font-size: $font-size-sm;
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

    // Disable animations on service cards for reduced motion
    :global(.services-grid .service-card) {
      transition: none;

      &:hover {
        transform: none;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }

      // Disable shimmer effect for reduced motion
      &::before {
        display: none;
      }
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
