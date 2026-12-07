<script lang="ts">
  import { onMount } from 'svelte';

  const {
    folderPath = '/images/car_manufacturer_logos/optimized',
    transitionDuration = 500,
    autoAdvanceInterval = 3500,
    imageWidth = 250,
    imageHeight = 250,
    pauseOnHover = true,
    ariaLabel = 'Car manufacturer logos carousel'
  } = $props<{
    folderPath?: string;
    transitionDuration?: number;
    autoAdvanceInterval?: number;
    imageWidth?: number;
    imageHeight?: number;
    pauseOnHover?: boolean;
    ariaLabel?: string;
  }>();

  const LOGO_FILES = [
    'Acura-logo-1990-640x406.webp',
    'audi-logo-2016-640.webp',
    'cadillac-logo-2021-full-640.webp',
    'Chevrolet-logo-2013-2560x1440.webp',
    'chrysler-logo-2009-640.webp',
    'dodge-logo-2010-640.webp',
    'ford-logo-2017-download.webp',
    'GMC-logo-2200x600.webp',
    'honda-logo-2000-full-640.webp',
    'hyundai-logo-2011-640.webp',
    'Infiniti-logo-1989-2560x1440.webp',
    'jeep-logo-1993-640.webp',
    'Kia-logo-640x321.webp',
    'Lincoln-logo-2019-1920x1080.webp',
    'mazda-logo-2018-vertical-640.webp',
    'Mercedes-Benz-logo-2011-640x369.webp',
    'Mitsubishi-logo-640x550.webp',
    'nissan-logo-2020-black.webp',
    'porsche-logo-2014-full-640.webp',
    'subaru-logo-2019-640.webp',
    'toyota-logo-2020-europe-640.webp',
    'Volkswagen-logo-2019-640x500.webp'
  ] as const;

  let images = $state<string[]>([]);
  let isLoading = $state(true);
  let isHovered = $state(false);
  let isPaused = $state(false);
  let carouselContainer: HTMLElement;

  const originalImageCount = $derived(images.length / 2);
  const isCarouselReady = $derived(images.length > 0 && !isLoading);
  const isTrackPaused = $derived(isPaused || (pauseOnHover && isHovered));
  const marqueeDuration = $derived(
    Math.max((originalImageCount * autoAdvanceInterval) / 1000, 20)
  );

  let pauseTimeout: ReturnType<typeof setTimeout> | null = null;

  function loadImages() {
    const paths = LOGO_FILES.map((filename) => `${folderPath}/${filename}`);
    images = [...paths, ...paths];
    isLoading = false;
  }

  function pauseBriefly() {
    isPaused = true;
    if (pauseTimeout) clearTimeout(pauseTimeout);
    pauseTimeout = setTimeout(() => {
      isPaused = false;
      pauseTimeout = null;
    }, transitionDuration + 1200);
  }

  function goToNext() {
    if (!isCarouselReady) return;
    pauseBriefly();
  }

  function goToPrevious() {
    if (!isCarouselReady) return;
    pauseBriefly();
  }

  function handleKeydown(event: KeyboardEvent) {
    if (!isCarouselReady) return;

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        goToPrevious();
        break;
      case 'ArrowRight':
        event.preventDefault();
        goToNext();
        break;
    }
  }

  onMount(() => {
    loadImages();
    return () => {
      if (pauseTimeout) clearTimeout(pauseTimeout);
    };
  });

  function getManufacturerName(imagePath: string): string {
    const filename = imagePath.split('/').pop() || '';
    const nameWithoutExtension = filename.replace(/\.(png|jpg|jpeg|webp)$/i, '');
    const cleanName = nameWithoutExtension
      .replace(/-logo.*$/i, '')
      .replace(/-\d+.*$/i, '')
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase());

    return cleanName || 'Car manufacturer';
  }
</script>

<section
  class="manufacturer-carousel"
  role="application"
  aria-label={ariaLabel}
  aria-live="polite"
  bind:this={carouselContainer}
  style="--image-width: {imageWidth}px; --image-height: {imageHeight}px; --marquee-duration: {marqueeDuration}s;"
