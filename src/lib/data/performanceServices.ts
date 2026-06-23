import type { Component } from 'svelte';
import { Disc, Thermometer, Cog, Cpu, Wrench, Gauge, Wind, Zap, Fuel, Joystick, Waves, Crosshair, CircleDot } from '@lucide/svelte';

export interface PerformanceService {
  id: string;
  title: string;
  description: string;
  link: string;
  icon: Component;
  services: string[];
}

export const performanceServices: PerformanceService[] = [
  {
    id: 'braking-systems',
    title: 'High-Performance Braking Systems',
    description: 'Upgrade your vehicle\'s stopping power with professional brake system enhancements including big brake kits, performance pads, upgraded rotors, stainless steel brake lines, and high-temperature brake fluids.',
    link: '/services/performance/braking-systems',
    icon: Disc,
    services: [
      'Big brake kit installation and upgrades',
      'Performance brake pad selection and installation',
      'Slotted and drilled rotor upgrades',
      'Stainless steel brake line installation',
      'High-temperature brake fluid service',
      'Brake cooling duct installation',
      'Custom brake system design for track use'
    ]
  },
  {
    id: 'cooling-thermal',
    title: 'Cooling & Thermal Management',
    description: 'Comprehensive cooling system upgrades to manage heat under performance conditions including radiator upgrades, intercoolers, oil coolers, and advanced thermal management solutions.',
    link: '/services/performance/cooling-thermal',
    icon: Thermometer,
    services: [
      'High-performance radiator upgrades',
      'Intercooler installation and upgrades',
      'Engine and transmission oil coolers',
      'Electric cooling fan conversions',
      'Coolant system flushes and upgrades',
      'Thermostat and water pump upgrades',
      'Heat exchanger installations'
    ]
  },
  {
    id: 'drivetrain-transmission',
    title: 'Drivetrain & Transmission Performance',
    description: 'Strengthen your drivetrain with performance clutches, limited slip differentials, transmission upgrades, and driveline components designed to handle increased power output.',
    link: '/services/performance/drivetrain-transmission',
    icon: Cog,
    services: [
      'Performance clutch kit installation',
      'Limited slip differential upgrades',
      'Transmission rebuild and upgrades',
      'Driveshaft and axle upgrades',
      'Short shifter installations',
      'Flywheel lightening and upgrades',
      'CV joint and half-shaft upgrades'
    ]
  },
  {
    id: 'electronics-tuning',
    title: 'Electronics & Engine Tuning',
    description: 'Professional ECU tuning, standalone engine management, and electronic performance modifications to optimize power delivery, fuel economy, and engine characteristics.',
    link: '/services/performance/electronics-tuning',
    icon: Cpu,
    services: [
      'ECU remapping and flash tuning',
      'Standalone engine management systems',
      'Performance tuning and optimization',
      'Performance chip installations',
      'Wideband O2 sensor installations',
      'Data logging and analysis',
      'Custom tuning for modifications'
    ]
  },
  {
    id: 'engine-building',
    title: 'Custom Engine Building',
    description: 'Professional engine building services from mild street builds to full race engines. Precision machining, component selection, and assembly for maximum performance and reliability.',
    link: '/services/performance/engine-building',
    icon: Wrench,
    services: [
      'Short block and long block assembly',
      'Forged piston and connecting rod upgrades',
      'Cylinder head porting and polishing',
      'Performance camshaft selection',
      'Engine blueprinting and balancing',
      'Crankshaft machining and upgrades',
      'Custom engine builds for any application'
    ]
  },
  {
    id: 'engine-performance',
    title: 'Engine Performance Upgrades',
    description: 'Bolt-on engine modifications including cold air intakes, exhaust systems, headers, and performance accessories to increase horsepower and torque output.',
    link: '/services/performance/engine-performance',
    icon: Gauge,
    services: [
      'Cold air intake systems',
      'Performance exhaust system installation',
      'Headers and downpipe upgrades',
      'Throttle body and intake manifold upgrades',
      'Performance air filter installations',
      'Exhaust system design and fabrication',
      'Engine breathing modifications'
    ]
  },
  {
    id: 'exterior-aerodynamics',
    title: 'Exterior & Aerodynamic Enhancements',
    description: 'Aerodynamic body modifications, splitters, wings, and exterior performance upgrades designed to improve downforce, reduce drag, and enhance vehicle stability.',
    link: '/services/performance/exterior-aerodynamics',
    icon: Wind,
    services: [
      'Front splitter and air dam installation',
      'Rear wing and spoiler mounting',
      'Side skirt and diffuser installation',
      'Hood venting and air extraction',
      'Body kit installation and fitting',
      'Wind tunnel testing and analysis',
      'Custom aerodynamic component fabrication'
    ]
  },
  {
    id: 'forced-induction',
    title: 'Forced Induction Systems',
    description: 'Turbocharger and supercharger installations, upgrades, and tuning. Complete forced induction solutions from bolt-on kits to custom turbo systems.',
    link: '/services/performance/forced-induction',
    icon: Zap,
    services: [
      'Turbocharger installation and upgrades',
      'Supercharger system installation',
      'Intercooler piping and installation',
      'Wastegate and blow-off valve setup',
      'Boost controller installation',
      'Custom turbo manifold fabrication',
      'Forced induction tuning and optimization'
    ]
  },
  {
    id: 'fuel-delivery',
    title: 'Fuel Delivery System Upgrades',
    description: 'High-flow fuel system components including performance fuel pumps, injectors, fuel rails, and complete fuel system upgrades for increased power applications.',
    link: '/services/performance/fuel-delivery',
    icon: Fuel,
    services: [
      'High-flow fuel pump installations',
      'Performance fuel injector upgrades',
      'Fuel rail and regulator upgrades',
      'Fuel line and fitting upgrades',
      'E85 conversion and flex fuel tuning',
      'Fuel system pressure testing',
      'Racing fuel cell installations'
    ]
  },
  {
    id: 'interior-performance',
    title: 'Interior Performance Modifications',
    description: 'Performance-oriented interior upgrades including racing seats, roll cages, gauges, and safety equipment for street and track applications.',
    link: '/services/performance/interior-performance',
    icon: Joystick,
    services: [
      'Racing seat installation and mounting',
      'Roll cage design and installation',
      'Performance gauge cluster upgrades',
      'Racing harness and safety equipment',
      'Steering wheel and quick-release hubs',
      'Interior weight reduction modifications',
      'Custom dashboard and console work'
    ]
  },
  {
    id: 'suspension-handling',
    title: 'Suspension & Handling Upgrades',
    description: 'Complete suspension system upgrades including coilovers, sway bars, strut braces, and alignment services to improve handling, cornering, and overall vehicle dynamics.',
    link: '/services/performance/suspension-handling',
    icon: Waves,
    services: [
      'Coilover suspension installation',
      'Sway bar and anti-roll bar upgrades',
      'Strut tower brace installation',
      'Lowering spring installations',
      'Shock and strut upgrades',
      'Performance alignment services',
      'Bushings and suspension component upgrades'
    ]
  },
  {
    id: 'vehicle-specific-tuning',
    title: 'Vehicle-Specific Performance Tuning',
    description: 'Specialized tuning and modifications tailored to specific vehicle platforms, leveraging manufacturer-specific knowledge and proven modification packages.',
    link: '/services/performance/vehicle-specific-tuning',
    icon: Crosshair,
    services: [
      'BMW N54/N55 turbo upgrades',
      'Subaru EJ/FA engine modifications',
      'Honda K-series performance builds',
      'LS engine swap and tuning',
      'Ford Coyote performance packages',
      'Nissan VQ and SR tuning',
      'Platform-specific turbo kits'
    ]
  },
  {
    id: 'wheels-tires',
    title: 'Performance Wheels & Tires',
    description: 'High-performance wheel and tire packages, including lightweight forged wheels, performance tires, and complete wheel/tire/suspension packages for optimal performance.',
    link: '/services/performance/wheels-tires',
    icon: CircleDot,
    services: [
      'Lightweight forged wheel installations',
      'Performance tire selection and mounting',
      'Track day wheel and tire packages',
      'Custom wheel offset and sizing',
      'Tire pressure monitoring systems',
      'Wheel alignment and balancing',
      'Seasonal tire storage and swaps'
    ]
  }
];

// Featured performance services for the cards section
export const featuredServices = [
  {
    title: 'ECU Tuning & Engine Management',
    description: 'Professional ECU tuning and standalone engine management systems for optimal power delivery and engine characteristics.',
    icon: Cpu,
    link: '#electronics-tuning'
  },
  {
    title: 'Suspension & Handling',
    description: 'Complete suspension upgrades including coilovers, sway bars, and alignment services for improved cornering and dynamics.',
    icon: Waves,
    link: '#suspension-handling'
  },
  {
    title: 'High-Performance Braking',
    description: 'Upgrade your stopping power with big brake kits, performance pads, and professional brake system enhancements.',
    icon: Disc,
    link: '#braking-systems'
  },
  {
    title: 'Custom Engine Building',
    description: 'From mild street builds to full race engines, we deliver precision machining and assembly for maximum performance.',
    icon: Wrench,
    link: '#engine-building'
  }
]; 