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
  lastModified?: string;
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
  /** Visible schedule. Saturday and Sunday are closed. There is no public email. */
  hours: {
    summary: 'Monday–Friday 8:00 AM–5:00 PM. Saturday closed. Sunday closed.'
  },
  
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
  description: 'Auto repair in Scotia, NY: brakes, oil changes, inspections, and performance tuning. Experienced mechanics at 24 Sacandaga Rd.',

  reviews: {
    ratingValue: 4.7,
    reviewCount: 41,
    // Street-address search. The old place URL pinned 34 5th Street, not this shop.
    url: 'https://www.google.com/maps/search/?api=1&query=24+Sacandaga+Rd,+Scotia,+NY+12302'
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
  { name: 'Rotterdam', state: 'New York' },
  { name: 'Glenville', state: 'New York' },
  { name: 'Amsterdam', state: 'New York' },
  { name: 'Ballston Spa', state: 'New York' },
  { name: 'Saratoga Springs', state: 'New York' }
];

// SEO data for different pages
export const seoData = {
  homepage: {
    title: `${companyInfo.shortName} | Auto Repair Scotia, NY`,
    description: `Auto repair in Scotia, NY: brakes, oil changes, inspections, and performance tuning. Experienced mechanics, honest pricing. Call ${companyInfo.phone.formatted}.`,
    keywords: 'auto repair Scotia NY, brake service Scotia NY, oil change Scotia NY, NYS inspection Scotia, performance tuning, car repair near me, VW repair, Subaru auto shop',
    canonicalUrl: `${companyInfo.website.baseUrl}/`,
    ogImage: '/images/scotia-performance-og.jpg'
  } as SEOData,
  
  services: {
    title: `Services | ${companyInfo.name}`,
    description: `Repair, maintenance, car AC, tires, and tuning at ${companyInfo.name} in Scotia. Call ${companyInfo.phone.formatted}.`,
    keywords: 'auto repair services, brake service, car AC repair, engine diagnostics, oil change, tire service, performance tuning',
    canonicalUrl: `${companyInfo.website.baseUrl}/services`,
    ogImage: '/images/services-og.jpg'
  } as SEOData,
  
  performance: {
    title: `Performance Tuning & Diagnostics Services | ${companyInfo.shortName}`,
    description: 'Professional performance tuning and diagnostics services in Scotia, NY. ECU tuning, engine modifications, turbo/supercharger installation, and custom performance builds.',
    keywords: 'performance tuning Scotia NY, performance diagnostics, ECU tuning, engine modification, turbo installation, custom performance',
    canonicalUrl: `${companyInfo.website.baseUrl}/performance`,
    ogImage: '/images/performance-og.jpg'
  } as SEOData,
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
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "00:00",
        "closes": "00:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "00:00",
        "closes": "00:00"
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
  { name: 'Auto Repair', path: '/services/repair' },
  { name: 'Maintenance', path: '/services/maintenance' },
  { name: 'Car AC Repair', path: '/services/ac-replacement' },
  { name: 'Tires & Wheels', path: '/services/tires-wheels' },
  { name: 'Performance & Tuning', path: '/services/performance' }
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

// Homepage: WebSite, the canonical business, and WebPage. No FAQPage.
export function generateAllStructuredData(pageSEO: SEOData) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      generateWebSiteSchema(),
      generateBusinessSchema(),
      generateWebPageSchema(pageSEO)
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