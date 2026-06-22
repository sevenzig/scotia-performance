<script lang="ts">
  import { companyInfo } from '$lib/data/companyInfo';

  const phoneDisplay = companyInfo.phone.formatted;
  const phoneLink = companyInfo.phone.link;

  // Common symptoms customers search for when their AC fails
  const symptoms = [
    'Warm air blowing from the vents',
    'Weak or reduced airflow',
    'Strange odors when the AC runs',
    'Unusual noises when the compressor engages',
    'Refrigerant leaks or puddles under the car'
  ];

  // AC services offered, mirroring the AutoRepair structured data
  const acServices = [
    'A/C system diagnostics and leak detection',
    'Refrigerant recharge and evacuation',
    'Compressor and condenser replacement',
    'Evaporator and expansion valve repair',
    'Cabin air filter replacement'
  ];
</script>

<section class="ac-services" id="ac-repair" aria-labelledby="ac-repair-heading">
  <div class="container">
    <h2 id="ac-repair-heading">Auto AC Repair in Scotia, NY</h2>
    <p class="section-subtitle">
      When the heat hits the Capital Region, a working air conditioner isn't a
      luxury. {companyInfo.name} provides professional automotive air conditioning
      repair, recharge, and replacement in Scotia, NY — serving Schenectady,
      Glenville, Rotterdam, and the surrounding area. Our ASE certified
      technicians diagnose the root cause and give you upfront pricing before any
      work begins.
    </p>

    <div class="ac-grid">
      <div class="ac-card">
        <h3>Signs your car's AC needs service</h3>
        <ul>
          {#each symptoms as symptom (symptom)}
            <li>{symptom}</li>
          {/each}
        </ul>
      </div>

      <div class="ac-card">
        <h3>Our AC repair &amp; recharge services</h3>
        <ul>
          {#each acServices as service (service)}
            <li>{service}</li>
          {/each}
        </ul>
      </div>
    </div>

    <p class="ac-note">
      Most simple refrigerant recharges are an affordable same-day fix, while
      larger repairs like compressor replacement come with a clear estimate first
      — no surprises. We back our work and treat your car like our own.
    </p>

    <div class="ac-actions">
      <a href={phoneLink} class="ac-button ac-button--primary">
        Call for AC Service: {phoneDisplay}
      </a>
      <a href="/services/repair#ac-climate-control" class="ac-button ac-button--secondary">
        Explore AC &amp; Climate Control Repair
      </a>
    </div>
  </div>
</section>

<style>
  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem;
  }

  .ac-services {
    padding: 4rem 0;
    background-color: #f8fafc;
  }

  .ac-services h2 {
    text-align: center;
    margin-bottom: 1rem;
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--color-scotia-navy);
  }

  .section-subtitle {
    text-align: center;
    margin: 0 auto 3rem;
    max-width: 760px;
    font-size: 1.125rem;
    line-height: 1.7;
    color: var(--color-scotia-slate);
  }

  .ac-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .ac-card {
    background-color: white;
    padding: 2rem;
    border-radius: 0.75rem;
    border: 1px solid #e5e7eb;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.08);
  }

  .ac-card h3 {
    color: var(--color-scotia-navy);
    margin-bottom: 1rem;
    font-size: 1.25rem;
    font-weight: 600;
  }

  .ac-card ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .ac-card li {
    position: relative;
    padding-left: 1.5rem;
    margin-bottom: 0.75rem;
    color: #374151;
    line-height: 1.6;
  }

  .ac-card li::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: var(--color-scotia-navy);
    font-weight: 700;
  }

  .ac-note {
    max-width: 760px;
    margin: 2rem auto 0;
    text-align: center;
    color: var(--color-scotia-slate);
    line-height: 1.7;
  }

  .ac-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
    margin-top: 2rem;
  }

  .ac-button {
    display: inline-block;
    padding: 0.875rem 1.75rem;
    border-radius: 0.5rem;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .ac-button--primary {
    background-color: var(--color-scotia-navy);
    color: white;
    border: 2px solid var(--color-scotia-navy);
  }

  .ac-button--secondary {
    background-color: white;
    color: var(--color-scotia-navy);
    border: 2px solid var(--color-scotia-navy);
  }

  .ac-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(30, 58, 138, 0.2);
  }

  @media (prefers-reduced-motion: reduce) {
    .ac-button {
      transition: none;
    }

    .ac-button:hover {
      transform: none;
    }
  }

  @media (max-width: 768px) {
    .ac-services {
      padding: 3rem 0;
    }

    .ac-services h2 {
      font-size: 2rem;
    }
  }
</style>
