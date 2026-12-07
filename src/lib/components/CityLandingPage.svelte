<script lang="ts">
	import type { CityData } from '$lib/data/cities';
	import { companyInfo, generateCityPageSchema, generateFAQPageSchema } from '$lib/data/companyInfo';
	import { MapPin, Phone, Clock, Car, Wrench, Gauge, Settings, Star, CheckCircle, Navigation, Snowflake } from '@lucide/svelte';
	import CallToAction from '$lib/components/CallToAction.svelte';
	import JsonLd from '$lib/components/JsonLd.svelte';

	const { city } = $props<{ city: CityData }>();

	const schema = $derived(generateCityPageSchema(city));

	const landmarkList = $derived(city.landmarks.join(', '));

	// FAQ built only from verified per-city data (route, distance, drive time, landmarks)
	const faqs = $derived([
		{
			q: `How do I get to Scotia Performance Auto from ${city.name}?`,
			a: `${city.directions} Distance: ${city.distance}. Drive time: ${city.estimatedTime}.`
		},
		{
			q: `Do you work on cars from ${city.name}, NY?`,
			a: `Yes. We serve ${city.name} drivers every day, including customers near ${landmarkList}. We work on any make, model and year, with extra experience on VW and Subaru. Call ${companyInfo.phone.formatted} to schedule service.`
		},
		{
			q: `What services can ${city.name} drivers get at your shop?`,
			a: 'Auto repair, maintenance and NYS inspections, performance tuning and diagnostics, and tire and wheel service, including AC service, brake work and engine diagnostics.'
		}
	]);
	const faqSchema = $derived(generateFAQPageSchema(faqs));

	const serviceCards = [
		{
			icon: Wrench,
			title: 'Auto Repair',
			description: 'Brakes, engine, transmission, and electrical diagnostics.',
			href: '/services/repair'
		},
		{
			icon: Settings,
			title: 'Maintenance',
			description: 'Oil changes, NYS inspections, and scheduled service.',
			href: '/services/maintenance'
		},
		{
			icon: Snowflake,
			title: 'Car AC Repair',
			description: 'Automotive AC diagnosis, compressors, condensers, and leaks.',
			href: '/services/ac-replacement'
		},
		{
			icon: Car,
			title: 'Tires & Wheels',
			description: 'Performance tires, alignments, balancing, and TPMS service.',
			href: '/services/tires-wheels'
		},
		{
			icon: Gauge,
			title: 'Performance & Tuning',
			description: 'ECU tuning, suspension, exhaust, and custom performance builds.',
			href: '/services/performance'
		}
	];

	const trustPoints = [
		'10+ years under current ownership',
		'Honest, upfront pricing — no surprises',
		'Any make, model & year',
		'VW & Subaru specialists',
		'We only fix what needs fixing'
	];
</script>

<svelte:head>
	<title>{city.seo.title}</title>
	<meta name="description" content={city.seo.description} />
	<meta name="keywords" content={city.seo.keywords} />
	<link rel="canonical" href={city.seo.canonicalUrl} />

	<meta property="og:type" content="website" />
	<meta property="og:title" content={city.seo.title} />
	<meta property="og:description" content={city.seo.description} />
	<meta property="og:url" content={city.seo.canonicalUrl} />
	<meta property="og:image" content={`${companyInfo.website.baseUrl}/images/garage.jpg`} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={city.seo.title} />
	<meta name="twitter:description" content={city.seo.description} />
</svelte:head>

<JsonLd data={[schema, faqSchema]} />

