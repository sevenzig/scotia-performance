<script lang="ts">
  import SectionHeading from './SectionHeading.svelte';
  import Card from './Card.svelte';

  // Reviews data - similar to services array pattern
  const reviews = [
    {
      stars: "★★★★★",
      text: "Professional respectable operation run at peak productivity. Amazingly service. Honest. A garage with morals to not rip you off.",
      reviewer: "Oak Owl"
    },
    {
      stars: "★★★★★",
      text: "Great place, they're fast, reliable, honest, and professional. They never try to sell you on things you don't need and they always do quality work.",
      reviewer: "Joe H."
    },
    {
      stars: "★★★★★",
      text: "After having recently moved to the area and needing to find a shop for my cars, I am so happy to have found Scotia Performance.",
      reviewer: "Mark R."
    }
  ];
</script>

<section class="reviews" id="reviews">
  <div class="container">
    <SectionHeading title="What Our Customers Say" />
    <div class="reviews-grid">
      {#each reviews as review}
        <Card>
          <div class="stars">{review.stars}</div>
          <p>"{review.text}"</p>
          <div class="reviewer">- {review.reviewer}</div>
        </Card>
      {/each}
    </div>
  </div>
</section>

<style>
  /* Reviews Section */
  .reviews {
    padding: 3rem 0;
  }
  
  .reviews-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
  }
  
  .stars {
    color: #f59e0b;
    font-size: 1.25rem;
    margin-bottom: 0.75rem;
  }
  
  .reviewer {
    margin-top: 1rem;
    font-style: italic;
    text-align: right;
  }
  
  /* Responsive adjustments */
  @media (max-width: 768px) {
    .reviews-grid {
      grid-template-columns: 1fr;
    }
    
    .reviews {
      padding: 2rem 0;
    }
  }
</style> 