/**
 * Service for generating JSON-LD Schema.org markup
 *
 * NAP/geo values are sourced from companyInfo so this service never drifts
 * from the rest of the site's structured data.
 */

import { companyInfo } from '$lib/data/companyInfo';

export class SchemaService {
  /**
   * Generate the base schema data for the auto repair shop
   * @returns JSON-LD schema data
   */
  static getBaseSchema() {
    return {
      "@context": "https://schema.org",
      "@type": "AutoRepair",
      "name": companyInfo.name,
      "url": companyInfo.website.baseUrl,
      "logo": `${companyInfo.website.baseUrl}/images/scotia-performance-logo.png`,
      "image": `${companyInfo.website.baseUrl}/images/garage.jpg`,
      "description": companyInfo.description,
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
      "telephone": companyInfo.phone.link.replace('tel:', ''),
      // Open Monday–Friday only. Closed days are omitted rather than
      // represented as 00:00–00:00, which reads as "open all day".
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "08:00",
          "closes": "17:00"
        }
      ],
      "priceRange": "$$"
    };
  }

  /**
   * Generate schema for a specific service
   * @param serviceData The service data
   * @returns JSON-LD schema data for the service
   */
  static getServiceSchema(serviceData: {
    name: string;
    description: string;
    url: string;
    image?: string;
  }) {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": serviceData.name,
      "name": serviceData.name,
      "description": serviceData.description,
      "url": serviceData.url,
      "provider": {
        "@type": "AutoRepair",
        "name": companyInfo.name,
        "url": companyInfo.website.baseUrl
      },
      "areaServed": {
        "@type": "GeoCircle",
        "geoMidpoint": {
          "@type": "GeoCoordinates",
          "latitude": companyInfo.address.coordinates.latitude,
          "longitude": companyInfo.address.coordinates.longitude
        },
        "geoRadius": "50000"
      },
      "image": serviceData.image || `${companyInfo.website.baseUrl}/images/garage.jpg`
    };
  }

  /**
   * Generate JSON-LD script tag content
   * @param data The schema data object
   * @returns JSON string for use in script tag
   */
  static generateSchemaScript(data: unknown) {
    return JSON.stringify(data);
  }
}

export default SchemaService;
