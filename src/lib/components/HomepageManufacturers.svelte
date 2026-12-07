<script lang="ts">
  import ManufacturerCarousel from './ManufacturerCarousel.svelte';
  import SectionHeading from './SectionHeading.svelte';
</script>

<section class="homepage-manufacturers" id="manufacturers">
  <div class="container">
    <SectionHeading
      title="Any Make. Any Model."
      subtitle="We've tuned, repaired, and serviced every manufacturer in this carousel — no brand restrictions, no dealership required."
    />
    <ManufacturerCarousel
      imageWidth={180}
      imageHeight={110}
      autoAdvanceInterval={2500}
      transitionDuration={800}
      ariaLabel="Automotive brands we service"
    />
  </div>
</section>

<style>
  .homepage-manufacturers {
    padding-block: 4.5rem;
    background-color: #ffffff;
  }

  @media (min-width: 768px) {
    .homepage-manufacturers {
      padding-block: 5rem;
    }
  }
</style>
