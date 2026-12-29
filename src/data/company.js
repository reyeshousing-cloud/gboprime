export const COMPANY = {
  name: 'GBO PRIME CONSTRUCTION',
  shortName: 'GBO Prime',
  tagline: 'Building Excellence. Delivering Quality.',
  managingDirector: 'Engr. Godwin Bongotons Oliver',
  managingDirectorTitle: 'Managing Director',
  rcNumber: 'RC: 9782856',
  phones: [
    { display: '07032136803', href: 'tel:+2347032136803' },
    { display: '09076390693', href: 'tel:+2349076390693' },
  ],
  whatsappUrl: 'https://wa.me/2347032136803',
  email: 'info@gboprimeconstruction.com',
  emailHref: 'mailto:info@gboprimeconstruction.com',
  website: 'www.gboprimeconstruction.com',
  addressLine1: 'No. 1 Richard Ebulu Close,',
  addressLine2: 'Off Ibiira Road, Karu Site,',
  addressLine3: 'Abuja, Nigeria.',
  fullAddress: 'No. 1 Richard Ebulu Close, Off Ibiira Road, Karu Site, Abuja, Nigeria.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=No.+1+Richard+Ebulu+Close+Off+Ibiira+Road+Karu+Site+Abuja+Nigeria',
  copyright: '© 2026 GBO Prime Construction. All Rights Reserved.',
};

