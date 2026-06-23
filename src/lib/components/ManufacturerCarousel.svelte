<script lang="ts">
  import { onMount } from 'svelte';

  // Component props using Svelte 5 runes with proper TypeScript types
  const { 
    folderPath = '/images/car_manufacturer_logos',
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

  const GAP_PX = 16;

  // State management using $state runes
  let images = $state<string[]>([]);
  let scrollOffset = $state(0);
  let isLoading = $state(true);
  let isHovered = $state(false);
  let carouselContainer: HTMLElement;
  let isManualTransition = $state(false);

  // Derived state using $derived runes
  const totalImages = $derived(images.length);
  const originalImageCount = $derived(Math.floor(totalImages / 2));
  const isCarouselReady = $derived(totalImages > 0 && !isLoading);
  const slideWidth = $derived(imageWidth + GAP_PX);
  const setWidth = $derived(originalImageCount * slideWidth);
  const scrollSpeed = $derived(slideWidth / (autoAdvanceInterval / 1000));
  const currentIndex = $derived(
    originalImageCount > 0
      ? Math.round(scrollOffset / slideWidth) % originalImageCount
      : 0
  );
  const carouselStyles = $derived({
    transform: `translate3d(${-scrollOffset}px, 0, 0)`,
    transition: isManualTransition
      ? `transform ${transitionDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`
      : 'none'
  });

  let animationFrameId: number | null = null;
  let lastFrameTime = 0;

  // Image loading function
  async function loadImages() {
    try {
      isLoading = true;
      
      // Predefined list of manufacturer logos based on the folder contents
      const logoFiles = [
        'Acura-logo-1990-640x406.jpg',
        'audi-logo-2016-640.png',
        'cadillac-logo-2021-full-640.png',
        'Chevrolet-logo-2013-2560x1440.png',
        'chrysler-logo-2009-640.png',
        'dodge-logo-2010-640.png',
        'ford-logo-2017-download.png',
        'GMC-logo-2200x600.png',
        'honda-logo-2000-full-640.png',
        'hyundai-logo-2011-640.png',
        'Infiniti-logo-1989-2560x1440.png',
        'jeep-logo-1993-640.png',
        'Kia-logo-640x321.jpg',
        'Lincoln-logo-2019-1920x1080.png',
        'mazda-logo-2018-vertical-640.png',
        'Mercedes-Benz-logo-2011-640x369.jpg',
        'Mitsubishi-logo-640x550.jpg',
        'nissan-logo-2020-black.png',
        'porsche-logo-2014-full-640.png',
        'subaru-logo-2019-640.png',
        'toyota-logo-2020-europe-640.png',
        'Volkswagen-logo-2019-640x500.jpg'
      ];

      // Validate images exist and are loadable
      const validImages: string[] = [];
      
      for (const filename of logoFiles) {
        const imagePath = `${folderPath}/${filename}`;
        try {
          // Create a promise to test if image loads
          await new Promise<void>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => reject();
            img.src = imagePath;
          });
          validImages.push(imagePath);
        } catch {
          console.warn(`Failed to load image: ${imagePath}`);
        }
      }

      // Duplicate images for seamless infinite scroll
      images = [...validImages, ...validImages];
      scrollOffset = 0;
    } catch (error) {
      console.error('Error loading images:', error);
      images = [];
    } finally {
      isLoading = false;
    }
  }

  function normalizeScrollOffset() {
    if (setWidth <= 0) return;
    while (scrollOffset >= setWidth) scrollOffset -= setWidth;
    while (scrollOffset < 0) scrollOffset += setWidth;
  }

  function animateScroll(timestamp: number) {
    if (!lastFrameTime) lastFrameTime = timestamp;
    const delta = timestamp - lastFrameTime;
    lastFrameTime = timestamp;

    if (!isHovered && isCarouselReady && !isManualTransition && setWidth > 0) {
      scrollOffset += (scrollSpeed * delta) / 1000;
      normalizeScrollOffset();
    }

    animationFrameId = requestAnimationFrame(animateScroll);
  }

  function startContinuousScroll() {
    if (animationFrameId !== null) return;
    lastFrameTime = 0;
    animationFrameId = requestAnimationFrame(animateScroll);
  }

  function stopContinuousScroll() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
      lastFrameTime = 0;
    }
  }

  function goToNext() {
    if (!isCarouselReady) return;
    isManualTransition = true;
    scrollOffset += slideWidth;
    normalizeScrollOffset();
    setTimeout(() => {
      isManualTransition = false;
    }, transitionDuration);
  }

  function goToPrevious() {
    if (!isCarouselReady) return;
    isManualTransition = true;
    scrollOffset -= slideWidth;
    normalizeScrollOffset();
    setTimeout(() => {
      isManualTransition = false;
    }, transitionDuration);
  }

  function goToImage(index: number) {
    if (!isCarouselReady || index < 0 || index >= totalImages) return;
    isManualTransition = true;
    scrollOffset = index * slideWidth;
    normalizeScrollOffset();
    setTimeout(() => {
      isManualTransition = false;
    }, transitionDuration);
  }

  // Event handlers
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

  function handleImageClick(index: number) {
    goToImage(index);
  }

  // Lifecycle effects
  onMount(() => {
    loadImages();
    return () => {
      stopContinuousScroll();
    };
  });

  $effect(() => {
    if (isCarouselReady) {
      startContinuousScroll();
    } else {
      stopContinuousScroll();
    }

    return () => {
      stopContinuousScroll();
    };
  });

  // Extract manufacturer name from filename for alt text
  function getManufacturerName(imagePath: string): string {
    const filename = imagePath.split('/').pop() || '';
    const nameWithoutExtension = filename.replace(/\.(png|jpg|jpeg|webp)$/i, '');
    // Clean up the name (remove years, dimensions, etc.)
    const cleanName = nameWithoutExtension
      .replace(/-logo.*$/i, '')
      .replace(/-\d+.*$/i, '')
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
    
    return cleanName || 'Car manufacturer';
  }