<div class="city-page">

	<!-- Hero -->
	<section class="city-hero">
		<div class="container">
			<div class="hero-content">
				<div class="hero-badge">
					<MapPin size={16} />
					{city.name}, {city.state} · {city.county}
				</div>
				<h1>{city.headline}</h1>
				<p class="hero-sub">{city.subheadline}</p>
				<p class="hero-copy">{city.introCopy}</p>
				{#if city.slug === 'scotia'}
					<p class="hero-copy"><a href="/">Auto repair, brakes, oil changes, and inspections</a> are on the homepage.</p>
				{/if}
				<div class="hero-actions">
					<a href={companyInfo.phone.link} class="btn btn-primary btn-lg">
						<Phone size={18} />
						Call {companyInfo.phone.formatted}
					</a>
					<a
						href={city.googleMapsDirectionsUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="btn btn-outline btn-lg"
					>
						<Navigation size={18} />
						Get Directions
					</a>
				</div>
				<div class="hero-meta">
					<span class="meta-item">
						<Star size={15} />
						{companyInfo.reviews.ratingValue} stars ({companyInfo.reviews.reviewCount} reviews)
					</span>
					<span class="meta-item">
						<Clock size={15} />
						Mon–Fri 8am–5pm · Sat–Sun closed
					</span>
				</div>
			</div>
		</div>
	</section>

	<!-- Services -->
	<section class="services-section">
		<div class="container">
			<h2>Services for {city.name} Drivers</h2>
			<p class="section-sub">
				Everything your vehicle needs — handled by our experienced technicians at our Scotia shop.
			</p>
			<div class="services-grid">
				{#each serviceCards as card (card.href)}
					<a href={card.href} class="service-card">
						<div class="card-icon">
							<card.icon size={28} />
						</div>
						<h3>{card.title}</h3>
						<p>{card.description}</p>
						<span class="card-link">Learn more &rarr;</span>
					</a>
				{/each}
			</div>
		</div>
	</section>

	<!-- Directions -->
	<section class="directions-section">
		<div class="container">
			<div class="directions-grid">
				<div class="directions-copy">
					<h2>Getting Here from {city.name}</h2>
					<p class="section-sub">
						We're conveniently located at {companyInfo.address.full}.
					</p>
					<div class="distance-badges">
						<span class="badge">
							<Car size={16} />
							{city.distance}
						</span>
						<span class="badge">
							<Clock size={16} />
							{city.estimatedTime}
						</span>
					</div>
					<div class="directions-steps">
						<p>{city.directions}</p>
						<p class="landmarks">Serving {city.name} neighborhoods near {landmarkList}.</p>
					</div>
					<div class="directions-actions">
						<a
							href={city.googleMapsDirectionsUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="btn btn-primary btn-md"
						>
							<MapPin size={16} />
							Open in Google Maps
						</a>
						<a href={companyInfo.phone.link} class="btn btn-outline btn-md">
							<Phone size={16} />
							Call Ahead
						</a>
					</div>
				</div>
				<div class="map-embed">
					<iframe
						src={`https://maps.google.com/maps?q=${encodeURIComponent(companyInfo.address.full)}&z=15&output=embed`}
						width="100%"
						height="340"
						style="border:0;"
						allowfullscreen=""
						loading="lazy"
						referrerpolicy="no-referrer-when-downgrade"
						title={`Map showing Scotia Performance Auto location from ${city.name}`}
					></iframe>
				</div>
			</div>
		</div>
	</section>

	<!-- Trust signals -->
	<section class="trust-section">
		<div class="container">
			<div class="trust-grid">
				<div class="trust-copy">
					<h2>Why {city.name} Drivers Choose Scotia Performance</h2>
					<ul class="trust-list">
						{#each trustPoints as point (point)}
							<li>
								<CheckCircle size={18} />
								{point}
							</li>
						{/each}
					</ul>
				</div>
				<div class="trust-stats">
					<div class="stat-card">
						<div class="stat-number">{companyInfo.reviews.ratingValue}★</div>
						<div class="stat-label">
							{companyInfo.reviews.reviewCount} Google Reviews
						</div>
					</div>
					<div class="stat-card">
						<div class="stat-number">10+</div>
						<div class="stat-label">Years Current Ownership</div>
					</div>
					<div class="stat-card">
						<div class="stat-number">{city.estimatedTime}</div>
						<div class="stat-label">from {city.name}</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- FAQ -->
	<section class="faq-section">
		<div class="container">
			<h2>{city.name} Auto Repair FAQ</h2>
			{#each faqs as faq (faq.q)}
				<details class="faq">
					<summary>{faq.q}</summary>
					<p>{faq.a}</p>
				</details>
			{/each}
		</div>
	</section>

	<!-- Bottom CTA -->
	<CallToAction
		title={`Ready to Book Your ${city.name} Auto Service?`}
		description={`Call us or stop by our Scotia shop. We serve ${city.name} drivers every day with honest repairs and fair pricing.`}
		buttonText="Call Now"
		noBorderRadius={true}
	/>
</div>

<style>
	.city-page {
		background-color: #f9fafb;
	}

	/* ── Hero ───────────────────────────────────────────── */
	.city-hero {
		background-color: var(--color-scotia-navy, #1e3a8a);
		color: #fff;
		padding: 4rem 0 3.5rem;
	}

	.hero-content {
		max-width: 780px;
	}

	.hero-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		background: rgba(255, 255, 255, 0.12);
		border: 1px solid rgba(255, 255, 255, 0.25);
		border-radius: 2rem;
		padding: 0.3rem 0.85rem;
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.03em;
		margin-bottom: 1.25rem;
	}

	.city-hero h1 {
		font-size: clamp(1.75rem, 4vw, 2.75rem);
		font-weight: 800;
		line-height: 1.15;
		margin-bottom: 0.75rem;
	}

	.hero-sub {
		font-size: 1.15rem;
		opacity: 0.88;
		margin-bottom: 1rem;
	}

	.hero-copy {
		font-size: 1rem;
		line-height: 1.7;
		opacity: 0.82;
		max-width: 680px;
		margin-bottom: 2rem;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.875rem;
		margin-bottom: 1.75rem;
	}

	.hero-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem;
		font-size: 0.875rem;
		opacity: 0.75;
	}

	.meta-item {
		display: flex;
		align-items: center;
		gap: 0.375rem;
	}

	/* ── Shared button styles ────────────────────────────── */
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		border-radius: 0.5rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.25s ease;
		white-space: nowrap;
		text-decoration: none;
		font-family: inherit;
		border: 2px solid transparent;
	}

	.btn-lg {
		padding: 0.875rem 1.75rem;
		font-size: 1rem;
	}

	.btn-md {
		padding: 0.625rem 1.25rem;
		font-size: 0.9375rem;
	}

	.btn-primary {
		background-color: #fff;
		color: var(--color-scotia-navy, #1e3a8a);
		border-color: #fff;
	}

	.btn-primary:hover {
		background-color: transparent;
		color: #fff;
	}

	.btn-outline {
		background: transparent;
		color: #fff;
		border-color: rgba(255, 255, 255, 0.6);
	}

	.btn-outline:hover {
		background-color: rgba(255, 255, 255, 0.12);
		border-color: #fff;
	}

	/* Inside non-hero sections, override button colours */
	.directions-actions .btn-primary,
	.trust-section .btn-primary {
		background-color: var(--color-scotia-navy, #1e3a8a);
		color: #fff;
		border-color: var(--color-scotia-navy, #1e3a8a);
	}

	.directions-actions .btn-primary:hover,
	.trust-section .btn-primary:hover {
		background-color: #1e40af;
	}

	.directions-actions .btn-outline,
	.trust-section .btn-outline {
		color: var(--color-scotia-navy, #1e3a8a);
		border-color: var(--color-scotia-navy, #1e3a8a);
	}

	.directions-actions .btn-outline:hover,
	.trust-section .btn-outline:hover {
		background-color: var(--color-scotia-navy, #1e3a8a);
		color: #fff;
	}

	/* ── Services ────────────────────────────────────────── */
	.services-section {
		padding: 4rem 0;
		background: #fff;
	}

	.services-section h2,
	.directions-section h2,
	.trust-section h2 {
		font-size: clamp(1.4rem, 3vw, 2rem);
		font-weight: 700;
		color: var(--color-scotia-navy, #1e3a8a);
		margin-bottom: 0.5rem;
	}

	.section-sub {
		font-size: 1rem;
		color: #6b7280;
		margin-bottom: 2.25rem;
		line-height: 1.6;
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: 1.5rem;
	}

	.service-card {
		background: #f9fafb;
		border: 1px solid #e5e7eb;
		border-radius: 0.75rem;
		padding: 1.75rem 1.5rem;
		text-decoration: none;
		color: inherit;
		transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.service-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 10px 24px rgba(30, 58, 138, 0.12);
		border-color: var(--color-scotia-navy, #1e3a8a);
	}

	.card-icon {
		width: 52px;
		height: 52px;
		border-radius: 0.625rem;
		background: rgba(30, 58, 138, 0.08);
		color: var(--color-scotia-navy, #1e3a8a);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 0.25rem;
	}

	.service-card h3 {
		font-size: 1.05rem;
		font-weight: 700;
		color: var(--color-scotia-navy, #1e3a8a);
	}

	.service-card p {
		font-size: 0.9rem;
		color: #6b7280;
		line-height: 1.5;
		flex: 1;
	}

	.card-link {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-scotia-navy, #1e3a8a);
		margin-top: 0.25rem;
	}

	/* ── Directions ──────────────────────────────────────── */
	.directions-section {
		padding: 4rem 0;
		background: #f9fafb;
	}

	.directions-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2.5rem;
	}

	@media (min-width: 768px) {
		.directions-grid {
			grid-template-columns: 1fr 1fr;
			align-items: start;
		}
	}

	.distance-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.625rem;
		margin-bottom: 1.25rem;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		background: rgba(30, 58, 138, 0.08);
		color: var(--color-scotia-navy, #1e3a8a);
		border: 1px solid rgba(30, 58, 138, 0.18);
		border-radius: 2rem;
		padding: 0.3rem 0.875rem;
		font-size: 0.875rem;
		font-weight: 600;
	}

	.directions-steps {
		background: #fff;
		border: 1px solid #e5e7eb;
		border-left: 4px solid var(--color-scotia-navy, #1e3a8a);
		border-radius: 0 0.5rem 0.5rem 0;
		padding: 1rem 1.25rem;
		margin-bottom: 1.5rem;
		line-height: 1.65;
		color: #374151;
		font-size: 0.9375rem;
	}

	.directions-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.map-embed {
		border-radius: 0.75rem;
		overflow: hidden;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
		border: 1px solid #e5e7eb;
	}

	/* ── FAQ ─────────────────────────────────────────────── */
	.faq-section {
		padding: 3rem 0;
	}

	.faq-section h2 {
		margin-bottom: 1rem;
		color: var(--color-scotia-navy, #1e3a8a);
	}

	.faq {
		border-bottom: 1px solid rgba(0, 0, 0, 0.12);
		padding-block: 0.75rem;
	}

	.faq summary {
		cursor: pointer;
		font-weight: 600;
		color: var(--color-scotia-navy, #1e3a8a);
	}

	.faq summary:focus-visible {
		outline: 2px solid var(--color-scotia-blue, #2563eb);
		outline-offset: 2px;
	}

	.faq p {
		margin-top: 0.75rem;
		line-height: 1.6;
	}

	.landmarks {
		margin-top: 0.75rem;
	}

	/* ── Trust ───────────────────────────────────────────── */
	.trust-section {
		padding: 4rem 0;
		background: #fff;
	}

	.trust-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 3rem;
	}

	@media (min-width: 768px) {
		.trust-grid {
			grid-template-columns: 1fr 1fr;
			align-items: center;
		}
	}

	.trust-list {
		list-style: none;
		padding: 0;
		margin: 1.25rem 0 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.trust-list li {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		font-size: 1rem;
		color: #374151;
	}

	.trust-list li :global(svg) {
		color: #16a34a;
		flex-shrink: 0;
	}

	.trust-stats {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
	}

	.stat-card {
		background: #f9fafb;
		border: 1px solid #e5e7eb;
		border-radius: 0.75rem;
		padding: 1.25rem 1rem;
		text-align: center;
	}

	.stat-number {
		font-size: 1.75rem;
		font-weight: 800;
		color: var(--color-scotia-navy, #1e3a8a);
		line-height: 1;
		margin-bottom: 0.375rem;
	}

	.stat-stars {
		display: flex;
		justify-content: center;
		gap: 2px;
		color: #f59e0b;
		margin-bottom: 0.375rem;
	}

	.stat-label {
		font-size: 0.8rem;
		color: #6b7280;
		line-height: 1.3;
	}

	/* ── Responsive ──────────────────────────────────────── */
	@media (max-width: 640px) {
		.city-hero {
			padding: 2.5rem 0 2rem;
		}

		.hero-actions {
			flex-direction: column;
		}

		.hero-actions .btn {
			width: 100%;
			justify-content: center;
		}

		.trust-stats {
			grid-template-columns: 1fr 1fr;
		}

		.stat-card:last-child {
			grid-column: span 2;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.service-card,
		.btn {
			transition: none;
		}

		.service-card:hover {
			transform: none;
		}
	}
</style>
