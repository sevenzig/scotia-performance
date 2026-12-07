<script lang="ts">
  import { companyInfo } from '$lib/data/companyInfo';

  type DiagnosticItem =
    | { label: string; description: string }
    | { description: string };

  interface DiagnosticSection {
    title: string;
    items: DiagnosticItem[];
  }

  const diagnosticInfo: DiagnosticSection[] = [
    {
      title: "Vehicle Details",
      items: [
        { label: "Essential", description: "Make, model, and year" },
        { label: "Optional", description: "Current mileage reading" }
      ]
    },
    {
      title: "Issue Description",
      items: [
        { description: "Detailed description of symptoms" },
        { description: "Timeline of when issues began" },
        { description: "Frequency of occurrence" },
        { description: "Warning indicators (lights/sounds)" }
      ]
    },
    {
      title: "Operating Conditions",
      items: [
        { description: "Engine temperature state" },
        { description: "Driving environment (city/highway)" },
        { description: "Weather conditions during issues" },
        { description: "Vehicle speed during occurrence" }
      ]
    },
    {
      title: "Maintenance Background",
      items: [
        { description: "Recent repair history" },
        { description: "Regular maintenance records" },
        { description: "Previous related issues" }
      ]
    }
  ];
</script>

<section class="diagnostic-help">
  <div class="container">
    <div class="split">

      <div class="left-col">
        <h2>What to have ready before you call</h2>
        <p>The more you can tell us upfront, the faster we can diagnose your vehicle — no back-and-forth, no wasted trips.</p>
        <a href={companyInfo.phone.link} class="cta-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.14 1.2 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
          </svg>
          {companyInfo.phone.formatted}
        </a>
      </div>

      <div class="right-col">
        <div class="card-grid">
          {#each diagnosticInfo as section}
            <div class="card">
              <h3 class="card-title">
                <span class="dot" aria-hidden="true"></span>
                {section.title}
              </h3>
              <ul class="card-list">
                {#each section.items as item}
                  <li>
                    {#if 'label' in item}
                      <span class="item-label">{item.label}</span>{item.description}
                    {:else}
                      {item.description}
                    {/if}
                  </li>
                {/each}
              </ul>
            </div>
          {/each}
        </div>
      </div>

    </div>
  </div>
</section>

<style>
  .diagnostic-help {
    background-color: var(--color-scotia-navy);
    padding-block: 3.5rem;
  }

  @media (min-width: 768px) {
    .diagnostic-help {
      padding-block: 5rem;
    }
  }

  /* ── Split layout ──────────────────────────────────── */
  .split {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  @media (min-width: 768px) {
    .split {
      grid-template-columns: 1fr 1.65fr;
      gap: 4rem;
      align-items: center;
    }
  }

  /* ── Left column ───────────────────────────────────── */
  .left-col h2 {
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 700;
    color: #ffffff;
    line-height: 1.2;
    text-wrap: balance;
    margin-block-end: 1rem;
  }

  .left-col p {
    color: rgba(255, 255, 255, 0.65);
    font-size: 0.9375rem;
    line-height: 1.65;
    margin-block-end: 1.75rem;
    max-width: 38ch;
  }

  .cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #ffffff;
    color: var(--color-scotia-navy);
    font-weight: 700;
    font-size: 0.9375rem;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.2s, color 0.2s;
  }

  .cta-btn:hover {
    background: var(--color-scotia-light, #f5f7fa);
    color: var(--color-scotia-navy);
  }

  /* ── Right column grid ─────────────────────────────── */
  .card-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  @media (min-width: 480px) {
    .card-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  /* ── Cards ─────────────────────────────────────────── */
  .card {
    background: #ffffff;
    border-radius: 8px;
    padding: 1.25rem;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25), 0 2px 6px rgba(0, 0, 0, 0.15);
  }

  .card-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--color-scotia-navy);
    margin-block-end: 0.75rem;
  }

  .dot {
    flex-shrink: 0;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-scotia-blue);
  }

  /* ── Checklist ─────────────────────────────────────── */
  .card-list {
    padding: 0;
    margin: 0;
    color: var(--color-scotia-slate);
    font-size: 0.8125rem;
  }

  .card-list li {
    position: relative;
    padding-inline-start: 1.25rem;
    margin-block-end: 0.4rem;
    line-height: 1.5;
  }

  .card-list li:last-child {
    margin-block-end: 0;
  }

  .card-list li::before {
    content: "✓";
    position: absolute;
    inset-inline-start: 0;
    color: var(--color-scotia-blue);
    font-weight: 700;
  }

  /* ── Badge ─────────────────────────────────────────── */
  .item-label {
    font-size: 0.6rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-scotia-blue);
    background-color: color-mix(in srgb, var(--color-scotia-blue) 10%, transparent);
    padding: 0.1rem 0.35rem;
    border-radius: 3px;
    margin-inline-end: 0.35rem;
  }
</style>
