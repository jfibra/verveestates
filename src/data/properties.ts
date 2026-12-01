export interface Property {
  slug: string;
  id: string;
  title: string;
  location: string;
  region: string;
  price: number;
  priceFormatted: string;
  type: "Coastal Villa" | "Penthouse" | "Alpine Chalet" | "Estate";
  status: "Exclusive" | "New Listing" | "Featured";
  beds: number;
  baths: number;
  sqft: number;
  lotSize: string;
  yearBuilt: number;
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
  agentId: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  office: string;
  volume: string;
  languages: string;
  email: string;
  phone: string;
  bio: string;
  initials: string;
  specialty: string;
}

export const PROPERTIES: Property[] = [
  {
    slug: "solstice-cliffside-villa",
    id: "prop-1",
    title: "Solstice Cliffside Villa",
    location: "Big Sur, California",
    region: "West Coast",
    price: 14800000,
    priceFormatted: "$14,800,000",
    type: "Coastal Villa",
    status: "Exclusive",
    beds: 5,
    baths: 6.5,
    sqft: 7450,
    lotSize: "2.8 Acres",
    yearBuilt: 2024,
    image: "/images/hero-villa.jpg",
    gallery: ["/images/hero-villa.jpg", "/images/property-coastal.jpg", "/images/property-courtyard.jpg"],
    description:
      "Carved into a private coastal promontory, Solstice pairs honed travertine volumes with frameless architectural glazing and a 72-foot cantilevered infinity pool suspended over the Pacific horizon.",
    highlights: [
      "72-ft Heated Saltwater Infinity Pool",
      "Private Cliffside Wine Vault (1,400 Bottles)",
      "Lutron HomeWorks & Geothermal Climate",
      "Direct Private Cove Trail Access",
      "Detached Architectural Guest Pavilion",
      "3-Car Subterranean Collector Gallery",
    ],
    agentId: "agent-1",
  },
  {
    slug: "the-mercer-sky-penthouse",
    id: "prop-2",
    title: "The Mercer Sky Penthouse",
    location: "Tribeca, New York",
    region: "East Coast",
    price: 18500000,
    priceFormatted: "$18,500,000",
    type: "Penthouse",
    status: "Featured",
    beds: 4,
    baths: 4.5,
    sqft: 5820,
    lotSize: "2,100 sq ft Terrace",
    yearBuilt: 2025,
    image: "/images/property-penthouse.jpg",
    gallery: ["/images/property-penthouse.jpg", "/images/hero-villa.jpg", "/images/property-courtyard.jpg"],
    description:
      "Spanning the entire 44th floor with 360-degree Manhattan skyline panoramas, The Mercer Sky Penthouse showcases 14-foot ceilings, bookmatched Italian travertine hearths, and a landscaped wrap-around terrace.",
    highlights: [
      "Keyed Private Elevator Landing",
      "14-Foot Floor-to-Ceiling Acoustic Glass",
      "Boffi Chef's Kitchen in Smoked Oak",
      "2,100 sq ft Landscaped Sky Loggia",
      "24/7 White-Glove Doorman & Valet",
      "Private Wellness Spa & Cold Plunge",
    ],
    agentId: "agent-2",
  },
  {
    slug: "malibu-cedar-pavilion",
    id: "prop-3",
    title: "Malibu Cedar Pavilion",
    location: "Malibu, California",
    region: "West Coast",
    price: 11250000,
    priceFormatted: "$11,250,000",
    type: "Coastal Villa",
    status: "New Listing",
    beds: 5,
    baths: 5.5,
    sqft: 6180,
    lotSize: "1.4 Acres",
    yearBuilt: 2024,
    image: "/images/property-coastal.jpg",
    gallery: ["/images/property-coastal.jpg", "/images/hero-villa.jpg", "/images/property-penthouse.jpg"],
    description:
      "Warm western red cedar eaves float above retractable glass walls, dissolving the boundary between sunlit living salons, drought-tolerant coastal gardens, and oceanfront terraces.",
    highlights: [
      "Retractable Pocket Glass Living Salon",
      "Outdoor Travertine Summer Kitchen",
      "Solar Microgrid with Dual Powerwalls",
      "Private Screening Room & Acoustic Lounge",
      "Heated Lap Pool & Sunken Fire Pit",
      "Gated Motor Court with EV Charging",
    ],
    agentId: "agent-1",
  },
  {
    slug: "timberline-ridge-chalet",
    id: "prop-4",
    title: "Timberline Ridge Chalet",
    location: "Aspen, Colorado",
    region: "Mountain West",
    price: 16400000,
    priceFormatted: "$16,400,000",
    type: "Alpine Chalet",
    status: "Exclusive",
    beds: 6,
    baths: 7,
    sqft: 8900,
    lotSize: "3.5 Acres",
    yearBuilt: 2023,
    image: "/images/property-alpine.jpg",
    gallery: ["/images/property-alpine.jpg", "/images/property-penthouse.jpg", "/images/hero-villa.jpg"],
    description:
      "Crafted from charred shou sugi ban cedar, hand-dressed fieldstone, and triple-glazed mountain curtain walls, Timberline Ridge offers true ski-in/ski-out serenity framed by sweeping Elk Mountain vistas.",
    highlights: [
      "Direct Ski-In / Ski-Out Trail Access",
      "Heated Stone Snow-Melt Terraces",
      "Private Ski Locker & Boot Warmers",
      "Indoor-Outdoor Thermal Cedar Spa",
      "Double-Height Great Room Fireplace",
      "Dedicated Staff Suite & Wine Cellar",
    ],
    agentId: "agent-3",
  },
  {
    slug: "villa-oliveto-courtyard",
    id: "prop-5",
    title: "Villa Oliveto Courtyard",
    location: "Beverly Hills, California",
    region: "West Coast",
    price: 13900000,
    priceFormatted: "$13,900,000",
    type: "Estate",
    status: "Featured",
    beds: 6,
    baths: 7.5,
    sqft: 9400,
    lotSize: "1.1 Acres",
    yearBuilt: 2024,
    image: "/images/property-courtyard.jpg",
    gallery: ["/images/property-courtyard.jpg", "/images/property-coastal.jpg", "/images/property-penthouse.jpg"],
    description:
      "Inspired by timeless Mediterranean minimalism, Villa Oliveto centers around a serene olive-grove courtyard, travertine colonnade, and mirror-still reflection basin designed for effortless indoor-outdoor entertaining.",
    highlights: [
      "Centuries-Old Transplanted Olive Courtyard",
      "Roman Travertine Colonnade & Loggia",
      "Resort Pool House with Steam & Sauna",
      "Private Art Gallery Wing with Museum Lighting",
      "Dual Gourmet & Catering Kitchens",
      "24-Hour Gated Enclave Privacy",
    ],
    agentId: "agent-4",
  },
  {
    slug: "the-hudson-atelier-duplex",
    id: "prop-6",
    title: "The Hudson Atelier Duplex",
    location: "West Village, New York",
    region: "East Coast",
    price: 9750000,
    priceFormatted: "$9,750,000",
    type: "Penthouse",
    status: "New Listing",
    beds: 3,
    baths: 3.5,
    sqft: 4120,
    lotSize: "850 sq ft Loggia",
    yearBuilt: 2025,
    image: "/images/property-penthouse.jpg",
    gallery: ["/images/property-penthouse.jpg", "/images/property-courtyard.jpg", "/images/hero-villa.jpg"],
    description:
      "A sculptural two-level penthouse overlooking the Hudson River, anchored by a cantilevered blackened-steel staircase, wide-plank Danish oak flooring, and sunset-facing dining terraces.",
    highlights: [
      "Cantilevered Architectural Steel Staircase",
      "Unobstructed Hudson River Sunset Views",
      "Custom Millwork Library & Study",
      "Private Roof Terrace with Outdoor Fireplace",
      "Radiant Heated Marble Primary Bath",
      "Private Storage & Wine Locker",
    ],
    agentId: "agent-2",
  },
];

