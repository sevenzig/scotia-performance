import type { Component } from 'svelte';
import { Droplet, Disc, Settings2, CircleCheck, CircleDot, Droplets, Battery, Snowflake, Cpu, Search, Shield } from '@lucide/svelte';

export interface MaintenanceService {
    id: string;
    title: string;
    description: string;
    link: string;
    icon: Component;
    services: string[];
    interval?: string;
    estimatedTime?: string;
  }
  
  export const maintenanceServices: MaintenanceService[] = [
    {
      id: 'oil-change',
      title: 'Oil Change & Lubrication Services',
      description: 'Complete oil change services using premium oils and filters. Includes multi-point inspection, fluid top-offs, and maintenance recommendations.',
      link: '/services/maintenance/oil-change',
      icon: Droplet,
      services: [
        'Conventional oil change service',
        'Full synthetic oil change',
        'High-mileage oil formulations',
        'Premium oil filter replacement',
        'Fluid level checks and top-offs',
        'Multi-point safety inspection',
        'Oil life monitoring system reset',
        'Disposal of used oil and filters'
      ],
      interval: 'Every 3,000-7,500 miles',
      estimatedTime: '30-45 minutes'
    },
    {
      id: 'brake-maintenance',
      title: 'Brake System Maintenance & Repair',
      description: 'Comprehensive brake system services including pad replacement, rotor service, brake fluid changes, and complete brake system inspections.',
      link: '/services/maintenance/brake-maintenance',
      icon: Disc,
      services: [
        'Brake pad inspection and replacement',
        'Brake rotor resurfacing and replacement',
        'Brake fluid flush and replacement',
        'Brake line inspection and repair',
        'Caliper service and replacement',
        'Parking brake adjustment',
        'ABS system diagnostics',
        'Brake noise diagnosis and repair'
      ],
      interval: 'Every 25,000-50,000 miles',
      estimatedTime: '1-3 hours'
    },
    {
      id: 'scheduled-maintenance',
      title: 'Factory Scheduled Maintenance',
      description: 'Complete factory-recommended maintenance services following manufacturer specifications to maintain warranty coverage and optimal vehicle performance.',
      link: '/services/maintenance/scheduled-maintenance',
      icon: Settings2,
      services: [
        'Manufacturer-recommended service intervals',
        'Engine air filter replacement',
        'Cabin air filter replacement',
        'Spark plug replacement',
        'Transmission service',
        'Coolant system service',
        'Belt and hose inspection',
        'Battery and charging system test'
      ],
      interval: 'Per manufacturer schedule',
      estimatedTime: '2-4 hours'
    },
    {
      id: 'state-inspection',
      title: 'State Safety & Emissions Inspection',
      description: 'Official state safety and emissions inspections to ensure your vehicle meets all regulatory requirements for registration and road safety.',
      link: '/services/maintenance/state-inspection',
      icon: CircleCheck,
      services: [
        'Safety inspection checklist',
        'Emissions testing and certification',
        'Headlight and taillight inspection',
        'Horn and windshield wiper test',
        'Tire tread depth measurement',
        'Steering and suspension check',
        'Exhaust system inspection',
        'Official inspection sticker issuance'
      ],
      interval: 'Annually (varies by state)',
      estimatedTime: '30-60 minutes'
    },
    {
      id: 'wheel-alignment',
      title: 'Wheel Alignment & Tire Services',
      description: 'Precision wheel alignment services to ensure proper tire wear, optimal handling, and improved fuel economy. Complete tire services included.',
      link: '/services/maintenance/wheel-alignment',
      icon: CircleDot,
      services: [
        'Four-wheel computer alignment',
        'Tire rotation and balancing',
        'Tire pressure monitoring system service',
        'Tire tread depth inspection',
        'Wheel bearing inspection',
        'Suspension component check',
        'Steering system evaluation',
        'Road force balancing'
      ],
      interval: 'Every 12,000 miles or annually',
      estimatedTime: '1-2 hours'
    },
    {
      id: 'fluid-services',
      title: 'Automotive Fluid Services',
      description: 'Complete fluid maintenance including transmission, coolant, power steering, and differential services to keep all systems operating smoothly.',
      link: '/services/maintenance/fluid-services',
      icon: Droplets,
      services: [
        'Transmission fluid service',
        'Coolant flush and refill',
        'Power steering fluid service',
        'Differential fluid change',
        'Windshield washer fluid refill',
        'Air conditioning refrigerant service',
        'Hydraulic fluid services',
        'Fluid leak diagnosis and repair'
      ],
      interval: 'Varies by fluid type',
      estimatedTime: '1-2 hours'
    },
    {
      id: 'battery-electrical',
      title: 'Battery & Electrical System Service',
      description: 'Complete electrical system diagnostics, battery testing, alternator and starter service to ensure reliable vehicle operation.',
      link: '/services/maintenance/battery-electrical',
      icon: Battery,
      services: [
        'Battery load testing and replacement',
        'Alternator testing and service',
        'Starter motor diagnostics',
        'Charging system evaluation',
        'Electrical connection cleaning',
        'Fuse and relay inspection',
        'Lighting system check',
        'Computer system diagnostics'
      ],
      interval: 'As needed or every 3-5 years',
      estimatedTime: '30 minutes - 2 hours'
    },
    {
      id: 'air-conditioning',
      title: 'Air Conditioning System Service',
      description: 'Complete A/C system maintenance including refrigerant service, leak detection, and component replacement for optimal cooling performance.',
      link: '/services/maintenance/air-conditioning',
      icon: Snowflake,
      services: [
        'A/C system performance evaluation',
        'Refrigerant recovery and recharge',
        'Leak detection and repair',
        'Compressor service and replacement',
        'Evaporator and condenser service',
        'Cabin air filter replacement',
        'A/C belt inspection',
        'Climate control diagnostics'
      ],
      interval: 'Annually or as needed',
      estimatedTime: '1-3 hours'
    },
    {
      id: 'tire-services',
      title: 'Complete Tire Services',
      description: 'Full-service tire center offering tire sales, installation, repair, and maintenance services for all vehicle types and driving conditions.',
      link: '/services/maintenance/tire-services',
      icon: CircleDot,
      services: [
        'New tire sales and installation',
        'Tire rotation and balancing',
        'Flat tire repair and patching',
        'Tire pressure monitoring system reset',
        'Seasonal tire changeovers',
        'Tire storage services',
        'Wheel refinishing',
        'Custom wheel and tire packages'
      ],
      interval: 'As needed',
      estimatedTime: '30 minutes - 2 hours'
    },
    {
      id: 'diagnostics',
      title: 'Computer Diagnostics & Check Engine Light',
      description: 'Advanced computer diagnostics to identify and resolve check engine lights, performance issues, and electronic system problems.',
      link: '/services/maintenance/diagnostics',
      icon: Cpu,
      services: [
        'Check engine light diagnosis',
        'Computer system scanning',
        'Trouble code interpretation',
        'Performance issue diagnosis',
        'Emissions system diagnosis',
        'Network communication testing',
        'Module programming and updates',
        'Diagnostic report generation'
      ],
      interval: 'As needed',
      estimatedTime: '1-2 hours'
    },
    {
      id: 'pre-purchase-inspection',
      title: 'Pre-Purchase Vehicle Inspection',
      description: 'Comprehensive inspection service for used vehicle purchases to identify potential issues and provide peace of mind before buying.',
      link: '/services/maintenance/pre-purchase-inspection',
      icon: Search,
      services: [
        'Complete vehicle history review',
        'Engine and transmission inspection',
        'Brake and suspension evaluation',
        'Electrical system testing',
        'Fluid condition assessment',
        'Tire and wheel inspection',
        'Interior and exterior evaluation',
        'Detailed written report'
      ],
      interval: 'Before vehicle purchase',
      estimatedTime: '2-3 hours'
    },
    {
      id: 'preventive-maintenance',
      title: 'Preventive Maintenance Programs',
      description: 'Customized preventive maintenance programs designed to extend vehicle life, prevent breakdowns, and maintain optimal performance.',
      link: '/services/maintenance/preventive-maintenance',
      icon: Shield,
      services: [
        'Custom maintenance scheduling',
        'Service reminder notifications',
        'Comprehensive vehicle inspections',
        'Wear item replacement',
        'Fluid condition monitoring',
        'Performance optimization',
        'Cost-effective maintenance planning',
        'Vehicle history tracking'
      ],
      interval: 'Ongoing program',
      estimatedTime: 'Varies by service'
    }
  ];
  
  // Featured maintenance services for quick access
  export const featuredMaintenanceServices = [
    {
      title: 'Oil Change & Multi-Point Inspection',
      description: 'Quick and comprehensive oil change service with complimentary multi-point safety inspection.',
      icon: Droplet,
      link: '#oil-change'
    },
    {
      title: 'Brake Service & Safety',
      description: 'Complete brake system inspection, maintenance, and repair services for optimal stopping power.',
      icon: Disc,
      link: '#brake-maintenance'
    },
    {
      title: 'State Inspection Services',
      description: 'Official state safety and emissions inspections to keep your vehicle legally compliant.',
      icon: CircleCheck,
      link: '#state-inspection'
    },
    {
      title: 'Wheel Alignment & Tire Care',
      description: 'Precision alignment services and complete tire care to maximize tire life and vehicle safety.',
      icon: CircleDot,
      link: '#wheel-alignment'
    }
  ];
  
  // Common maintenance intervals and recommendations
  export const maintenanceIntervals = {
    'Every 3,000-5,000 miles': [
      'Oil and filter change (conventional oil)',
      'Tire rotation',
      'Multi-point inspection'
    ],
    'Every 6,000-7,500 miles': [
      'Oil and filter change (synthetic oil)',
      'Battery test',
      'Fluid level checks'
    ],
    'Every 12,000 miles': [
      'Air filter replacement',
      'Cabin air filter replacement',
      'Wheel alignment check'
    ],
    'Every 15,000-30,000 miles': [
      'Transmission service',
      'Brake fluid replacement',
      'Coolant service'
    ],
    'Every 30,000-60,000 miles': [
      'Spark plug replacement',
      'Fuel filter replacement',
      'Major service inspection'
    ],
    'Annually': [
      'State inspection',
      'A/C system check',
      'Comprehensive vehicle inspection'
    ]
  };