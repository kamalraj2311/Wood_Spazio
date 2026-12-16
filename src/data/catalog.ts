export interface SubProduct {
  name: string;
  description: string;
  tag: string;
}

export interface CategoryItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  subProducts: SubProduct[];
  materials: string[];
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'modular-kitchen',
    number: '01',
    title: 'Modular Kitchen',
    subtitle: 'Culinary Architecture',
    tagline: 'Ergonomic precision meets timeless timber & stone.',
    description:
      'Engineered for effortless daily flow with German soft-close hardware, moisture-resistant marine ply cores, and bespoke stone countertops.',
    image: '/images/modular-kitchen.jpg',
    highlights: ['Soft-Close Hardware', 'Moisture-Resistant Core', '10-Year Warranty'],
    materials: ['Fluted Walnut', 'Matte Charcoal Acrylic', 'Calacatta Quartz'],
    subProducts: [
      {
        name: 'L-Shaped Kitchen',
        tag: 'Space Maximizer',
        description: 'Open-corner workflow ideal for modern apartments and seamless dining integration.',
      },
      {
        name: 'U-Shaped Kitchen',
        tag: 'Chef Grade',
        description: 'Three-wall wrap-around prep zone with maximum counter expanse and storage.',
      },
      {
        name: 'Island Kitchen',
        tag: 'Social Hub',
        description: 'Statement waterfall island for entertaining, breakfast seating, and prep.',
      },
      {
        name: 'Modern Kitchen Cabinets',
        tag: 'Handleless',
        description: 'Sleek Gola-profile and push-to-open cabinetry in matte, veneer, or PU finishes.',
      },
      {
        name: 'Kitchen Storage Units',
        tag: 'Smart Pantry',
        description: 'Tall pull-out larders, magic corners, and integrated appliance garages.',
      },
    ],
  },
  {
    id: 'designer-wardrobes',
    number: '02',
    title: 'Designer Wardrobes',
    subtitle: 'Bespoke Dressing',
    tagline: 'Tailored organization wrapped in warm architectural finishes.',
    description:
      'Floor-to-ceiling wardrobes designed around your lifestyle, featuring fluted glass fronts, motion-sensor LED strips, and velvet-lined organizers.',
    image: '/images/wardrobes.jpg',
    highlights: ['Sensor LED Lighting', 'Fluted Glass Options', 'Custom Inserts'],
    materials: ['Smoked Oak', 'Bronze Fluted Glass', 'Champagne Anodized Trim'],
    subProducts: [
      {
        name: 'Sliding Wardrobes',
        tag: 'Space Saving',
        description: 'Whisper-quiet soft-close tracks with full-height mirror, glass, or wood panels.',
      },
      {
        name: 'Hinged Wardrobes',
        tag: 'Classic Access',
        description: 'Full-visibility swing doors with brass handles and internal drawer banks.',
      },
      {
        name: 'Walk-In Wardrobes',
        tag: 'Boutique Suite',
        description: 'Open architectural dressing rooms with island jewelry consoles and display lighting.',
      },
      {
        name: 'Bedroom Storage Cabinets',
        tag: 'Integrated',
        description: 'Coordinated loft units, dressers, and linen towers crafted to match.',
      },
      {
        name: 'Customized Wardrobes',
        tag: 'Made to Measure',
        description: 'Precision-fitted to awkward alcoves, sloped ceilings, and custom heights.',
      },
    ],
  },
  {
    id: 'tv-units-wall-panels',
    number: '03',
    title: 'TV Units & Wall Panels',
    subtitle: 'Living Room Focal Points',
    tagline: 'Sculptural media walls that anchor your living space.',
    description:
      'Concealed cable management, floating consoles, and vertical fluted timber cladding paired with warm backlit accents.',
    image: '/images/tv-panels.jpg',
    highlights: ['Concealed Wiring', 'Backlit Accents', 'Acoustic Backing'],
    materials: ['Natural Teak Flutes', 'Bookmatched Marble', 'Matte Lacquer'],
    subProducts: [
      {
        name: 'Modern TV Units',
        tag: 'Statement Wall',
        description: 'Full-height media compositions blending open display niches with closed storage.',
      },
      {
        name: 'Floating TV Cabinets',
        tag: 'Minimalist',
        description: 'Wall-mounted consoles that keep floor lines clean and airy.',
      },
      {
        name: 'Wooden Wall Panels',
        tag: 'Architectural',
        description: 'Vertical slatted, fluted, and geometric timber paneling for warmth and depth.',
      },
      {
        name: 'Decorative Wall Designs',
        tag: 'Bespoke Art',
        description: 'Mixed-material feature walls combining stone, brass inlays, and textured wood.',
      },
    ],
  },
  {
    id: 'false-ceiling',
    number: '04',
    title: 'False Ceiling',
    subtitle: 'Overhead Architecture',
    tagline: 'Layered planes, acoustic calm, and hidden ambient glow.',
    description:
      'Precision-crafted gypsum and acoustic ceilings engineered to house linear profiles, cove lighting, and concealed HVAC.',
    image: '/images/false-ceiling.jpg',
    highlights: ['Crack-Resistant Gypsum', 'Acoustic Comfort', 'Seamless Cove Profiles'],
    materials: ['Saint-Gobain Gypsum', 'Acoustic Mineral Fiber', 'Aluminum Shadow Gaps'],
    subProducts: [
      {
        name: 'Gypsum False Ceiling',
        tag: 'Clean Lines',
        description: 'Smooth monolithic drops with razor-sharp shadow-gap perimeter detailing.',
      },
      {
        name: 'Acoustic False Ceiling',
        tag: 'Sound Control',
        description: 'Sound-absorbing perforated panels ideal for home theaters and executive offices.',
      },
      {
        name: 'LED Ceiling Designs',
        tag: 'Ambient Glow',
        description: 'Recessed magnetic tracks, floating cove perimeters, and warm architectural strips.',
      },
      {
        name: 'Decorative Ceiling Designs',
        tag: 'Signature',
        description: 'Coffered timber rafters, layered trays, and sculptural ceiling medallions.',
      },
    ],
  },
  {
    id: 'wallpapers',
    number: '05',
    title: 'Wallpapers',
    subtitle: 'Tactile Surfaces',
    tagline: 'Curated textures, botanical murals, and 3D depth.',
    description:
      'Imported and custom-printed wall coverings that transform bare walls into tactile focal points with washable, fade-resistant durability.',
    image: '/images/wallpapers.svg',
    highlights: ['Washable & Durable', 'Custom Mural Sizing', 'Eco-Safe Inks'],
    materials: ['Embossed Vinyl', 'Textured Linen Weave', 'Metallic Foil Accents'],
    subProducts: [
      {
        name: '3D Wallpapers',
        tag: 'Dimensional',
        description: 'Geometric and architectural relief patterns that play with light and shadow.',
      },
      {
        name: 'Designer Wallpapers',
        tag: 'Curated Studio',
        description: 'Luxe metallic, terrazzo, and silk-textured designer collections.',
      },
      {
        name: 'Flower Wallpapers',
        tag: 'Botanical',
        description: 'Hand-illustrated floral and tropical murals for serene bedrooms and lounges.',
      },
      {
        name: 'Decorative Wall Coverings',
        tag: 'Bespoke',
        description: 'Grasscloth, suede-touch, and custom panoramic wall murals.',
      },
    ],
  },
  {
    id: 'custom-furniture',
    number: '06',
    title: 'Custom Furniture',
    subtitle: 'Handcrafted Joinery',
    tagline: 'Solid wood heirlooms built for your exact proportions.',
    description:
      'From upholstered platform beds to bespoke credenzas, every piece is crafted in-house to harmonize with your interior palette.',
    image: '/images/custom-furniture.jpg',
    highlights: ['Kiln-Dried Timber', 'Upholstered Details', 'Custom Dimensions'],
    materials: ['Solid American Walnut', 'Bouclé Fabric', 'Brushed Brass'],
    subProducts: [
      {
        name: 'Designer Beds',
        tag: 'Centerpiece',
        description: 'Low-profile platform, hydraulic storage, and winged upholstered headboards.',
      },
      {
        name: 'Bedside Tables',
        tag: 'Coordinated',
        description: 'Floating or pedestal nightstands with soft-close drawers and stone tops.',
      },
      {
        name: 'Storage Cabinets',
        tag: 'Heirloom',
        description: 'Sideboards, crockery units, and entryway consoles with fluted or cane fronts.',
      },
      {
        name: 'Custom Wooden Furniture',
        tag: 'Bespoke',
        description: 'Dining tables, study desks, and lounge seating tailored to your floorplan.',
      },
    ],
  },
  {
    id: 'decorative-lighting',
    number: '07',
    title: 'Decorative Lighting',
    subtitle: 'Luminous Atmosphere',
    tagline: 'Sculptural fixtures and warm layered illumination.',
    description:
      'Thoughtful lighting design combining task precision with warm ambient drama across chandeliers, coves, and architectural spots.',
    image: '/images/lighting.jpg',
    highlights: ['Dimmable Warmth', 'Anti-Glare Optics', 'Layered Scenes'],
    materials: ['Brushed Brass', 'Opal Frosted Glass', '2700K–3000K Warm LED'],
    subProducts: [
      {
        name: 'LED Ceiling Lights',
        tag: 'Architectural',
        description: 'Glare-free recessed downlights, trimless spots, and magnetic track systems.',
      },
      {
        name: 'Cove Lighting',
        tag: 'Indirect Glow',
        description: 'Continuous warm LED strips tucked into ceilings, wardrobes, and wall niches.',
      },
      {
        name: 'Decorative Lights',
        tag: 'Statement',
        description: 'Sculptural dining chandeliers, bedside pendants, and brass wall sconces.',
      },
      {
        name: 'Modern Interior Lighting',
        tag: 'Smart Control',
        description: 'Scene-based lighting layouts engineered for mood, work, and entertaining.',
      },
    ],
  },
  {
    id: 'commercial-interiors',
    number: '08',
    title: 'Commercial Interiors',
    subtitle: 'Workspaces & Retail',
    tagline: 'Brand-forward environments engineered for performance.',
    description:
      'High-traffic durability meets executive sophistication—from acoustic boardrooms to flagship retail showrooms delivered on schedule.',
    image: '/images/commercial.jpg',
    highlights: ['Turnkey Delivery', 'Acoustic Zoning', 'Brand Integration'],
    materials: ['Acoustic Wood Slats', 'Tempered Glass Partitions', 'Commercial Laminates'],
    subProducts: [
      {
        name: 'Office Interiors',
        tag: 'Executive',
        description: 'Reception lounges, boardrooms, and collaborative hubs built around your brand.',
      },
      {
        name: 'Retail Shop Interiors',
        tag: 'Flagship',
        description: 'High-impact display fixtures, trial rooms, and lighting that drives conversion.',
      },
      {
        name: 'Office Workstations',
        tag: 'Ergonomic',
        description: 'Modular desk clusters with integrated power management and acoustic dividers.',
      },
      {
        name: 'Commercial Furniture',
        tag: 'Heavy Duty',
        description: 'Conference tables, café seating, and storage built for daily commercial use.',
      },
    ],
  },
];

