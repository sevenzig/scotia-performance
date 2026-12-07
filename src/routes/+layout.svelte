<script lang="ts">
	import '../app.css';
	import '../app.scss';
	// Self-hosted webfonts (latin subset); weights match what the site uses
	import '@fontsource/montserrat/latin-300.css';
	import '@fontsource/montserrat/latin-400.css';
	import '@fontsource/montserrat/latin-500.css';
	import '@fontsource/montserrat/latin-600.css';
	import '@fontsource/montserrat/latin-700.css';
	import '@fontsource/montserrat/latin-800.css';
	import '@fontsource/almarai/latin-300.css';
	import '@fontsource/almarai/latin-400.css';
	import '@fontsource/almarai/latin-700.css';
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

	/* App shell + sticky footer live in scss/components/_structure.scss (global). */

	/* Basic layout styling with performance optimizations */
	.site-content {
		min-height: 70vh;
		padding-top: 80px; /* Match the fixed header height */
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
	
	/* Optimize below-the-fold content — full width for non-section wrappers inside main. */
	:global(.below-fold) {
		width: 100%;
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
