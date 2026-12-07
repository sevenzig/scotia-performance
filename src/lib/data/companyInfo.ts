/**
 * Company information for Scotia Performance Auto
 * This file serves as a single source of truth for company details
 * used throughout the application.
 */

import { businessHoursService } from '$lib/services/BusinessHoursService';

// Types for better TypeScript support
export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImage: string;
  lastModified: string;
}

export interface ServiceInfo {
  name: string;
  description: string;
  category: 'maintenance' | 'performance' | 'diagnostic';
}

export const companyInfo = {
  name: 'Scotia Performance Auto',
  shortName: 'Scotia Performance',
  address: {
    street: '24 Sacandaga Rd',
    city: 'Scotia',
    state: 'NY',
    zip: '12302',
    full: '24 Sacandaga Rd, Scotia, NY 12302',
    // Add coordinates for structured data
    coordinates: {
      latitude: 42.82889119837178,
      longitude: -73.96725658970267
    }
  },
  phone: {
    raw: '5182801698',
    formatted: '(518) 280-1698',
    link: 'tel:+15182801698'
  },
  email: 'info@scotiaauto.com',
  
  // Social media (add as available)
  social: {
    facebook: 'https://www.facebook.com/scotiaperformance',
    instagram: 'https://www.instagram.com/scotiaperformance',
    // twitter: 'https://twitter.com/scotiaperformance'
  },
  
  // Website info
  website: {
    domain: 'scotiaperformance.com',
    baseUrl: 'https://scotiaperformance.com'
  },
  
  // Business description
  description: 'Professional auto repair, AC replacement, and performance tuning in Scotia, NY. Experienced mechanics specializing in air conditioning repair, brake service, engine diagnostics, and custom tuning.',

  reviews: {
    ratingValue: 4.7,
    reviewCount: 41,
    // Google Maps place page (reviews tab)
    url: 'https://www.google.com/maps/place/Scotia+Performance/@42.8331651,-73.9587091,15z/data=!4m7!3m6!1s0x89de70f8a1cd47c7:0x3f46bd00a6a32810!8m2!3d42.8331651!4d-73.9587091!9m1!1b1'
  },
  
  // Use the business hours from the service
  getBusinessHours: () => businessHoursService.getBusinessHours(),
  getCurrentStatus: () => businessHoursService.getCurrentStatus(),
  
  // Get formatted hours for structured data
  getStructuredDataHours: () => {
    const hours = businessHoursService.getBusinessHours();
    // Convert to schema.org format (e.g., "Mo-Fr 08:00-17:00")
    return ['Mo-Fr 08:00-17:00']; // Adjust based on your actual hours
  }
};

// Service catalog based on your search console data
export const services: ServiceInfo[] = [
  {
    name: 'AC Repair & Replacement',
    description: 'Professional air conditioning system repair, replacement, and maintenance services',
    category: 'maintenance'
  },
  {
    name: 'Brake Service',
    description: 'Complete brake system diagnostics, repair and replacement including pads, rotors, and brake lines',
    category: 'maintenance'
  },
  {
    name: 'Performance Tuning',
    description: 'Professional ECU tuning and performance enhancement for maximum power and efficiency',
    category: 'performance'
  },
  {
    name: 'Engine Diagnostics',
    description: 'Computer diagnostics, troubleshooting, and repair for all engine issues',
    category: 'diagnostic'
  },
  {
    name: 'Transmission Service',
    description: 'Automatic and manual transmission repair, fluid services, and diagnostics',
    category: 'maintenance'
  },
  {
    name: 'VW & Subaru Specialist',
    description: 'Specialized repair services for Volkswagen and Subaru vehicles',
    category: 'maintenance'
  }
];

// Areas served for local SEO (based on your market area)
export const areasServed = [
  { name: 'Scotia', state: 'New York' },
  { name: 'Schenectady', state: 'New York' },
  { name: 'Amsterdam', state: 'New York' },
  { name: 'Ballston Spa', state: 'New York' },
  { name: 'Saratoga Springs', state: 'New York' }
];