export const TURNKEY_PILLARS = [
  {
    number: '01',
    title: 'Complete Residential Interior Design',
    description:
      'End-to-end home transformations covering space planning, 3D photorealistic renders, material curation, and bespoke woodwork for apartments and villas.',
    features: ['2D & 3D Visualization', 'Material Moodboards', 'Vastu-Friendly Layouts'],
  },
  {
    number: '02',
    title: 'Commercial Interior Design',
    description:
      'Purpose-built corporate offices, clinics, boutiques, and retail showrooms designed to elevate brand presence and team productivity.',
    features: ['Brand-Aligned Aesthetics', 'Acoustic & Lighting Plans', 'Fast-Track Schedules'],
  },
  {
    number: '03',
    title: 'Turnkey Contracting',
    description:
      'Single-point responsibility from civil work, electrical, and false ceiling to factory-finished modular installation and final deep-cleaned handover.',
    features: ['Dedicated Project Manager', 'Transparent Milestone Billing', 'On-Time Handover'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Space Audit',
    detail: 'On-site measurements, lifestyle briefing, and budget alignment with our senior design lead.',
  },
  {
    step: '02',
    title: '3D Design & Material Curation',
    detail: 'Photorealistic 3D walkthroughs paired with tactile wood, stone, and fabric sample boards.',
  },
  {
    step: '03',
    title: 'Factory-Grade Precision',
    detail: 'CNC-cut, edge-banded modular components crafted in controlled facilities for millimeter accuracy.',
  },
  {
    step: '04',
    title: 'Turnkey Execution & Handover',
    detail: 'Supervised civil, ceiling, lighting, and installation teams delivering a ready-to-live space.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Wood Spazio transformed our 4BHK villa from bare shell to a warm, gallery-like home. Their modular kitchen and fluted walnut TV wall are the first thing every guest notices.',
    author: 'Arjun & Meera Nair',
    project: 'Turnkey Villa Interior · 3,400 sq.ft',
  },
  {
    quote:
      'We hired them for our flagship studio and corporate office. Delivered two days ahead of schedule with zero compromise on acoustic paneling and lighting.',
    author: 'Rohan Deshmukh',
    project: 'Commercial Office · 5,200 sq.ft',
  },
  {
    quote:
      'The walk-in wardrobe lighting and custom bed joinery feel like a five-star suite. Having one turnkey team handle false ceiling, wallpapers, and carpentry saved us months.',
    author: 'Priya Subramanian',
    project: 'Residential Interior · 2,150 sq.ft',
  },
];
