import { Globe, Cpu, Box, Layers, Gamepad2 } from 'lucide-react';

export const STUDIO_METRICS = [
  { value: '50+', label: 'Software & Web Apps' },
  { value: '120+', label: '3D & Unity Assets' },
  { value: '99.9%', label: 'System Uptime' },
  { value: '15+', label: 'Published Games' }
];

export const CORE_SERVICES = [
  {
    id: 'web',
    title: 'Web Development',
    icon: Globe,
    description:
      'Responsive web applications, SaaS dashboards, e-commerce platforms, and WebGL-enabled portals built with modern frameworks.',
    tags: ['React', 'Next.js', 'Bootstrap 5', 'Node.js']
  },
  {
    id: 'software',
    title: 'Software Development',
    icon: Cpu,
    description:
      'Custom ERP systems, API integrations, cloud backend architectures, and automated enterprise workflow tools.',
    tags: ['Python', 'C#', 'PostgreSQL', 'REST / GraphQL']
  },
  {
    id: '3d',
    title: '3D Development',
    icon: Box,
    description:
      'High-precision 3D modeling, PBR texturing, architectural visualization, product configurators, and rigging pipelines.',
    tags: ['Blender', 'Maya', 'Three.js', 'Substance Painter']
  },
  {
    id: 'unity',
    title: 'Unity Development',
    icon: Layers,
    description:
      'Real-time industrial simulations, AR/VR training modules, digital twins, and custom Unity editor tooling.',
    tags: ['Unity URP / HDRP', 'C#', 'ARCore / XR']
  },
  {
    id: 'game',
    title: 'Game Development',
    icon: Gamepad2,
    description:
      'Full-cycle 2D & 3D game production, multiplayer networking, level design, physics tuning, and store publishing.',
    tags: ['PC', 'Mobile', 'Console', 'Multiplayer', 'WebGL']
  }
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'krisaw-india',
    category: 'web',
    shortBadge: 'Industrial Web',
    fullBadge: 'B2B Industrial Web Platform',
    title: 'KRISAW — Post-Harvest Machinery Portal',
    client: 'Kreative Industries',
    timeline: '8 Weeks',
    domain: 'krisawindia.com',
    liveUrl: 'https://www.krisawindia.com/',
    image: '/images/portfolio/krisaw-india.png',
    featured: true,
    shortDesc: 'Global B2B agricultural machinery catalog, turnkey solutions hub, and multi-language export inquiry portal.',
    summary:
      'Built for an ISO 9001:2015 & CE certified agri-machinery manufacturer serving 20+ countries, showcasing modular seed cleaners, gravity separators, storage silos, and turnkey plant solutions.',
    recommendedService: 'Web Development',
    specs: [
      { label: 'Catalog Architecture', value: '5 Solution Hubs & Equipment Carousels' },
      { label: 'Localization & Reach', value: 'Multi-Language Support (20+ Countries)' },
      { label: 'Conversion Flows', value: 'Unit-Level Inquiry & After-Sales Support' },
      { label: 'Brand Credibility', value: 'ISO 9001:2015, CE & GMP Showcase' }
    ]
  },
  {
    id: 'dashing-loots',
    category: 'web',
    shortBadge: 'Deals / Cashback',
    fullBadge: 'Web Platform & Affiliate Engine',
    title: 'DashingLoots — Deals & Cashback Hub',
    client: 'DashingLoots India',
    timeline: '10 Weeks',
    domain: 'dashingloots.com',
    liveUrl: 'https://dashingloots.com/',
    image: '/images/portfolio/dashing-loots.png',
    featured: true,
    shortDesc: 'Real-time loot deal aggregator with Cashbackify order tracking, Kamai Link generator, and price comparison.',
    summary:
      'High-frequency deal discovery and UPI cashback platform aggregating curated price drops across Amazon, Flipkart, Myntra, Croma, and Ajio with live filtering and deal comparison.',
    recommendedService: 'Web Development',
    specs: [
      { label: 'Core Modules', value: 'Hot / Live / Loot Feeds & Store Filters' },
      { label: 'Cashback Engine', value: 'Cashbackify Tracker & Kamai Link Builder' },
      { label: 'UX Features', value: 'Dark/Light Toggle, Compare & Coupon Overlay' },
      { label: 'Engagement Scale', value: '180+ Active Deals & Telegram Alerts' }
    ]
  },
  {
    id: 'vr-factory-sim',
    category: '3d',
    shortBadge: 'Unity / 3D',
    fullBadge: 'Unity & 3D Development',
    title: 'Industrial VR Safety Simulator',
    client: 'HeavyMech Industries',
    timeline: '10 Weeks',
    image: 'https://placehold.co/800x500/141414/ecece7?text=Unity+HDRP+VR+Factory+Simulator',
    featured: true,
    shortDesc: 'Interactive Unity HDRP training environment with physics-based machinery assembly.',
    summary:
      'Interactive digital twin and hazardous equipment training simulator featuring realistic physics assembly, spatial audio cues, and automated trainee scoring.',
    recommendedService: 'Unity Development',
    specs: [
      { label: 'Engine & Pipeline', value: 'Unity 2022.3 LTS (HDRP) + C#' },
      { label: '3D Asset Tools', value: 'Blender, Substance Painter (4K PBR)' },
      { label: 'Target Hardware', value: 'Meta Quest 3 & Windows PC VR' },
      { label: 'Performance Metrics', value: 'Locked 90 FPS, < 180k Tris/Frame' }
    ]
  },
  {
    id: 'apex-drift',
    category: 'game',
    shortBadge: 'Game Dev',
    fullBadge: 'Game Development',
    title: 'Apex Drift: Tactical Racer',
    client: 'NexusForge Original IP',
    timeline: '6 Months',
    image: 'https://placehold.co/800x500/0a0a0a/ff3b00?text=Apex+Drift+3D+Multiplayer+Game',
    featured: true,
    shortDesc: 'Cross-platform multiplayer arcade racer built in Unity with custom shader pipelines.',
    summary:
      'Fast-paced multiplayer arcade racing title featuring custom arcade-sim vehicle physics, modular track builders, and cross-platform matchmaking.',
    recommendedService: 'Game Development',
    specs: [
      { label: 'Engine & Code', value: 'Unity URP, C# Job System' },
      { label: 'Multiplayer & Tools', value: 'Photon Fusion (Rollback Netcode)' },
      { label: 'Target Platforms', value: 'Windows PC, Android, iOS' },
      { label: 'Performance Metrics', value: '60 FPS Mobile / 144 FPS PC (<40ms Sync)' }
    ]
  },
  {
    id: 'palace-junga',
    category: 'web',
    shortBadge: 'Hospitality Web',
    fullBadge: 'Hospitality & Direct Booking Web App',
    title: 'The Palace Homestay Junga',
    client: 'The Palace Junga, Shimla',
    timeline: '6 Weeks',
    domain: 'palacejungashimla.com',
    liveUrl: 'https://www.palacejungashimla.com/',
    image: '/images/portfolio/palace-junga.png',
    featured: false,
    shortDesc: 'Heritage stay booking showcase with seasonal offer codes, curated gallery, and direct guest inquiry.',
    summary:
      'Luxury heritage property website located 22 km from Shimla featuring full-bleed rotating photography, room categories, promo-code offers, UPI payment details, and direct WhatsApp booking.',
    recommendedService: 'Web Development',
    specs: [
      { label: 'Showcase Flows', value: 'Rooms, Heritage, Dining & Event Bundles' },
      { label: 'Promotions', value: 'Offer Code Cards (ROYALCOUPLE, SHOOT2026)' },
      { label: 'Direct Conversion', value: 'Book-Direct CTA, Click-to-Call & WhatsApp' },
      { label: 'Management', value: 'Dedicated Admin Dashboard & Gallery CMS' }
    ]
  },
  {
    id: 'marvel-adventures',
    category: 'web',
    shortBadge: 'Travel & Camps',
    fullBadge: 'Experiential Travel & Camp Portal',
    title: 'Marvel Adventures — Camps & Tours',
    client: 'Marvel Adventures',
    timeline: '6 Weeks',
    domain: 'marveladventures.in',
    liveUrl: 'https://www.marveladventures.in/',
    image: '/images/portfolio/marvel-adventures.png',
    featured: false,
    shortDesc: 'Outdoor education and camp booking platform built for schools, families, and corporate teams.',
    summary:
      'Multi-program experiential travel website serving 30,000+ students and 50+ partner institutions with structured adventure camps, day excursions, safety info, and custom itinerary planning.',
    recommendedService: 'Web Development',
    specs: [
      { label: 'Program Catalog', value: '11 Service Tracks & Flagship Camp Page' },
      { label: 'UI Controls', value: 'Light/Dark Theme Switcher & Sticky Pill Nav' },
      { label: 'Trust Signals', value: 'Partner Institutions Showcase & Safety Info' },
      { label: 'Lead Capture', value: 'Custom Experience Planner & WhatsApp Sync' }
    ]
  },
  {
    id: 'archviz-configurator',
    category: '3d',
    shortBadge: '3D / WebGL',
    fullBadge: '3D & WebGL Development',
    title: '3D Modular Interior Configurator',
    client: 'Lumina Living',
    timeline: '6 Weeks',
    image: 'https://placehold.co/800x500/ecece7/0a0a0a?text=WebGL+3D+Product+Configurator',
    featured: false,
    shortDesc: 'Browser-based real-time 3D furniture and lighting configurator with instant material swapping.',
    summary:
      'Browser-based real-time 3D furniture and lighting configurator with instant material swapping, dynamic baked shadows, and direct cart checkout.',
    recommendedService: '3D Development',
    specs: [
      { label: 'Frontend / 3D Engine', value: 'Three.js, React, Draco Compression' },
      { label: '3D Pipeline Tools', value: 'Blender, KTX2 / Basis Universal' },
      { label: 'Target Deployment', value: 'Desktop & Mobile Web Browsers' },
      { label: 'Performance Metrics', value: '< 8 MB payload, +34% conversion lift' }
    ]
  }
];

