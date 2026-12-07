import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import path from 'path';
import pkg from './package.json' with { type: 'json' };

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// SCSS + TypeScript via vitePreprocess only (modern Sass API).
	// Do not add svelte-preprocess scss — it still calls legacy renderSync.
	preprocess: [vitePreprocess()],

	kit: {
		adapter: adapter(),
		alias: {
			$lib: path.resolve('./src/lib')
		},
		output: {
			preloadStrategy: 'modulepreload'
		},
		serviceWorker: {
			register: false // Disabled for faster builds
		},
		prerender: {
			entries: ['/', '/services', '/about', '/directions'],
			handleHttpError: 'warn',
			handleMissingId: 'warn'
		},
		csp: {
			directives: {
				'default-src': ['self'],
				'script-src': ['self', 'unsafe-inline', 'unsafe-eval', 'https://www.googletagmanager.com', 'https://traffic.phelddagrif.farm'],
				'script-src-attr': ['self', 'unsafe-inline'],
				'script-src-elem': ['self', 'unsafe-inline', 'https://www.googletagmanager.com', 'https://traffic.phelddagrif.farm'],
				'style-src': ['self', 'unsafe-inline', 'https://fonts.googleapis.com'],
				'style-src-elem': ['self', 'unsafe-inline', 'https://fonts.googleapis.com'],
				'img-src': ['self', 'data:', 'blob:', 'https:'],
				'connect-src': ['self', 'ws:', 'wss:', 'https:'],
				'font-src': ['self', 'data:', 'https://fonts.gstatic.com'],
				'object-src': ['none'],
				'media-src': ['self', 'data:', 'blob:', 'https:'],
				'frame-src': ['self', 'https://www.google.com', 'https://maps.google.com'],
				'worker-src': ['self', 'blob:'],
				'child-src': ['self', 'blob:', 'https://www.google.com', 'https://maps.google.com'],
				'form-action': ['self'],
				'base-uri': ['self'],
				'manifest-src': ['self']
			},
			mode: 'auto'
		},
		files: {
			assets: 'static',
			serviceWorker: 'static/sw.js'
		},
		inlineStyleThreshold: 8192,  // Increased from 5000 to 8KB for better critical CSS inlining
		version: {
			name: pkg.version,
			pollInterval: 0
		},
		// Performance optimizations
		embedded: false
	},
	
	// Add explicit extensions to handle Svelte files properly
	extensions: ['.svelte'],
	
	// Ensure compilerOptions are properly set for Svelte 5 runes with performance optimizations
	compilerOptions: {
		runes: true,
		hydratable: true,
		css: "injected",
		namespace: 'html',
		preserveComments: false // Remove comments for smaller bundle
	}
};

export default config;
