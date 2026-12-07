<script lang="ts">
  const {
    title = 'Ready to get started?',
    description = 'Contact us today to schedule your service or learn more about how we can help.',
    phone = '(518) 280-1698',
    buttonText = 'Schedule Service',
    mobileBottomFixed = false
  } = $props<{
    title?: string;
    description?: string;
    phone?: string;
    buttonText?: string;
    mobileBottomFixed?: boolean;
    // Legacy props accepted but unused
    fullWidth?: boolean;
    noBorderRadius?: boolean;
    customPadding?: string;
    customMargin?: string;
    secondaryAction?: unknown;
  }>();

  const telHref = `tel:${phone.replace(/[^0-9]/g, '')}`;
</script>

<section class="cta-section" class:mobile-bottom-fixed={mobileBottomFixed}>
  <div class="container">
    <div class="cta-content">
      <h2>{title}</h2>
      <p>{description}</p>
      <a href={telHref} class="cta-button">{buttonText}: {phone}</a>
    </div>
  </div>
</section>

<style>
  .cta-section {
    background-color: var(--color-scotia-navy);
    padding: 4rem 0;
  }

  .cta-content {
    max-width: 640px;
    margin: 0 auto;
    text-align: center;
  }

  .cta-content h2 {
    font-family: var(--font-primary);
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 0.75rem;
    letter-spacing: -0.02em;
  }

  .cta-content p {
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.72);
    line-height: 1.65;
    margin: 0 auto 2rem;
    max-width: 480px;
  }

  .cta-button {
    display: inline-block;
    background-color: var(--color-scotia-red);
    color: #ffffff;
    padding: 0.875rem 2rem;
    border-radius: 0.375rem;
    font-weight: 700;
    font-size: 1rem;
    text-decoration: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    transition: background-color 0.15s, box-shadow 0.15s;
  }

  .cta-button:hover,
  .cta-button:focus {
    background-color: #c8313c;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    color: #ffffff;
    text-decoration: none;
  }

  /* Mobile bottom fixed — repair page sticky CTA */
  .cta-section.mobile-bottom-fixed {
    position: fixed;
    bottom: 0;
    inset-inline: 0;
    padding: 0.875rem 0;
    z-index: 1000;
    box-shadow: 0 -2px 16px rgba(0, 0, 0, 0.2);
  }

  .cta-section.mobile-bottom-fixed .cta-content h2,
  .cta-section.mobile-bottom-fixed .cta-content p {
    display: none;
  }

  .cta-section.mobile-bottom-fixed .cta-button {
    width: 100%;
    max-width: 400px;
    text-align: center;
    padding: 1rem 2rem;
    font-size: 1.0625rem;
  }

  @media (min-width: 768px) {
    .cta-section.mobile-bottom-fixed {
      position: static;
      padding: 4rem 0;
      box-shadow: none;
    }

    .cta-section.mobile-bottom-fixed .cta-content h2,
    .cta-section.mobile-bottom-fixed .cta-content p {
      display: block;
    }

    .cta-section.mobile-bottom-fixed .cta-button {
      width: auto;
      max-width: none;
    }
  }
</style>