>
  {#if isLoading}
    <div class="loading-container" aria-label="Loading manufacturer logos">
      <div class="loading-spinner"></div>
      <span class="loading-text">Loading manufacturer logos...</span>
    </div>
  {:else if !isCarouselReady}
    <div class="error-container" role="alert">
      <span class="error-text">No manufacturer logos available</span>
    </div>
  {:else}
    <div class="carousel-wrapper">
      <button
        class="carousel-arrow carousel-arrow--prev"
        onclick={goToPrevious}
        aria-label="Previous manufacturer logos"
        title="Previous"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        class="carousel-arrow carousel-arrow--next"
        onclick={goToNext}
        aria-label="Next manufacturer logos"
        title="Next"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div
        class="carousel-viewport"
        role="region"
        aria-label="Scrolling manufacturer logos"
        onmouseenter={() => (isHovered = true)}
        onmouseleave={() => (isHovered = false)}
      >
        <div
          class="carousel-track"
          class:carousel-track--paused={isTrackPaused}
          aria-label="Manufacturer logos"
          role="group"
        >
          {#each images as imagePath, index (imagePath + index)}
            <button
              class="image-container"
              type="button"
              tabindex={index === 0 ? '0' : '-1'}
              aria-label="Select {getManufacturerName(imagePath)} logo"
              onkeydown={handleKeydown}
            >
              <img
                src={imagePath}
                alt="{getManufacturerName(imagePath)} logo"
                loading="lazy"
                draggable="false"
              />
            </button>
          {/each}
        </div>
      </div>

      <div class="progress-bar" aria-hidden="true">
        <div class="progress-fill" class:progress-fill--paused={isTrackPaused}></div>
      </div>
    </div>
  {/if}
</section>

<style lang="scss">
  .manufacturer-carousel {
    --primary-color: var(--scotia-blue, var(--color-scotia-navy));
    --accent-color: rgba(30, 58, 138, 0.1);
    --shadow-color: rgba(30, 58, 138, 0.25);
    --border-radius: 0.75rem;
    --gap-size: 1rem;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
    padding: 1rem 2.5rem 3.5rem 2.5rem;
    position: relative;
    outline: none;
    background-color: #f9fafb;
    border-radius: var(--border-radius);
  }

  .loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem;
    gap: 1rem;
  }

  .loading-spinner {
    width: 2rem;
    height: 2rem;
    border: 3px solid var(--accent-color);
    border-top: 3px solid var(--primary-color);
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  .loading-text {
    color: #6b7280;
    font-size: 0.875rem;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  .error-container {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem;
    color: #dc2626;
    font-size: 0.875rem;
  }

  .carousel-wrapper {
    position: relative;
    border-radius: var(--border-radius);
    padding: 0 1rem;
  }

  .carousel-viewport {
    position: relative;
    overflow: hidden;
    border-radius: var(--border-radius);
  }

  .carousel-viewport::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 6rem;
    z-index: 3;
    pointer-events: none;
    background: linear-gradient(to left, #f9fafb 15%, transparent);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    mask-image: linear-gradient(to left, black 25%, transparent);
    -webkit-mask-image: linear-gradient(to left, black 25%, transparent);
  }

  .carousel-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    border: none;
    background-color: rgba(255, 255, 255, 0.9);
    color: var(--primary-color);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(8px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 4;
    opacity: 0.8;
  }

  .carousel-arrow:hover,
  .carousel-arrow:focus-visible {
    background-color: white;
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
    opacity: 1;
  }

  .carousel-arrow:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .carousel-arrow--prev {
    left: 1rem;
  }

  .carousel-arrow--next {
    right: 1rem;
  }

  .carousel-track {
    display: flex;
    gap: var(--gap-size);
    width: max-content;
    padding: 1rem 0 2rem 0;
    animation: marquee var(--marquee-duration, 60s) linear infinite;
    will-change: transform;
  }

  .carousel-track--paused {
    animation-play-state: paused;
  }

  @keyframes marquee {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(calc(-50% - var(--gap-size) / 2));
    }
  }

  .image-container {
    width: var(--image-width);
    height: var(--image-height);
    position: relative;
    cursor: default;
    border-radius: var(--border-radius);
    background-color: white;
    padding: 1rem;
    border: 2px solid #e5e7eb;
    transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    outline: none;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .image-container::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      110deg,
      transparent 20%,
      rgba(255, 255, 255, 0.9) 40%,
      rgba(255, 255, 255, 0.9) 60%,
      transparent 80%
    );
    transform: translateX(-100%);
    transition: transform 0.6s ease;
    z-index: 2;
    pointer-events: none;
    border-radius: var(--border-radius);
    opacity: 0;
  }

  .image-container:hover,
  .image-container:focus-visible {
    transform: scale(1.05);
    box-shadow:
      0 8px 20px var(--shadow-color),
      0 4px 10px rgba(0, 0, 0, 0.08);
  }

  .image-container:hover::before {
    transform: translateX(100%);
    opacity: 1;
  }

  .image-container img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    position: relative;
    z-index: 1;
    border-radius: calc(var(--border-radius) - 0.5rem);
  }

  .progress-bar {
    position: absolute;
    bottom: 0.5rem;
    left: 1rem;
    right: 1rem;
    height: 4px;
    background-color: rgba(0, 0, 0, 0.05);
    border-radius: 2px;
    overflow: hidden;
    margin: 0 1rem;
  }

  .progress-fill {
    height: 100%;
    width: 0;
    background: linear-gradient(90deg, var(--primary-color), #3b82f6);
    border-radius: inherit;
    opacity: 0.7;
    animation: progress-marquee var(--marquee-duration, 60s) linear infinite;
  }

  .progress-fill--paused {
    animation-play-state: paused;
  }

  @keyframes progress-marquee {
    from {
      width: 0%;
    }
    to {
      width: 100%;
    }
  }

  @media (max-width: 768px) {
    .manufacturer-carousel {
      --image-width: 200px;
      --image-height: 200px;
      --gap-size: 0.75rem;
      padding: 2.5rem 1.5rem 3rem 1.5rem;
    }

    .carousel-wrapper {
      padding: 0 0.75rem;
    }

    .carousel-track {
      padding: 0.75rem 0 1.5rem 0;
    }

    .carousel-arrow {
      width: 2.5rem;
      height: 2.5rem;
    }

    .carousel-arrow--prev {
      left: 0.5rem;
    }

    .carousel-arrow--next {
      right: 0.5rem;
    }
  }

  @media (max-width: 480px) {
    .manufacturer-carousel {
      --image-width: 150px;
      --image-height: 150px;
      --gap-size: 0.5rem;
      padding: 2rem 1rem 2.5rem 1rem;
    }

    .carousel-wrapper {
      padding: 0 0.5rem;
    }

    .carousel-track {
      padding: 0.5rem 0 1.25rem 0;
    }

    .image-container {
      padding: 0.75rem;
    }

    .carousel-arrow {
      width: 2rem;
      height: 2rem;
    }

    .carousel-arrow--prev {
      left: 0.25rem;
    }

    .carousel-arrow--next {
      right: 0.25rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .carousel-viewport::after {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }

    .carousel-track,
    .progress-fill {
      animation: none;
    }

    .image-container:hover,
    .image-container:focus-visible {
      transform: none;
    }

    .carousel-arrow:hover,
    .carousel-arrow:focus-visible {
      transform: translateY(-50%);
    }

    .image-container::before {
      display: none;
    }

    .loading-spinner {
      animation: none;
    }
  }

  @media (prefers-contrast: high) {
    .image-container {
      border-color: currentColor;
    }

    .carousel-arrow {
      border: 2px solid currentColor;
    }
  }

  @media print {
    .manufacturer-carousel {
      display: none;
    }
  }
</style>
