<script lang="ts">
  import { onMount } from 'svelte';
  import ResponsiveImage from '$lib/components/ResponsiveImage.svelte';
  import { getImageAttributes } from '$lib/utils/clientImageUtils';
  import Hero from '$lib/components/Hero.svelte';
  import ServicesOffered from '$lib/components/ServicesOffered.svelte';
  import DiagnosticHelp from '$lib/components/DiagnosticHelp.svelte';
  import PerformanceServices from '$lib/components/PerformanceServices.svelte';
  import HomepageManufacturers from '$lib/components/HomepageManufacturers.svelte';
  import Reviews from '$lib/components/Reviews.svelte';
  import RotatingTagline from '$lib/components/RotatingTagline.svelte';
  import AcServices from '$lib/components/AcServices.svelte';
  import { companyInfo, seoData, generateAllStructuredData } from '$lib/data/companyInfo';

  // SEO data + structured data for the homepage
  const pageSEO = seoData.homepage;
  const ogImageUrl = `${companyInfo.website.baseUrl}${pageSEO.ogImage}`;
  const structuredData = generateAllStructuredData(pageSEO);
  
  // Elements visibility for lazy loading
  let initialRenderComplete = $state(false);
  
  // Get hero background image attributes for optimized loading
  const heroImageAttrs = { 
    sources: [], 
    src: '/images/hero-bg.jpg', 
    sizes: '',
    thumb: '/images/optimized/hero-bg-thumb.webp'
  };
  
  // Initialize after component mounts
  onMount(() => {
    // Mark the initial render as complete after a single frame
    // This prevents rapid state changes that cause DOM conflicts
    requestAnimationFrame(() => {
      initialRenderComplete = true;
    });
  });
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

  <link rel="preload" fetchpriority="high" href="/images/garage.jpg" as="image" type="image/jpeg">

  <!-- Structured Data (Organization, WebPage, FAQ) -->
  {#each structuredData as schema, i (i)}
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
  {/each}
</svelte:head>

<!-- Hero Section - Critical above-the-fold content -->
<Hero />

<!-- Below-the-fold content with performance optimizations -->
<div class="below-fold">
	<!-- Rotating Tagline Section -->
	<div class="lazy-section">
		<RotatingTagline />
	</div>

	<!-- AC Repair Section - high-demand local service -->
	<div class="lazy-section">
		<AcServices />
	</div>

	<!-- Performance Services Section -->
	<div class="lazy-section heavy-component">
		<PerformanceServices />
	</div>

	<!-- Services Section -->
	<div class="lazy-section">
		<ServicesOffered />
	</div>

	<!-- Manufacturers Section -->
	<div class="lazy-section heavy-component">
		<HomepageManufacturers />
	</div>

	<!-- Diagnostic Help Section -->
	<div class="lazy-section">
		<DiagnosticHelp />
	</div>

	<!-- Reviews Section -->
	<div class="lazy-section">
		<Reviews />
	</div>
</div>

<style>
  /* Page-level styles can be added here if needed */
</style>