// SEO data for different pages
export const seoData = {
  homepage: {
    title: `${companyInfo.shortName} | Auto Repair & AC Service Scotia, NY`,
    description: `Auto repair, AC replacement, and performance tuning in Scotia, NY. Experienced mechanics, honest pricing. Call ${companyInfo.phone.formatted}.`,
    keywords: 'auto repair Scotia NY, AC replacement Scotia NY, air conditioner repair Scotia, brake service, performance tuning, performance diagnostics, car repair near me, VW repair, Subaru auto shop',
    canonicalUrl: `${companyInfo.website.baseUrl}/`,
    ogImage: '/images/scotia-performance-og.jpg',
    lastModified: '2025-05-28'
  } as SEOData,
  
  services: {
    title: `Auto Repair Services | ${companyInfo.shortName} Scotia, NY`,
    description: `Auto repair services in Scotia, NY: brake service, AC repair, engine diagnostics, transmission service, and more. Experienced mechanics.`,
    keywords: 'auto repair services Scotia NY, brake service, AC repair, engine diagnostics, transmission service, oil change',
    canonicalUrl: `${companyInfo.website.baseUrl}/services`,
    ogImage: '/images/services-og.jpg',
    lastModified: '2025-05-28'
  } as SEOData,
  
  performance: {
    title: `Performance Tuning & Diagnostics Services | ${companyInfo.shortName}`,
    description: 'Professional performance tuning and diagnostics services in Scotia, NY. ECU tuning, engine modifications, turbo/supercharger installation, and custom performance builds.',
    keywords: 'performance tuning Scotia NY, performance diagnostics, ECU tuning, engine modification, turbo installation, custom performance',
    canonicalUrl: `${companyInfo.website.baseUrl}/performance`,
    ogImage: '/images/performance-og.jpg',
    lastModified: '2025-05-28'
  } as SEOData
};

// Structured data generators
// One canonical business node (#business) is published in full on the homepage.
// Every other page references it by @id instead of cloning NAP.
const base = companyInfo.website.baseUrl;
export const BUSINESS_ID = `${base}/#business`;
export const WEBSITE_ID = `${base}/#website`;
const SCHEMA_CONTEXT = "https://schema.org";

export function generateBusinessSchema() {
  return {
    "@type": "AutoRepair",
    "@id": BUSINESS_ID,
    "name": companyInfo.name,
    "alternateName": companyInfo.shortName,
    "url": base,
    "logo": `${base}/images/scotia-performance-logo.png`,
    "image": `${base}/images/garage.jpg`,
    "description": companyInfo.description,
    "telephone": companyInfo.phone.formatted,
    "email": companyInfo.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": companyInfo.address.street,
      "addressLocality": companyInfo.address.city,
      "addressRegion": companyInfo.address.state,
      "postalCode": companyInfo.address.zip,
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": companyInfo.address.coordinates.latitude,
      "longitude": companyInfo.address.coordinates.longitude
    },
    // Open Monday-Friday only; closed days omitted.
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      }
    ],
    "priceRange": "$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": companyInfo.reviews.ratingValue,
      "reviewCount": companyInfo.reviews.reviewCount,
      "bestRating": 5
    },
    "areaServed": areasServed.map(area => ({
      "@type": "City",
      "name": area.name,
      "containedInPlace": {
        "@type": "State",
        "name": area.state
      }
    })),
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Auto Repair Services",
      "itemListElement": services.map(service => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service.name,
          "description": service.description
        }
      }))
    },
    "sameAs": Object.values(companyInfo.social).filter(Boolean)
  };
}

export function generateWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    "url": base,
    "name": companyInfo.shortName,
    "publisher": { "@id": BUSINESS_ID },
    "inLanguage": "en-US"
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

// Home is always the first crumb; pass the remaining trail in order.
export function generateBreadcrumbSchema(trail: BreadcrumbItem[]) {
  const items = [{ name: 'Home', path: '/' }, ...trail];
  return {
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.name,
      "item": `${base}${item.path === '/' ? '/' : item.path}`
    }))
  };
}

interface WebPageOptions {
  url: string;
  name: string;
  description?: string;
  type?: 'WebPage' | 'AboutPage' | 'CollectionPage';
  dateModified?: string;
  mainEntity?: Record<string, unknown>;
}

function webPageNode({ url, name, description, type = 'WebPage', dateModified, mainEntity }: WebPageOptions) {
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    "url": url,
    "name": name,
    ...(description && { "description": description }),
    ...(dateModified && { "dateModified": dateModified }),
    "inLanguage": "en-US",
    "isPartOf": { "@id": WEBSITE_ID },
    "about": { "@id": BUSINESS_ID },
    ...(mainEntity && { "mainEntity": mainEntity })
  };
}

export function generateWebPageSchema(pageSEO: SEOData) {
  return webPageNode({
    url: pageSEO.canonicalUrl,
    name: pageSEO.title,
    description: pageSEO.description,
    dateModified: pageSEO.lastModified,
    mainEntity: { "@id": BUSINESS_ID }
  });
}

