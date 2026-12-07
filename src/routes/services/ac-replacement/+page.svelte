<script lang="ts">
  import HeroBanner from '$lib/components/HeroBanner.svelte';
  import CallToAction from '$lib/components/CallToAction.svelte';
  import JsonLd from '$lib/components/JsonLd.svelte';
  import { companyInfo, generateServiceSchema } from '$lib/data/companyInfo';
  import { repairServices } from '$lib/data/repairService';

  const path = '/services/ac-replacement';
  const canonicalUrl = `${companyInfo.website.baseUrl}${path}`;
  const ogImageUrl = `${companyInfo.website.baseUrl}/images/garage.jpg`;
  const title = 'AC Replacement & Repair in Scotia, NY | Scotia Performance Auto';
  const description = `Car AC not cold? ${companyInfo.shortName} repairs and replaces compressors, condensers, evaporators and refrigerant leaks in Scotia, NY. Call ${companyInfo.phone.formatted}.`;

  // Reuse the AC list already published on /services/repair
  const ac = repairServices.find((s) => s.id === 'ac-climate-control');
  const acServices = ac?.services ?? [];
  const symptoms = ac?.commonIssues ?? [];

  const faqs = [
    {
      q: 'Do you provide AC replacement services in Scotia, NY?',
      a: `Yes. ${companyInfo.name} repairs and replaces automotive AC components including compressors, condensers, evaporators, and refrigerant lines. Call ${companyInfo.phone.formatted} to schedule service.`
    },
    {
      q: "What are signs my car's AC needs repair?",
      a: 'Common signs include warm air from the vents, weak airflow, strange odors, unusual noises when the AC is on, or refrigerant leaks under the car.'
    },
    {
      q: 'Do I need a new compressor or is it a smaller problem?',
      a: 'It depends on the cause. A weak or warm AC can come from a leak, a failed clutch, a blocked condenser, or an electrical fault. We diagnose the system first so you only pay for the repair it actually needs.'
    },
    {
      q: 'What areas do you serve?',
      a: `We are located at ${companyInfo.address.full} and serve Scotia, Schenectady, Glenville, Rotterdam and the surrounding Capital Region.`
    }
  ];

  const serviceSchema = generateServiceSchema({
    name: 'Automotive AC Replacement & Repair',
    description: 'Automotive air conditioning diagnosis, repair, and replacement in Scotia, NY, including compressors, condensers, evaporators, and refrigerant leaks.',
    path,
    label: 'AC Replacement',
    serviceType: ['AC Replacement', 'AC Repair', 'Refrigerant Leak Repair', 'AC Compressor Replacement']
  });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonicalUrl} />

  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={ogImageUrl} />
  <meta property="og:url" content={canonicalUrl} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImageUrl} />
</svelte:head>

<JsonLd data={[serviceSchema, faqSchema]} />

<HeroBanner
  title="AC Replacement & Repair in Scotia, NY"
  subtitle="Get Your Car's AC Blowing Cold Again"
  description="Experienced technicians diagnose your AC system and repair or replace what has failed: compressor, condenser, evaporator, hoses, or refrigerant leaks."
  buttonText="Call for AC Service"
  buttonHref={companyInfo.phone.link}
  backgroundImage="/images/optimized/garage-xl.webp"
/>

<main class="ac-page">
  <section class="container ac-section">
    <h2>Signs Your Car's AC Needs Attention</h2>
    <ul class="ac-list">
      {#each symptoms as symptom}
        <li>{symptom}</li>
      {/each}
    </ul>
  </section>

  <section class="container ac-section">
    <h2>AC Services We Perform</h2>
    <ul class="ac-list ac-list--cols">
      {#each acServices as item}
        <li>{item}</li>
      {/each}
    </ul>
    <p>
      AC work is part of our full <a href="/services/repair">auto repair services</a>. We work on any make,
      model and year, with extra experience on VW and Subaru.
    </p>
  </section>

  <section class="container ac-section">
    <h2>AC Repair FAQ</h2>
    {#each faqs as faq}
      <details class="faq">
        <summary>{faq.q}</summary>
        <p>{faq.a}</p>
      </details>
    {/each}
  </section>

  <CallToAction
    title="Car AC Not Cold?"
    description="Call Scotia Performance Auto and we will diagnose your AC system and recommend the right fix."
    phone={companyInfo.phone.formatted}
    buttonText="Call Now"
  />
</main>

<style>
  .ac-section {
    padding-block: 2.5rem;
  }

  h2 {
    color: var(--color-scotia-navy);
    margin-block-end: 1rem;
  }

  .ac-list {
    list-style: disc;
    padding-inline-start: 1.25rem;
    display: grid;
    gap: 0.5rem;
  }

  @media (min-width: 768px) {
    .ac-list--cols {
      grid-template-columns: 1fr 1fr;
    }
  }

  .ac-section p {
    margin-block-start: 1rem;
    line-height: 1.6;
  }

  .ac-section a {
    color: var(--color-scotia-navy);
    text-decoration: underline;
  }

  .faq {
    border-block-end: 1px solid rgba(0, 0, 0, 0.12);
    padding-block: 0.75rem;
  }

  .faq summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--color-scotia-navy);
  }

  .faq summary:focus-visible {
    outline: 2px solid var(--color-scotia-blue);
    outline-offset: 2px;
  }
</style>
