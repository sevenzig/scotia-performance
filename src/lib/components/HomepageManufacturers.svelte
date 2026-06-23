<script lang="ts">
  import ManufacturerCarousel from './ManufacturerCarousel.svelte';
  import SectionHeading from './SectionHeading.svelte';
</script>

<section class="homepage-manufacturers" id="manufacturers">
  <div class="container">
    <SectionHeading title="Manufacturers Serviced" />
    
    <ManufacturerCarousel
  imageWidth={200}
  imageHeight={200}
  autoAdvanceInterval={2500}
  transitionDuration={800}
  ariaLabel="Automotive brand partners we service"
/>
  </div>
</section>

<style>
  /* Homepage Manufacturers Section */
  .homepage-manufacturers {
    padding: 4rem 0;
    background-color: #f9fafb;
  }

  /* Responsive adjustments */
  @media (max-width: 768px) {
    .homepage-manufacturers {
      padding: 3rem 0;
    }
  }
</style> 