export const AGENTS: Agent[] = [
  {
    id: "agent-1",
    name: "Elena Vance",
    role: "Managing Partner — Coastal Estates",
    office: "Beverly Hills & Malibu",
    volume: "$640M+ Sold",
    languages: "English, French, Italian",
    email: "elena.vance@verve-estates.demo",
    phone: "+1 (310) 555-0192",
    bio: "Specializing in architecturally significant California coastal estates and off-market trophy properties for over 16 years.",
    initials: "EV",
    specialty: "Coastal Architecture",
  },
  {
    id: "agent-2",
    name: "Marcus Sterling",
    role: "Senior Director — Urban Penthouses",
    office: "New York, Tribeca",
    volume: "$510M+ Sold",
    languages: "English, Mandarin",
    email: "marcus.sterling@verve-estates.demo",
    phone: "+1 (212) 555-0147",
    bio: "Advises international collectors and family offices on Manhattan new developments, full-floor penthouses, and historic townhouses.",
    initials: "MS",
    specialty: "Skyline Penthouses",
  },
  {
    id: "agent-3",
    name: "Clara Lindqvist",
    role: "Partner — Mountain & Resort",
    office: "Aspen & Jackson Hole",
    volume: "$385M+ Sold",
    languages: "English, Swedish, German",
    email: "clara.lindqvist@verve-estates.demo",
    phone: "+1 (970) 555-0183",
    bio: "Connects discerning buyers with contemporary alpine retreats, ski-in estates, and private legacy ranches across the Rockies.",
    initials: "CL",
    specialty: "Alpine Retreats",
  },
  {
    id: "agent-4",
    name: "Julian Thorne",
    role: "Director — Private Estates",
    office: "Beverly Hills & Montecito",
    volume: "$420M+ Sold",
    languages: "English, Spanish",
    email: "julian.thorne@verve-estates.demo",
    phone: "+1 (310) 555-0164",
    bio: "Known for discreet representation of heritage modernist compounds, architectural restorations, and gated hillside sanctuaries.",
    initials: "JT",
    specialty: "Modernist Estates",
  },
];

export const OFFICES = [
  {
    city: "New York",
    address: "412 Mercer Street, Penthouse Suite, NY 10013",
    phone: "+1 (212) 555-0140",
    email: "ny@verve-estates.demo",
  },
  {
    city: "Beverly Hills",
    address: "9420 Wilshire Blvd, Suite 400, CA 90212",
    phone: "+1 (310) 555-0190",
    email: "la@verve-estates.demo",
  },
  {
    city: "Aspen",
    address: "215 E Hyman Ave, Gallery Level, CO 81611",
    phone: "+1 (970) 555-0180",
    email: "aspen@verve-estates.demo",
  },
];
