<script lang="ts">
  // Use $props rune for component properties
  const {
    title,
    subtitle,
    description,
    buttonText = "Contact Us",
    buttonHref = "#contact"
  } = $props<{
    title: string;
    subtitle: string;
    description: string;
    buttonText?: string;
    buttonHref?: string;
  }>();
</script>

<svelte:head>
  <link rel="preload" as="image" type="image/webp" fetchpriority="high" href="/images/optimized/garage-lg.webp" media="(max-width: 767px)" />
  <link rel="preload" as="image" type="image/webp" fetchpriority="high" href="/images/optimized/garage-xl.webp" media="(min-width: 768px) and (max-width: 1366px)" />
  <link rel="preload" as="image" type="image/webp" fetchpriority="high" href="/images/optimized/garage-xxl.webp" media="(min-width: 1367px)" />
</svelte:head>

<section class="hero-banner">
  <img
    class="hero-photo"
    src="/images/optimized/garage-lg.webp"
    srcset="/images/optimized/garage-lg.webp 1024w, /images/optimized/garage-xl.webp 1366w, /images/optimized/garage-xxl.webp 1920w"
    sizes="100vw"
    alt="Scotia Performance Auto shop"
    width="1366"
    height="768"
    fetchpriority="high"
    decoding="async"
  />
  <div class="container">
    <div class="hero-content">
      <div class="content-wrapper">
        <h1>{title}</h1>
        <div class="divider"></div>
        <h2>{subtitle}</h2>
        <p class="description">{description}</p>
        <a href={buttonHref} class="cta-button">{buttonText}</a>
      </div>
    </div>
  </div>
</section>

<style>
  .hero-banner {
    /* Full width breakout - ensure it spans entire viewport */
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    margin-right: calc(-50vw + 50%);
    
    /* Background and visual styling - matching Hero component */
    background-color: var(--scotia-blue);

    /* Height constraints following responsive-height-constraints pattern */
    height: 55vh;
    min-height: 450px;
    max-height: 700px;
    
    /* Layout properties */
    color: white;
    display: flex;
    align-items: center;
    overflow: hidden;
    position: relative;
  }

  .hero-photo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 0;
  }

  .hero-banner::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7));
    z-index: 1;
  }

  @media (min-width: 768px) {
    .hero-banner {
      height: 65vh;
      min-height: 450px;
      max-height: 700px;
    }
  }

  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 2;
  }

  @media (min-width: 768px) {
    .container {
      padding: 0 2rem;
    }
  }

  @media (min-width: 1024px) {
    .container {
      padding: 0 3rem;
    }
  }

  .hero-content {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .content-wrapper {
    width: 100%;
    max-width: 48rem;
    text-align: center;
  }

  .hero-banner h1 {
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-weight: 700;
    font-size: 1.75rem;
    margin-bottom: 1rem;
    color: white;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  @media (min-width: 768px) {
    .hero-banner h1 {
      font-size: 2.5rem;
    }
  }

  .divider {
    background: white;
    height: 2px;
    opacity: 0.3;
    margin: 0 auto 1rem;
    width: 6rem;
  }

  .hero-banner h2 {
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-weight: 500;
    font-size: 1rem;
    margin-bottom: 1rem;
    color: rgba(255, 255, 255, 0.95);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }

  @media (min-width: 768px) {
    .hero-banner h2 {
      font-size: 1.25rem;
    }
  }

  .description {
    margin: 0 auto 2rem;
    max-width: 600px;
    line-height: 1.6;
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.9);
    opacity: 0.9;
  }

  @media (min-width: 768px) {
    .description {
      font-size: 1.1rem;
    }
  }

  .cta-button {
    display: inline-block;
    background-color: #cd353f;
    padding: 0.75rem 1rem;
    font-weight: 600;
    font-size: 1rem;
    color: white;
    text-decoration: none;
    border-radius: 0.375rem;
    transition: background-color 0.3s, transform 0.2s;
    text-align: center;
    box-sizing: border-box;
    width: 100%;
    max-width: 280px;
  }

  .cta-button:hover {
    background-color: #b6313a;
    transform: translateY(-2px);
  }

  @media (min-width: 481px) {
    .hero-banner {
      height: 60vh;
    }

    .container {
      padding: 0 1rem;
    }

    .cta-button {
      width: auto;
      max-width: none;
      font-size: 1.125rem;
      padding: 0.75rem 2rem;
    }
  }

  /* Handle very large screens */
  @media (min-width: 1440px) {
    .hero-banner {
      height: 65vh;
      min-height: 450px;
      max-height: 700px;
    }

    .container {
      padding: 0 4rem;
    }
  }

  /* Handle ultra-wide screens */
  @media (min-width: 1920px) {
    .container {
      max-width: 1400px;
      padding: 0 5rem;
    }
  }
</style> 