// Service category page: WebPage + Service (provider -> #business) + breadcrumb.
export function generateServiceSchema(service: {
  name: string;
  description: string;
  path: string;
  serviceType: string[];
  label: string;
}) {
  const url = `${base}${service.path}`;
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      webPageNode({ url, name: service.name, description: service.description }),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        "name": service.name,
        "description": service.description,
        "url": url,
        "provider": { "@id": BUSINESS_ID },
        "areaServed": {
          "@type": "Place",
          "name": "Scotia, NY and surrounding areas"
        },
        "serviceType": service.serviceType
      },
      generateBreadcrumbSchema([
        { name: 'Services', path: '/services' },
        { name: service.label, path: service.path }
      ])
    ]
  };
}

// City landing page: WebPage + Service area variant for that city; no cloned shop entity.
export function generateCityPageSchema(city: {
  name: string;
  seo: { title: string; description: string; canonicalUrl: string };
}) {
  const url = city.seo.canonicalUrl;
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      webPageNode({ url, name: city.seo.title, description: city.seo.description }),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        "name": `Auto repair in ${city.name}, NY`,
        "serviceType": "Auto Repair",
        "url": url,
        "provider": { "@id": BUSINESS_ID },
        "areaServed": {
          "@type": "City",
          "name": city.name,
          "containedInPlace": { "@type": "State", "name": "New York" }
        }
      },
      generateBreadcrumbSchema([{ name: `Auto Repair ${city.name}`, path: new URL(url).pathname }])
    ]
  };
}

// /services hub: CollectionPage + ItemList of the category pages.
export const serviceCategories = [
  { name: 'Performance & Tuning', path: '/services/performance' },
  { name: 'Auto Repair', path: '/services/repair' },
  { name: 'Maintenance', path: '/services/maintenance' },
  { name: 'Tires & Wheels', path: '/services/tires-wheels' }
];

export function generateServicesHubSchema() {
  const page = seoData.services;
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      webPageNode({
        url: page.canonicalUrl,
        name: page.title,
        description: page.description,
        type: 'CollectionPage',
        dateModified: page.lastModified
      }),
      {
        "@type": "ItemList",
        "name": "Auto repair service categories",
        "itemListElement": serviceCategories.map((c, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": c.name,
          "url": `${base}${c.path}`
        }))
      },
      generateBreadcrumbSchema([{ name: 'Services', path: '/services' }])
    ]
  };
}

export function generateFAQPageSchema(items: { q: string; a: string }[]) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    "mainEntity": items.map(({ q, a }) => ({
      "@type": "Question",
      "name": q,
      "acceptedAnswer": { "@type": "Answer", "text": a }
    }))
  };
}

export function generateAboutSchema(page: { title: string; description: string }) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      webPageNode({
        url: `${base}/about`,
        name: page.title,
        description: page.description,
        type: 'AboutPage',
        mainEntity: { "@id": BUSINESS_ID }
      }),
      generateBreadcrumbSchema([{ name: 'About', path: '/about' }])
    ]
  };
}

export function generateDirectionsSchema(page: { title: string; description: string; canonicalUrl: string }) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      webPageNode({ url: page.canonicalUrl, name: page.title, description: page.description }),
      generateBreadcrumbSchema([{ name: 'Directions', path: '/directions' }])
    ]
  };
}

