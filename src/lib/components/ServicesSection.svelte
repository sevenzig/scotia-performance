<script lang="ts">
  import ServiceCard from './ServiceCard.svelte';
  import { Disc, Gauge, Settings, Cpu, Droplet, CircleDot } from '@lucide/svelte';

  // Services data
  const services = [
    {
      title: 'Brake Service',
      description: 'Complete brake system diagnostics, repair and replacement. Includes pads, rotors, calipers, and brake lines.',
      link: '/services/repair#brake-repair-service',
      icon: Disc
    },
    {
      title: 'Engine Repair',
      description: 'Comprehensive engine diagnostics and repair services. We handle everything from minor repairs to complete rebuilds.',
      link: '/services/repair#engine-repair-diagnostics',
      icon: Gauge
    },
    {
      title: 'Transmission Service',
      description: 'Transmission maintenance, fluid service, and repairs for all types of automatic and manual transmissions.',
      link: '/services/repair#transmission-repair',
      icon: Settings
    },
    {
      title: 'Performance Tuning',
      description: 'Engine tuning, ECU programming, performance diagnostics, and performance upgrades for maximum power and efficiency.',
      link: '/services/performance#electronics-tuning',
      icon: Cpu
    },
    {
      title: 'Oil Change',
      description: 'Regular oil changes using high-quality oils and filters. Includes multi-point inspection with every service.',
      link: '/services/maintenance#oil-change',
      icon: Droplet
    },
    {
      title: 'Tire Services',
      description: 'Tire sales, mounting, balancing, rotation, and repairs. We carry a wide selection of quality tires.',
      link: '/services/tires-wheels#performance-tires',
      icon: CircleDot
    }
  ];
</script>

<section class="services-section" id="services">
  <div class="container">
    <div class="section__header">
      <h2 class="section__title">Services We Offer</h2>
      <p class="section__subtitle">Our skilled technicians provide a wide range of automotive services using the latest technology and quality parts.</p>
    </div>
    
    <div class="services-grid">
      {#each services as service}
        <ServiceCard 
          title={service.title} 
          description={service.description} 
          link={service.link} 
          icon={service.icon} 
        />
      {/each}
    </div>
    
    <div class="services-cta">
      <a href="/services" class="btn btn-primary">View All Services</a>
    </div>
  </div>
</section>

<style lang="scss">
  @use '../../scss/core/mixins' as *;
  @use '../../scss/core/variables' as *;
  
  .services-section {
    padding: $spacing-8 0;
    background-color: $light-gray;
    
    @include md {
      padding: $spacing-10 0;
    }
  }
  
  .services-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: $spacing-4;
    margin-bottom: $spacing-6;
    
    @include sm {
      grid-template-columns: repeat(2, 1fr);
    }
    
    @include lg {
      grid-template-columns: repeat(3, 1fr);
    }
  }
  
  .services-cta {
    text-align: center;
    margin-top: $spacing-6;
  }
</style> 