export const IMAGES = {
  heroVilla: '/src/assets/images/hero_modern_villa_1798546565252.jpg',
  structuralWorks: '/src/assets/images/service_structural_works_1798546565933.jpg',
  roadConstruction: '/src/assets/images/service_road_construction_1798546566103.jpg',
  civilBridge: '/src/assets/images/service_civil_bridge_1798546566047.jpg',
  drainageStormwater: '/src/assets/images/service_drainage_stormwater_1798546566597.jpg',
  renovationBuilding: '/src/assets/images/service_renovation_building_1798546567438.jpg',
  referenceBanner: '/assets/aistudio/Photo_from_Te_Amo_Agency__7__1a76bf5e.jpg',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Our Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

export const SERVICES = [
  {
    id: 'building-construction',
    number: '01',
    title: 'Building Construction & Structural Works',
    shortDesc:
      'Professional building construction and structural engineering solutions for residential, commercial, and industrial projects.',
    image: IMAGES.structuralWorks,
    imageAlt: 'Multi-story reinforced concrete building frame with tower crane under construction',
    icon: 'Building2',
    highlights: [
      'Substructure, foundation, and reinforced concrete framing',
      'Residential, commercial, and industrial building erection',
      'Structural steel fabrication, slab works, and masonry',
      'Quality-controlled finishes aligned with engineering drawings',
    ],
  },
  {
    id: 'civil-engineering',
    number: '02',
    title: 'Civil Engineering & Infrastructure',
    shortDesc:
      'Reliable civil engineering and infrastructure development services designed for quality, durability, and functionality.',
    image: IMAGES.civilBridge,
    imageAlt: 'Elevated reinforced concrete highway bridge viaduct stretching across clear sky',
    icon: 'Landmark',
    highlights: [
      'Bridges, culverts, and highway corridor support works',
      'Earthworks, grading, and site stabilization',
      'Public and private sector infrastructure delivery',
      'Durable structural engineering built for long-term service',
    ],
  },
  {
    id: 'road-construction',
    number: '03',
    title: 'Road Construction & Rehabilitation',
    shortDesc:
      'Road construction, reconstruction, rehabilitation, and related infrastructure improvement services.',
    image: IMAGES.roadConstruction,
    imageAlt: 'Steel drum road roller compacting freshly laid asphalt highway',
    icon: 'Route',
    highlights: [
      'Asphalt paving, surface dressing, and rigid pavement construction',
      'Base preparation, compaction, and carriageway rehabilitation',
      'Access roads, estate road networks, and curb installation',
      'Safety-conscious traffic management during execution',
    ],
  },
  {
    id: 'drainage-stormwater',
    number: '04',
    title: 'Drainage & Stormwater Management',
    shortDesc:
      'Effective drainage systems and stormwater management solutions to support sustainable infrastructure.',
    image: IMAGES.drainageStormwater,
    imageAlt: 'Newly constructed reinforced concrete stormwater drainage channel and box culvert',
    icon: 'Droplets',
    highlights: [
      'Reinforced concrete side drains and channel linings',
      'Box culverts, catch basins, and grated inlet systems',
      'Erosion control and flood-mitigation grading works',
      'Long-term runoff routing protecting roads and foundations',
    ],
  },
  {
    id: 'renovation-rehabilitation',
    number: '05',
    title: 'Renovation & Building Rehabilitation',
    shortDesc:
      'Professional renovation, restoration, and rehabilitation of existing buildings and structures.',
    image: IMAGES.renovationBuilding,
    imageAlt: 'Modern corporate building facade undergoing architectural glass and cladding renovation',
    icon: 'Hammer',
    highlights: [
      'Structural assessment and targeted remedial strengthening',
      'Modern facade upgrades, glazing, and exterior restoration',
      'Interior remodeling for offices, estates, and commercial spaces',
      'Waterproofing, roofing replacement, and mechanical refurbishment',
    ],
  },
  {
    id: 'project-management',
    number: '06',
    title: 'Construction Project Management',
    shortDesc:
      'Efficient planning, coordination, supervision, and management of construction projects from beginning to completion.',
    image: IMAGES.structuralWorks,
    imageAlt: 'Structured multi-story construction site under active engineering supervision',
    icon: 'ClipboardCheck',
    highlights: [
      'Work scheduling, sequencing, and resource coordination',
      'On-site engineering supervision and subcontractor oversight',
      'Cost tracking, procurement coordination, and reporting',
      'Strict adherence to quality assurance and site safety protocols',
    ],
  },
  {
    id: 'property-development',
    number: '07',
    title: 'Property Development & General Contracting',
    shortDesc:
      'Property development and general contracting services delivered with professionalism and attention to detail.',
    image: IMAGES.heroVilla,
    imageAlt: 'Modern two-story contemporary residence illuminated warmly at twilight',
    icon: 'KeyRound',
    highlights: [
      'End-to-end residential and commercial property development',
      'Turnkey general contracting from site preparation to handover',
      'Material sourcing aligned with durability and design specifications',
      'Transparent client communication across every milestone',
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Residential Buildings',
  'Commercial Developments',
  'Road Construction',
  'Civil Engineering Projects',
  'Structural Construction',
  'Infrastructure Development',
];

export const ILLUSTRATIVE_PROJECTS = [
  {
    id: 'res-contemporary-villa',
    category: 'Residential Buildings',
    title: 'Contemporary Two-Story Residence Concept',
    summary:
      'Illustrative showcase of modern cantilevered concrete, natural stone cladding, and expansive glazing suited for executive residential builds.',
    scope: 'Full Building Construction, Structural Works & Architectural Finishes',
    image: IMAGES.heroVilla,
    imageAlt: 'Illustrative twilight photograph of a modern cantilevered residential villa',
    notice: 'Illustrative Portfolio Placeholder',
    deliverables: [
      'Reinforced concrete frame & cantilevered roof slabs',
      'Exterior stone veneer & weatherproof facade treatment',
      'Frameless glass balustrade balconies & floor-to-ceiling glazing',
      'Paved driveway & perimeter landscape lighting infrastructure',
    ],
  },
  {
    id: 'comm-facade-rehab',
    category: 'Commercial Developments',
    title: 'Commercial Office Rehabilitation Concept',
    summary:
      'Illustrative representation of multi-story commercial facade modernization integrating curtain-wall glazing and crisp structural framing.',
    scope: 'Renovation, Curtain Wall Glazing & Building Rehabilitation',
    image: IMAGES.renovationBuilding,
    imageAlt: 'Illustrative photograph of a commercial office building undergoing facade rehabilitation',
    notice: 'Illustrative Portfolio Placeholder',
    deliverables: [
      'Facade stripping, structural inspection & steel framing upgrades',
      'Aluminum-and-glass curtain wall installation',
      'Architectural plastering & weather-resistant exterior coating',
      'Site logistics & phased execution for commercial safety',
    ],
  },
  {
    id: 'road-arterial-paving',
    category: 'Road Construction',
    title: 'Arterial Asphalt Corridor Concept',
    summary:
      'Illustrative showcase of heavy-duty highway paving, precision compaction, and clean lane shoulder finishing for durable road networks.',
    scope: 'Road Construction, Asphalt Compaction & Shoulder Works',
    image: IMAGES.roadConstruction,
    imageAlt: 'Illustrative photograph of an asphalt roller compacting a paved highway corridor',
    notice: 'Illustrative Portfolio Placeholder',
    deliverables: [
      'Sub-base grading, stabilization & compaction control',
      'Hot-mix asphalt laying & steel-drum finish rolling',
      'Road shoulder reinforcement & crisp edge demarcation',
      'Integrated longitudinal runoff coordination',
    ],
  },
  {
    id: 'civil-elevated-viaduct',
    category: 'Civil Engineering Projects',
    title: 'Elevated Concrete Viaduct Concept',
    summary:
      'Illustrative representation of reinforced concrete bridge piers, deck spans, and corridor geometry typical of large-scale civil engineering.',
    scope: 'Civil Engineering, Pier Structures & Bridge Works',
    image: IMAGES.civilBridge,
    imageAlt: 'Illustrative photograph of an elevated concrete highway bridge viaduct',
    notice: 'Illustrative Portfolio Placeholder',
    deliverables: [
      'Deep foundation piling & reinforced concrete pier columns',
      'Precast/cast-in-place deck beam erection & alignment',
      'Approach embankment works & structural parapet safety rails',
      'Corridor drainage interface beneath elevated spans',
    ],
  },
  {
    id: 'struct-multistory-frame',
    category: 'Structural Construction',
    title: 'Multi-Story Reinforced Concrete Frame Concept',
    summary:
      'Illustrative showcase of active structural construction featuring disciplined formwork, steel reinforcement, scaffolding, and crane hoisting.',
    scope: 'Structural Engineering, Concrete Frame & Formwork',
    image: IMAGES.structuralWorks,
    imageAlt: 'Illustrative photograph of a multi-story concrete building frame under active construction',
    notice: 'Illustrative Portfolio Placeholder',
    deliverables: [
      'Multi-level reinforced concrete column & slab casting',
      'Engineered formwork, shoring & perimeter safety guardrails',
      'Tower crane lifting logistics & staged material staging',
      'Continuous structural alignment & quality supervision',
    ],
  },
  {
    id: 'infra-stormwater-drainage',
    category: 'Infrastructure Development',
    title: 'Urban Stormwater Drainage System Concept',
    summary:
      'Illustrative showcase of engineered concrete side drains, grated catch basins, and box culvert channels designed for resilient cities.',
    scope: 'Drainage Channels, Box Culverts & Stormwater Management',
    image: IMAGES.drainageStormwater,
    imageAlt: 'Illustrative photograph of reinforced concrete urban drainage channel and grated inlets',
    notice: 'Illustrative Portfolio Placeholder',
    deliverables: [
      'Precast & cast-in-situ reinforced concrete drainage trenches',
      'Heavy-duty steel access grates & sediment catch inlets',
      'Integrated road curb transitions & pedestrian walkway edges',
      'Controlled stormwater discharge routing for erosion prevention',
    ],
  },
];

export const CORE_VALUES = [
  {
    id: 'quality',
    title: 'Quality Workmanship',
    description:
      'We are committed to delivering exceptional workmanship and high-quality construction standards.',
    icon: 'ShieldCheck',
  },
  {
    id: 'integrity',
    title: 'Integrity & Reliability',
    description:
      'We operate with honesty, transparency, professionalism, and accountability.',
    icon: 'Handshake',
  },
  {
    id: 'safety',
    title: 'Safety First',
    description:
      'We prioritize safety and responsible construction practices throughout project execution.',
    icon: 'HardHat',
  },
  {
    id: 'satisfaction',
    title: 'Client Satisfaction',
    description:
      "We focus on understanding our clients' needs and delivering solutions that meet their expectations.",
    icon: 'Users',
  },
];

export const BANNER_STRIP_PHOTOS = [
  { src: IMAGES.heroVilla, alt: 'Modern architectural residential development' },
  { src: IMAGES.structuralWorks, alt: 'Reinforced concrete structural building works' },
  { src: IMAGES.roadConstruction, alt: 'Asphalt road paving and compaction roller' },
  { src: IMAGES.civilBridge, alt: 'Elevated concrete civil engineering bridge' },
];