</script>

<section 
  class="manufacturer-carousel"
  role="application"
  aria-label={ariaLabel}
  aria-live="polite"
  bind:this={carouselContainer}
  style="--image-width: {imageWidth}px; --image-height: {imageHeight}px; --transition-duration: {transitionDuration}ms;"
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
      <!-- Previous arrow -->
      <button
        class="carousel-arrow carousel-arrow--prev"
        onclick={goToPrevious}
        aria-label="Previous manufacturer logos"
        title="Previous"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>

      <!-- Next arrow -->
      <button
        class="carousel-arrow carousel-arrow--next"
        onclick={goToNext}
        aria-label="Next manufacturer logos"
        title="Next"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>

      <div
        class="carousel-viewport"
        role="region"
        aria-label="Scrolling manufacturer logos"
        onmouseenter={() => isHovered = true}
        onmouseleave={() => isHovered = false}
      >
        <div
          class="carousel-track"
          style="transform: {carouselStyles.transform}; transition: {carouselStyles.transition};"
          aria-label="Manufacturer logos"
          role="group"
        >
        {#each images as imagePath, index (imagePath + index)}
          <button 
            class="image-container"
            type="button"
            tabindex={index % originalImageCount === currentIndex ? "0" : "-1"}
            aria-label="Select {getManufacturerName(imagePath)} logo"
            onclick={() => handleImageClick(index)}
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

      <!-- Progress indicator -->
      <div class="progress-bar">
        <div 
          class="progress-fill" 
          style="width: {setWidth > 0 ? ((scrollOffset % setWidth) / setWidth) * 100 : 0}%"
        ></div>
      </div>
    </div>
  {/if}
</section>

<style lang="scss">
  /* CSS Custom Properties */
  .manufacturer-carousel {
    --primary-color: var(--scotia-blue, var(--color-scotia-navy));
    --accent-color: rgba(30, 58, 138, 0.1);
    --glow-color: rgba(30, 58, 138, 0.4);
    --shadow-color: rgba(30, 58, 138, 0.25);
    --shimmer-color: rgba(255, 255, 255, 0.8);
    --shimmer-secondary: rgba(255, 255, 255, 0.4);
    --border-radius: 0.75rem;
    --gap-size: 1rem;
  }

  /* Main Container */
  .manufacturer-carousel {
    width: 100%;
    max-width: 100vw;
    margin: 0 auto;
    padding: 1rem 2.5rem 3.5rem 2.5rem;
    position: relative;
    outline: none;
    background-color: #f9fafb;
    border-radius: var(--border-radius);
  }

  /* Loading State */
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
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  /* Error State */
  .error-container {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem;
    color: #dc2626;
    font-size: 0.875rem;
  }

  /* Carousel Wrapper */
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

  /* Carousel Arrow Navigation */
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
    transition: all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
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

  /* Carousel Track */
  .carousel-track {
    display: flex;
    gap: var(--gap-size);
    width: fit-content;
    will-change: transform;
    padding: 1rem 0 2rem 0;
  }

  /* Image Container */
  .image-container {
    width: var(--image-width);
    height: var(--image-height);
    position: relative;
    cursor: pointer;
    border-radius: var(--border-radius);
    background-color: white;
    padding: 1rem;
    border: 2px solid #e5e7eb;
    transition: all 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    outline: none;

    /* Shimmer effect base */
    overflow: hidden;
    
    /* Button-specific styles */
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Enhanced Shimmer effect pseudo-element */
  .image-container::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      110deg,
      transparent 20%,
      rgba(255, 255, 255, 0.9) 40%,
      rgba(255, 255, 255, 0.9) 60%,
      transparent 80%
    ) !important;
    transform: translateX(-100%) !important;
    transition: transform 0.6s ease !important;
    z-index: 10 !important;
    pointer-events: none !important;
    border-radius: var(--border-radius);
    opacity: 0 !important;
  }

  .image-container:hover,
  .image-container:focus-visible {
    transform: scale(1.05);
    box-shadow: 
      0 8px 20px var(--shadow-color),
      0 4px 10px rgba(0, 0, 0, 0.08),
      0 0 15px rgba(255, 255, 255, 0.2);
  }

  .image-container:hover::before {
    transform: translateX(100%) !important;
    opacity: 1 !important;
  }

  .image-container:not(:hover)::before {
    transform: translateX(-100%) !important;
    opacity: 0 !important;
    transition: transform 0s, opacity 0.2s ease !important;
  }

  /* Image Styling */
  .image-container img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    transition: all 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
    position: relative;
    z-index: 1;
    border-radius: calc(var(--border-radius) - 0.5rem);
  }

  /* Ensure all content stays BELOW shimmer effect */
  .image-container > * {
    position: relative;
    z-index: 1;
  }

  /* Progress Bar */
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
    background: linear-gradient(90deg, var(--primary-color), #3b82f6);
    border-radius: inherit;
    opacity: 0.7;
  }

  /* Responsive Design */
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

    .progress-bar {
      bottom: 0.5rem;
      left: 0.75rem;
      right: 0.75rem;
      margin: 0 0.75rem;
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

    .progress-bar {
      bottom: 0.25rem;
      left: 0.5rem;
      right: 0.5rem;
      margin: 0 0.5rem;
    }
  }

  /* Accessibility: Respect reduced motion preferences */
  @media (prefers-reduced-motion: reduce) {
    .carousel-viewport::after {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background: linear-gradient(to left, #f9fafb 30%, transparent);
    }

    .carousel-track,
    .image-container,
    .carousel-arrow,
    .progress-fill {
      transition: none;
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

  /* High contrast mode support */
  @media (prefers-contrast: high) {
    .image-container {
      border-color: currentColor;
    }

    .carousel-arrow {
      border: 2px solid currentColor;
    }
  }

  /* Focus management for keyboard navigation */
  .manufacturer-carousel:focus-within .image-container {
    transition-duration: 200ms;
  }

  /* Print styles */
  @media print {
    .manufacturer-carousel {
      display: none;
    }
  }
</style> 