export const TESTIMONIALS = [
  {
    initials: 'RM',
    name: 'Rohan Mehta',
    role: 'VP of Product, FinEdge Systems',
    quote:
      'Their software team delivered our custom web portal ahead of schedule, and their 3D configurator increased our customer conversion rate by 35%.'
  },
  {
    initials: 'ER',
    name: 'Elena Rostova',
    role: 'Creative Director, PixelForge Games',
    quote:
      'From low-poly environment assets to full Unity C# gameplay mechanics, their technical discipline made publishing our mobile title seamless.'
  },
  {
    initials: 'DC',
    name: 'David Chen',
    role: 'Operations Lead, AeroSim Labs',
    quote:
      'Having a single partner handle our backend APIs and our interactive 3D digital twin saved us months of vendor coordination.'
  }
];

export const LIBRARY_ASSETS = [
  {
    id: 'cyber-mech',
    category: 'character',
    name: 'Tactical Recon Mech (Rigged)',
    tris: '28,400 Tris',
    textures: '4K PBR (Albedo, Normal, ORM)',
    formats: '.FBX, .BLEND, .UNITYPACKAGE',
    rigged: 'Humanoid Skeleton + IK Controls',
    img: 'https://placehold.co/600x400/0a0a0a/f6f6f3?text=3D+Rigged+Recon+Mech'
  },
  {
    id: 'modular-warehouse',
    category: 'environment',
    name: 'Modular Industrial Warehouse Pack',
    tris: '1,200 – 8,500 Tris / Piece',
    textures: '4K PBR Trim Sheets + Decals',
    formats: '.FBX, .GLB, .UNITYPACKAGE',
    rigged: '45 Grid-Snapping Modular Pieces',
    img: 'https://placehold.co/600x400/141414/ecece7?text=Modular+Factory+Environment'
  },
  {
    id: 'cnc-machine',
    category: 'props',
    name: 'Automated CNC Milling Station',
    tris: '14,200 Tris',
    textures: '4K PBR + Emissive UI Screen',
    formats: '.FBX, .GLB, .BLEND',
    rigged: 'Animated Sliding Door & Spindle',
    img: 'https://placehold.co/600x400/0a0a0a/ff3b00?text=CNC+Industrial+Twin+Asset'
  },
  {
    id: 'interceptor-car',
    category: 'vehicles',
    name: 'GT-R Drift Interceptor',
    tris: '42,000 Tris (3 LOD Levels)',
    textures: '4K PBR Exterior & Cockpit',
    formats: '.FBX, .UNITYPACKAGE, .GLB',
    rigged: 'Separated Wheels, Calipers & Steering',
    img: 'https://placehold.co/600x400/ecece7/0a0a0a?text=3D+Drift+Vehicle+LODs'
  },
  {
    id: 'scifi-corridor',
    category: 'environment',
    name: 'Orbital Station Sci-Fi Corridor',
    tris: '19,600 Tris',
    textures: '4K PBR (Metallic/Roughness)',
    formats: '.FBX, .BLEND, .GLB',
    rigged: 'Animated Airlock Doors',
    img: 'https://placehold.co/600x400/1c1c1c/f6f6f3?text=Sci-Fi+Orbital+Corridor'
  },
  {
    id: 'drone-unit',
    category: 'props',
    name: 'Autonomous Survey Quad-Drone',
    tris: '9,800 Tris',
    textures: '4K PBR + Lens Shader',
    formats: '.FBX, .GLB, .UNITYPACKAGE',
    rigged: 'Animated Rotors & Gimbal Camera',
    img: 'https://placehold.co/600x400/27272a/ffffff?text=Autonomous+Survey+Drone'
  }
];