// Enhanced FAQ schema based on search console data analysis
export function generateFAQSchema() {
  return {
    "@type": "FAQPage",
    "mainEntity": [
      // BIGGEST MISSED OPPORTUNITY: AC Services (423+ impressions, 0 clicks)
      {
        "@type": "Question",
        "name": "Do you provide AC replacement services in Scotia, NY?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Yes, ${companyInfo.name} provides professional AC replacement and air conditioning repair services in Scotia, NY. Our experienced technicians can diagnose and repair all types of automotive AC systems including compressors, condensers, evaporators, and refrigerant leaks. Call ${companyInfo.phone.formatted} to schedule service.`
        }
      },
      {
        "@type": "Question",
        "name": "How much does AC repair cost in Scotia, NY?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `AC repair costs vary depending on the issue. Simple refrigerant recharges typically cost $150-250, while major component replacements like compressors can range from $800-1500. At ${companyInfo.name}, we provide upfront pricing before any work begins. Call ${companyInfo.phone.formatted} for a quote.`
        }
      },
      {
        "@type": "Question", 
        "name": "What are signs my car's AC needs repair?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Common signs include: warm air blowing from vents, weak airflow, strange odors, unusual noises when AC is on, or refrigerant leaks under your car. If you notice any of these symptoms in the Scotia, NY area, our technicians can quickly diagnose the problem."
        }
      },
      
      // PERFORMANCE SERVICES (96+ impressions for "performance")  
      {
        "@type": "Question",
        "name": "What performance services do you offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `${companyInfo.name} specializes in performance tuning including ECU tuning, performance testing, turbo/supercharger installation, exhaust systems, intake modifications, and custom performance builds. We work on all makes and models with state-of-the-art diagnostic equipment for precise tuning.`
        }
      },
      {
        "@type": "Question",
        "name": "Do you have performance testing equipment for tuning?", 
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we have professional diagnostic and testing equipment for accurate performance analysis and tuning. Our testing services include baseline analysis, custom ECU tuning, and performance verification to ensure optimal power and reliability for your vehicle."
        }
      },
      {
        "@type": "Question",
        "name": "Can you tune Subaru and VW vehicles?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely! We specialize in European and Japanese performance tuning, including Subaru WRX/STI models and Volkswagen GTI/R vehicles. Our technicians have extensive experience with these platforms and use manufacturer-specific tuning software for optimal results."
        }
      },

      // GENERAL AUTO REPAIR SERVICES
      {
        "@type": "Question",
        "name": "What auto repair services do you offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer comprehensive auto repair services including brake service, engine diagnostics, transmission service, AC repair, oil changes, suspension work, tire service, state inspections, and electrical repairs. We also specialize in performance tuning and diagnostics services for enthusiasts."
        }
      },
      {
        "@type": "Question",
        "name": "Do you work on VW and Subaru vehicles?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our experienced technicians work on all makes and models including Volkswagen and Subaru vehicles. We have the specialized knowledge, diagnostic equipment, and tools needed for European and Japanese automotive repair and performance modifications."
        }
      },

      // LOCATION & HOURS
      {
        "@type": "Question",
        "name": "Where are you located in Scotia, NY?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `${companyInfo.name} is located at ${companyInfo.address.full}. We serve the greater Capital Region area including Schenectady, Amsterdam, Ballston Spa, and surrounding communities. Easy access from Route 5 and Interstate 890.`
        }
      },
      {
        "@type": "Question",
        "name": "What are your business hours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We're typically open Monday through Friday from 8:00 AM to 5:00 PM. For current hours and availability, please call ${companyInfo.phone.formatted} or check our website. We also offer emergency services for urgent repairs.`
        }
      },

      // COMMON AUTO REPAIR QUESTIONS
      {
        "@type": "Question",
        "name": "How often should I service my brakes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Brake pads typically need replacement every 25,000-70,000 miles depending on driving habits and vehicle type. We recommend brake inspections every 12,000 miles or during oil changes. Signs you need brake service include squealing, grinding noises, or a soft brake pedal."
        }
      },
      {
        "@type": "Question",
        "name": "What does a check engine light mean?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A check engine light indicates your vehicle's computer has detected an issue with the engine, transmission, or emissions system. Common causes include faulty oxygen sensors, catalytic converter issues, or loose gas caps. We offer professional diagnostic services to identify the exact problem."
        }
      },
      {
        "@type": "Question",
        "name": "How long does transmission service take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Basic transmission fluid changes typically take 1-2 hours, while major transmission repairs can take 1-3 days depending on the issue and parts availability. We provide accurate time estimates and keep you informed throughout the repair process."
        }
      },

      // APPOINTMENTS
      {
        "@type": "Question",
        "name": "Do I need an appointment for service?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `While we accept walk-ins for basic services, we recommend scheduling an appointment to ensure prompt service. Call ${companyInfo.phone.formatted} or visit our website to book your appointment. Emergency repairs are handled as quickly as possible.`
        }
      },

      // SPECIALIZATIONS
      {
        "@type": "Question",
        "name": "Can you work on modified or performance vehicles?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely! We specialize in modified and performance vehicles. Our technicians understand aftermarket parts, performance modifications, and tuning requirements. Whether you need maintenance on a tuned car or want to add performance modifications, we have the expertise."
        }
      },
      {
        "@type": "Question",
        "name": "Do you install aftermarket parts?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we install high-quality aftermarket performance parts including turbo systems, exhaust systems, suspension components, and engine modifications. We work with reputable brands and ensure proper installation for optimal performance and reliability."
        }
      }
    ]
  };
}

// Homepage: single @graph with WebSite, the canonical business, WebPage and FAQ.
// FAQPage has no Google rich result (retired May 2026); kept for AI/answer-engine citation.
export function generateAllStructuredData(pageSEO: SEOData) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      generateWebSiteSchema(),
      generateBusinessSchema(),
      generateWebPageSchema(pageSEO),
      generateFAQSchema()
    ]
  };
}

// Helper function to get SEO data by route
export function getSEOData(route: string): SEOData {
  switch (route) {
    case '/':
      return seoData.homepage;
    case '/services':
      return seoData.services;
    case '/performance':
      return seoData.performance;
    default:
      return seoData.homepage;
  }
}

export default companyInfo; 