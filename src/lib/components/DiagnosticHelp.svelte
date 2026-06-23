<script lang="ts">
  import SectionHeading from './SectionHeading.svelte';
  import Card from './Card.svelte';

  // Type definitions for diagnostic information
  type DiagnosticItem = 
    | { label: string; description: string }
    | { description: string };
  
  interface DiagnosticSection {
    title: string;
    items: DiagnosticItem[];
  }
  
  // Diagnostic information data - similar to services array in ServicesOffered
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
    <SectionHeading title="Helpful Diagnostic Information" />
    <div class="diagnostic-grid">
      {#each diagnosticInfo as section}
        <Card class="h-full">
          <h3 class="card-title">{section.title}</h3>
          <ul class="card-list">
            {#each section.items as item}
              <li>
                {'label' in item ? `${item.label}: ${item.description}` : item.description}
              </li>
            {/each}
          </ul>
        </Card>
      {/each}
    </div>
  </div>
</section>

<style>
  /* Diagnostic Help Section */
  .diagnostic-help {
    background-color: #f9fafb;
    padding: 3rem 0;
  }
  
  .diagnostic-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
  }
  
  .card-title {
    color: var(--color-scotia-navy);
    margin-bottom: 1rem;
    font-weight: 600;
    text-align: center;
  }
  
  .card-list {
    padding-left: 1.5rem;
    margin: 0;
  }
  
  .card-list li {
    margin-bottom: 0.5rem;
    line-height: 1.5;
  }
  
  .card-list li:last-child {
    margin-bottom: 0;
  }
  
  /* Responsive adjustments */
  @media (max-width: 768px) {
    .diagnostic-grid {
      grid-template-columns: 1fr;
    }
    
    .diagnostic-help {
      padding: 2rem 0;
    }
  }
</style> 