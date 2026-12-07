<script lang="ts">
  import SectionHeading from './SectionHeading.svelte';
  import { companyInfo } from '$lib/data/companyInfo';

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

  const [heroReview, ...supportingReviews] = reviews;
</script>

<section class="reviews" id="reviews">
  <div class="container">
    <SectionHeading title="What Our Customers Say" />

    <blockquote class="hero-review">
      <div class="stars" aria-label="5 out of 5 stars">{heroReview.stars}</div>
      <p class="hero-quote-text">"{heroReview.text}"</p>
      <footer class="hero-reviewer">— {heroReview.reviewer}</footer>
    </blockquote>

    <div class="supporting-grid">
      {#each supportingReviews as review}
        <div class="supporting-review">
          <div class="stars" aria-label="5 out of 5 stars">{review.stars}</div>
          <p class="review-text">"{review.text}"</p>
          <div class="reviewer">— {review.reviewer}</div>
        </div>
      {/each}
    </div>

    <p class="google-link">
      Rated {companyInfo.reviews.ratingValue}★ from {companyInfo.reviews.reviewCount} Google reviews.
      <a href={companyInfo.reviews.url} target="_blank" rel="noopener noreferrer">Read all reviews on Google</a>
    </p>
  </div>
</section>

<style>
  .reviews {
    background-color: var(--color-scotia-light, #f5f7fa);
    padding-block: 3rem;
  }

  @media (min-width: 768px) {
    .reviews {
      padding-block: 5rem;
    }
  }

  /* ── Hero review ────────────────────────────────────── */
  .hero-review {
    margin: 0 0 2rem;
    padding: 2.25rem 2rem;
    background-color: #ffffff;
    border-radius: 0.75rem;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.07), 0 1px 4px rgba(0, 0, 0, 0.05);
    position: relative;
  }

  .hero-review::before {
    content: "\201C";
    display: block;
    font-size: 5rem;
    line-height: 0.9;
    color: var(--color-scotia-blue);
    font-family: var(--font-primary);
    margin-block-end: 0.5rem;
    opacity: 0.6;
  }

  .hero-quote-text {
    font-size: clamp(1.125rem, 2vw, 1.375rem);
    line-height: 1.6;
    color: var(--color-scotia-slate);
    margin: 0 0 1.25rem;
    font-style: italic;
  }

  .hero-reviewer {
    font-weight: 600;
    font-size: 0.9375rem;
    color: var(--color-scotia-navy);
    text-align: end;
  }

  /* ── Supporting reviews ─────────────────────────────── */
  .supporting-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }

  @media (min-width: 560px) {
    .supporting-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .supporting-review {
    padding: 1.5rem;
    background-color: #ffffff;
    border-radius: 0.75rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    display: flex;
    flex-direction: column;
  }

  .supporting-review .review-text::before {
    content: "\201C";
    display: block;
    font-size: 2.5rem;
    line-height: 1;
    color: var(--color-scotia-blue);
    font-family: var(--font-primary);
    margin-block-end: 0.25rem;
    opacity: 0.5;
  }

  .stars {
    color: #f59e0b;
    font-size: 1rem;
    line-height: 1;
    margin-block-end: 0.75rem;
  }

  .hero-review .stars {
    font-size: 1.125rem;
  }

  .review-text {
    margin: 0;
    color: var(--color-scotia-slate);
    line-height: 1.6;
    font-size: 0.9375rem;
    font-style: italic;
  }

  .google-link {
    margin-block-start: 1.5rem;
    text-align: center;
    font-size: 0.9375rem;
    color: var(--color-scotia-slate);
  }

  .google-link a {
    color: var(--color-scotia-navy);
    font-weight: 600;
    text-decoration: underline;
  }

  .reviewer {
    margin-block-start: auto;
    padding-block-start: 1rem;
    font-style: italic;
    font-weight: 500;
    font-size: 0.875rem;
    color: var(--color-scotia-navy);
    text-align: end;
  }
</style>
