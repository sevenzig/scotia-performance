<script module lang="ts">
	// Module context to preload essential assets
	const preloadedImages = new Set<string>();
	
	// Preload critical images with priority hints
	if (typeof window !== 'undefined') {
		// Preload hero image with high priority
		const preloadHero = new Image();
		preloadHero.src = '/images/hero-bg.jpg';
		(preloadHero as any).fetchPriority = 'high';
		preloadedImages.add('/images/hero-bg.jpg');
		
		// Preload garage image with medium priority
		const preloadGarage = new Image();
		preloadGarage.src = '/images/garage.jpg';
		preloadGarage.loading = 'lazy';
		preloadedImages.add('/images/garage.jpg');
	}
</script>

<script lang="ts">
	import '../app.css';
	import '../app.scss';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { onNavigate } from '$app/navigation';
	import Header from '$lib/layouts/Header.svelte';
	import Footer from '$lib/layouts/Footer.svelte';
	
	// Props for Svelte 5 snippet pattern - use interface for better type safety
	interface Props {
		children: import('svelte').Snippet;
	}
	
	let { children }: Props = $props();
	
	let isLoaded = $state(false);
	let initialRenderComplete = $state(false);
	let isNavigating = $state(false);
	
	// Performance monitoring
	let performanceMetrics = $state({
		navigationStart: 0,
		domContentLoaded: 0,
		loadComplete: 0
	});
	
	// Smart scroll behavior control - preserve anchor navigation
	onNavigate((navigation) => {
		isNavigating = true;
		
		// Only reset scroll to top if this is NOT an anchor link navigation
		const isAnchorNavigation = navigation.to?.url?.hash && navigation.to.url.hash.length > 1;
		
		if (typeof window !== 'undefined' && !isAnchorNavigation) {
			// Use requestAnimationFrame for smooth scrolling
			requestAnimationFrame(() => {
				window.scrollTo(0, 0);
				isNavigating = false;
			});
		} else if (isAnchorNavigation) {
			// Let the individual page components handle anchor scrolling
			setTimeout(() => {
				isNavigating = false;
			}, 100);
		}
	});
	
	// Load non-critical resources lazily with adaptive loading
	function lazyLoadResources() {
		// Only run in browser environment
		if (typeof window === 'undefined' || typeof navigator === 'undefined' || typeof document === 'undefined') return;
		
		// Check connection speed for adaptive loading
		const connection = (navigator as any).connection;
		const isSlowConnection = connection && (
			connection.effectiveType === '2g' || 
			connection.effectiveType === 'slow-2g' ||
			connection.saveData
		);
		
		// Load based on connection quality
		const loadNonCritical = () => {
			// Only load additional fonts on fast connections
			if (!isSlowConnection) {
				const fontLink = document.createElement('link');
				fontLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;800&display=swap';
				fontLink.rel = 'stylesheet';
				fontLink.media = 'print';
				fontLink.onload = function() {
					(this as HTMLLinkElement).media = 'all';
				};
				document.head.appendChild(fontLink);
			}
		};
		
		// Use different scheduling based on browser support
		if (typeof window.requestIdleCallback === 'function') {
			window.requestIdleCallback(loadNonCritical, { timeout: isSlowConnection ? 5000 : 2000 });
		} else {
			setTimeout(loadNonCritical, isSlowConnection ? 2000 : 1000);
		}
	}
	
	// Performance monitoring
	function trackPerformance() {
		if (typeof window === 'undefined' || typeof document === 'undefined' || typeof performance === 'undefined') return;
		
		performanceMetrics.navigationStart = performance.timeOrigin;
		
		// Track DOM Content Loaded
		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', () => {
				performanceMetrics.domContentLoaded = performance.now();
			});
		} else {
			performanceMetrics.domContentLoaded = performance.now();
		}
		
		// Track load complete
		if (document.readyState === 'complete') {
			performanceMetrics.loadComplete = performance.now();
		} else {
			window.addEventListener('load', () => {
				performanceMetrics.loadComplete = performance.now();
			});
		}
	}
	
	// Track phone-number clicks as GA4 events (calls are the primary conversion).
	// Delegated from document so every tel: link site-wide is covered.
	function trackPhoneClicks(event: MouseEvent) {
		if (typeof window === 'undefined') return;

		const target = event.target as HTMLElement | null;
		const link = target?.closest('a[href^="tel:"]') as HTMLAnchorElement | null;
		if (!link) return;

		const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
		if (typeof gtag !== 'function') return;

		gtag('event', 'phone_call_click', {
			event_category: 'engagement',
			event_label: link.getAttribute('href')?.replace('tel:', '') ?? '',
			page_path: window.location.pathname
		});
	}

	// Lifecycle - use requestAnimationFrame for non-blocking updates
	onMount(() => {
		// Mark as client-side
		isLoaded = true;
		
		// Start performance tracking
		trackPerformance();
		
		// Disable browser's automatic scroll restoration
		if ('scrollRestoration' in history) {
			history.scrollRestoration = 'manual';
		}

		// Track phone-call clicks for GA4 conversion measurement
		document.addEventListener('click', trackPhoneClicks);
		
		// Use a single requestAnimationFrame to mark initial render complete
		requestAnimationFrame(() => {
			initialRenderComplete = true;
			
			// Schedule non-critical resource loading
			setTimeout(() => {
				lazyLoadResources();
			}, 1000);
		});

		return () => {
			document.removeEventListener('click', trackPhoneClicks);
		};
	});
</script>

<div class="app">
	<Header />
	
	<main class="site-content" class:navigating={isNavigating}>
		{@render children()}
	</main>
	
	<Footer {initialRenderComplete} />
</div>

<style>
	/* Base html/body rules live in scss/core/_reset.scss (single source). */

	/* App wrapper optimization */
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}
	
	/* Basic layout styling with performance optimizations */
	.site-content {
		flex: 1;
		min-height: 70vh;
		padding-top: 80px; /* Match the header height */
		padding-bottom: 80px; /* Add reasonable bottom padding for mobile CTA */
	}
	
	/* Remove bottom padding on desktop where CTA is hidden */
	@media (min-width: 768px) {
		.site-content {
			padding-bottom: 0;
		}
	}
	
	/* Navigation transition */
	.site-content.navigating {
		opacity: 0.95;
		transition: opacity 0.15s ease-out;
	}
	
	/* Full-width section hooks. These were previously `content-visibility: auto`
	 * with a gray gradient placeholder, but on a short homepage that only deferred
	 * paint until each section neared the viewport, causing sections (e.g. the
	 * Services list starting with "AC Service") to visibly pop in and shift layout. */
	:global(.lazy-section) {
		width: 100%;
	}
	
	/* Optimize below-the-fold content.
	 * width/align-self guarantee full-width: the global `main { align-items: center }`
	 * rule only stretches direct <section> children, so this <div> wrapper would
	 * otherwise collapse to its content's max-content width and visibly grow as
	 * lazy sections/images render. */
	:global(.below-fold) {
		width: 100%;
		align-self: stretch;
	}
	
	/* Heavy component hook (paint no longer deferred — see .lazy-section note). */
	:global(.heavy-component) {
		width: 100%;
	}
	
	/* Performance optimization for slow connections */
	:global(.slow-connection) .site-content {
		/* Reduce visual complexity on slow connections */
		animation: none !important;
	}
	
	:global(.slow-connection) :global(.animation-heavy) {
		animation: none !important;
		transition: none !important;
	}
</style>
