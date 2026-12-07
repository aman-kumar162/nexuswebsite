import { Globe, Cpu, Box, Layers, Gamepad2 } from 'lucide-react';

export const STUDIO_METRICS = [
  { value: '50+', label: 'Software & Web Apps', colorClass: 'text-info' },
  { value: '120+', label: '3D & Unity Assets', colorClass: 'text-primary' },
  { value: '99.9%', label: 'System Uptime', colorClass: 'text-success' },
  { value: '15+', label: 'Published Games', colorClass: 'text-warning' }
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
    id: 'logitrack-erp',
    category: 'web',
    shortBadge: 'Software / Web',
    fullBadge: 'Software & Web Development',
    title: 'LogiTrack Enterprise ERP',
    client: 'TransCore Logistics',
    timeline: '14 Weeks',
    image: 'https://placehold.co/800x500/1e293b/38bdf8?text=LogiTrack+Cloud+ERP+Dashboard',
    shortDesc: 'Multi-warehouse inventory, automated billing, and live fleet telemetry web platform.',
    summary:
      'End-to-end warehouse management, automated invoicing, and real-time GPS fleet telemetry portal built for 120+ concurrent dispatchers.',
    recommendedService: 'Software Development',
    specs: [
      { label: 'Frontend Stack', value: 'React, Bootstrap 5, WebSockets' },
      { label: 'Backend & Database', value: 'Node.js, PostgreSQL, Redis' },
      { label: 'Target Deployment', value: 'Docker + AWS ECS (99.98% SLA)' },
      { label: 'Performance Metrics', value: '15,000+ telemetry events/min (<45ms)' }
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
    image: 'https://placehold.co/800x500/1e1b4b/a78bfa?text=Unity+HDRP+VR+Factory+Simulator',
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
    image: 'https://placehold.co/800x500/064e3b/34d399?text=Apex+Drift+3D+Multiplayer+Game',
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
    id: 'archviz-configurator',
    category: '3d',
    shortBadge: '3D / WebGL',
    fullBadge: '3D & WebGL Development',
    title: '3D Modular Interior Configurator',
    client: 'Lumina Living',
    timeline: '6 Weeks',
    image: 'https://placehold.co/800x500/312e81/93c5fd?text=WebGL+3D+Product+Configurator',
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
    img: 'https://placehold.co/600x400/0f172a/38bdf8?text=3D+Rigged+Recon+Mech'
  },
  {
    id: 'modular-warehouse',
    category: 'environment',
    name: 'Modular Industrial Warehouse Pack',
    tris: '1,200 – 8,500 Tris / Piece',
    textures: '4K PBR Trim Sheets + Decals',
    formats: '.FBX, .GLB, .UNITYPACKAGE',
    rigged: '45 Grid-Snapping Modular Pieces',
    img: 'https://placehold.co/600x400/1e1b4b/818cf8?text=Modular+Factory+Environment'
  },
  {
    id: 'cnc-machine',
    category: 'props',
    name: 'Automated CNC Milling Station',
    tris: '14,200 Tris',
    textures: '4K PBR + Emissive UI Screen',
    formats: '.FBX, .GLB, .BLEND',
    rigged: 'Animated Sliding Door & Spindle',
    img: 'https://placehold.co/600x400/064e3b/34d399?text=CNC+Industrial+Twin+Asset'
  },
  {
    id: 'interceptor-car',
    category: 'vehicles',
    name: 'GT-R Drift Interceptor',
    tris: '42,000 Tris (3 LOD Levels)',
    textures: '4K PBR Exterior & Cockpit',
    formats: '.FBX, .UNITYPACKAGE, .GLB',
    rigged: 'Separated Wheels, Calipers & Steering',
    img: 'https://placehold.co/600x400/3f1d38/f472b6?text=3D+Drift+Vehicle+LODs'
  },
  {
    id: 'scifi-corridor',
    category: 'environment',
    name: 'Orbital Station Sci-Fi Corridor',
    tris: '19,600 Tris',
    textures: '4K PBR (Metallic/Roughness)',
    formats: '.FBX, .BLEND, .GLB',
    rigged: 'Animated Airlock Doors',
    img: 'https://placehold.co/600x400/1e293b/22d3ee?text=Sci-Fi+Orbital+Corridor'
  },
  {
    id: 'drone-unit',
    category: 'props',
    name: 'Autonomous Survey Quad-Drone',
    tris: '9,800 Tris',
    textures: '4K PBR + Lens Shader',
    formats: '.FBX, .GLB, .UNITYPACKAGE',
    rigged: 'Animated Rotors & Gimbal Camera',
    img: 'https://placehold.co/600x400/172554/60a5fa?text=Autonomous+Survey+Drone'
  }
];

