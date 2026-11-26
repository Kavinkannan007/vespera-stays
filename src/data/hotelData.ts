export type RoomCategory =
  | "All Stays"
  | "Suites"
  | "Garden Villas"
  | "City & Ocean View"
  | "Penthouse";

export type AmenityFilter =
  | "All"
  | "Free Breakfast"
  | "Private Balcony"
  | "Dedicated Workspace"
  | "Soaking Tub"
  | "Pet Friendly";

export type SortOption = "recommended" | "price-asc" | "price-desc";

export interface Room {
  id: string;
  name: string;
  category: Exclude<RoomCategory, "All Stays">;
  tagline: string;
  description: string;
  nightlyRate: number;
  maxGuests: number;
  maxAdults: number;
  maxChildren: number;
  bedConfig: string;
  sizeMetric: string;
  sizeImperial: string;
  view: string;
  floor: string;
  image: string;
  gallery: string[];
  amenityTags: Exclude<AmenityFilter, "All">[];
  fullAmenities: string[];
  houseRules: string[];
  cancellationPolicy: string;
  featured?: boolean;
}

export interface StayAddOn {
  id: string;
  label: string;
  description: string;
  price: number;
  billingType: "per_night" | "flat";
}

export interface Pillar {
  id: string;
  title: string;
  description: string;
  icon: "calendar-check" | "concierge" | "shield-check";
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  hours: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
}

export interface GuestReview {
  id: string;
  name: string;
  origin: string;
  stayContext: string;
  rating: number;
  quote: string;
}

export interface HotelBrandInfo {
  name: string;
  shortMonogram: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubtext: string;
  heroImage: string;
  address: string;
  neighborhood: string;
  phone: string;
  phoneHref: string;
  email: string;
  googleMapsUrl: string;
  checkInTime: string;
  checkOutTime: string;
  taxRate: number;
  resortFeePerNight: number;
  copyrightYear: number;
}

export const BRAND_INFO: HotelBrandInfo = {
  name: "Vespera Stays",
  shortMonogram: "VS",
  heroEyebrow: "Mahabalipuram · Tamil Nadu",
  heroHeadline: "Quiet luxury, thoughtfully reserved.",
  heroSubtext:
    "An intimate 28-key Coromandel Coast sanctuary shaped by Pallava stone craft, sea breeze, and unhurried Tamil hospitality.",
  heroImage: "/images/hero-courtyard.jpg",
  address: "418 Shore Temple Road, East Coast Road, Mahabalipuram, Tamil Nadu 603104",
  neighborhood: "Steps from the Bay of Bengal & Pallava Shore Heritage",
  phone: "+91 44 2744 0194",
  phoneHref: "tel:+914427440194",
  email: "concierge@vesperastays.in",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mahabalipuram+Tamil+Nadu",
  checkInTime: "3:00 PM",
  checkOutTime: "11:00 AM",
  taxRate: 0.18,
  resortFeePerNight: 0,
  copyrightYear: 2026,
};

export const ROOM_CATEGORIES: RoomCategory[] = [
  "All Stays",
  "Suites",
  "Garden Villas",
  "City & Ocean View",
  "Penthouse",
];

export const AMENITY_FILTERS: AmenityFilter[] = [
  "All",
  "Free Breakfast",
  "Private Balcony",
  "Dedicated Workspace",
  "Soaking Tub",
  "Pet Friendly",
];

export const HOSPITALITY_PILLARS: Pillar[] = [
  {
    id: "instant",
    title: "Instant Confirmation",
    description:
      "Real-time suite selection and transparent INR pricing with zero hidden fees.",
    icon: "calendar-check",
  },
  {
    id: "concierge",
    title: "24/7 Personal Concierge",
    description:
      "Chauffeured Chennai airport transfers, coastal dining, and heritage curation.",
    icon: "concierge",
  },
  {
    id: "cancellation",
    title: "Flexible Cancellation",
    description:
      "Complimentary date changes or full refund up to 48 hours before arrival.",
    icon: "shield-check",
  },
];

export const ROOMS: Room[] = [
  {
    id: "coromandel-corner-suite",
    name: "Coromandel Bay Corner Suite",
    category: "Suites",
    tagline: "Dual-aspect coastal light with a hand-carved stone bath",
    description:
      "Positioned on the quiet south-east corner facing the Bay of Bengal, this sunlit suite pairs Burma teak joinery with wrap-around sea views, handloom linen drapery, and a calm writing alcove.",
    nightlyRate: 18500,
    maxGuests: 2,
    maxAdults: 2,
    maxChildren: 1,
    bedConfig: "1 King Canopy Bed",
    sizeMetric: "58 m²",
    sizeImperial: "625 sq ft",
    view: "Bay of Bengal & Shore Coastline",
    floor: "3rd & 4th Floors",
    image: "/images/room-harbor-suite.jpg",
    gallery: [
      "/images/room-harbor-suite.jpg",
      "/images/exp-spa.jpg",
      "/images/hero-courtyard.jpg",
    ],
    amenityTags: [
      "Free Breakfast",
      "Private Balcony",
      "Dedicated Workspace",
      "Soaking Tub",
    ],
    fullAmenities: [
      "Complimentary South Indian & artisan breakfast for two",
      "Deep limestone soaking tub & rain shower",
      "Private furnished sea-breeze balcony",
      "Ergonomic teak desk with high-speed fiber Wi-Fi",
      "Coimbatore organic cotton & handloom linen bedding",
      "Nilgiri single-estate filter coffee & brass pour-over",
    ],
    houseRules: [
      "Check-in from 3:00 PM; check-out until 11:00 AM",
      "100% smoke-free suite and balcony",
      "Quiet hours observed from 10:30 PM",
    ],
    cancellationPolicy:
      "Free cancellation or date modification up to 48 hours prior to 3:00 PM check-in. Within 48 hours, one night is charged.",
    featured: true,
  },
  {
    id: "courtyard-garden-villa",
    name: "Private Courtyard Garden Villa",
    category: "Garden Villas",
    tagline: "Walled frangipani sanctuary with private plunge pool",
    description:
      "Set back from the coast behind jasmine-lined limestone walls, this ground-level villa opens directly onto a secluded tropical courtyard shaded by coconut palms and temple frangipani.",
    nightlyRate: 24000,
    maxGuests: 4,
    maxAdults: 3,
    maxChildren: 2,
    bedConfig: "1 King + Linen Daybed",
    sizeMetric: "76 m²",
    sizeImperial: "820 sq ft",
    view: "Private Frangipani & Pool Courtyard",
    floor: "Garden Level",
    image: "/images/room-garden-villa.jpg",
    gallery: [
      "/images/room-garden-villa.jpg",
      "/images/gallery-pool.jpg",
      "/images/exp-spa.jpg",
    ],
    amenityTags: ["Free Breakfast", "Soaking Tub", "Pet Friendly"],
    fullAmenities: [
      "Private walled courtyard with plunge pool & outdoor shower",
      "Complimentary breakfast served in-villa or dining terrace",
      "Freestanding carved stone soaking tub",
      "Pet welcome kit (organic bed, ceramic bowls & treats)",
      "Separate living salon with convertible cane daybed",
      "Direct private pathway to the Ayurvedic & Thermal Spa",
    ],
    houseRules: [
      "Check-in from 3:00 PM; check-out until 11:00 AM",
      "Up to two well-behaved dogs welcome at no nightly fee",
      "Smoke-free interiors and courtyard",
    ],
    cancellationPolicy:
      "Free cancellation or date modification up to 48 hours prior to arrival. Full prepayment is not required today.",
    featured: true,
  },
  {
    id: "alabaster-terrace-loft",
    name: "Alabaster Terrace Loft",
    category: "City & Ocean View",
    tagline: "Airy double-height ceilings with breezy veranda terrace",
    description:
      "Designed for extended coastal stays and creative focus, featuring breathable lime-plaster walls, a dedicated teak studio desk, and serene views across Mahabalipuram's coastal palms.",
    nightlyRate: 15500,
    maxGuests: 2,
    maxAdults: 2,
    maxChildren: 1,
    bedConfig: "1 Queen Bed",
    sizeMetric: "48 m²",
    sizeImperial: "515 sq ft",
    view: "Coastal Palms & Heritage Town",
    floor: "3rd Floor",
    image: "/images/room-terrace-loft.jpg",
    gallery: [
      "/images/room-terrace-loft.jpg",
      "/images/exp-library.jpg",
      "/images/exp-dining.jpg",
    ],
    amenityTags: ["Private Balcony", "Dedicated Workspace", "Pet Friendly"],
    fullAmenities: [
      "Sunlit private veranda with teak lounge chairs",
      "Dedicated studio desk with warm task lighting & USB-C hub",
      "Walk-in Athangudi-accented shower with botanical bath oils",
      "Pet-friendly terrace access",
      "Curated acoustic speaker & regional music selection",
      "Madras filter coffee press & Nilgiri tea selection",
    ],
    houseRules: [
      "Check-in from 3:00 PM; check-out until 11:00 AM",
      "Small pets welcome with prior note at booking",
      "Maximum occupancy 2 guests",
    ],
    cancellationPolicy:
      "Free cancellation up to 48 hours before arrival. Instant digital confirmation upon booking.",
  },
  {
    id: "coastal-horizon-studio",
    name: "Coastal Horizon Studio",
    category: "City & Ocean View",
    tagline: "Crisp Bay of Bengal retreat made for slow mornings",
    description:
      "An effortless coastal pied-à-terre bathed in morning eastern light, anchored by handcrafted rattan and teak furnishings and tall French doors opening to fresh salt air.",
    nightlyRate: 13500,
    maxGuests: 2,
    maxAdults: 2,
    maxChildren: 0,
    bedConfig: "1 King Bed",
    sizeMetric: "44 m²",
    sizeImperial: "475 sq ft",
    view: "Bay of Bengal Horizon & Palms",
    floor: "2nd & 3rd Floors",
    image: "/images/room-coastal-studio.jpg",
    gallery: [
      "/images/room-coastal-studio.jpg",
      "/images/hero-courtyard.jpg",
      "/images/exp-dining.jpg",
    ],
    amenityTags: ["Free Breakfast", "Private Balcony"],
    fullAmenities: [
      "Complimentary breakfast for two at the Courtyard Kitchen",
      "Juliet & seated private coastal balcony",
      "Custom teak bed with organic cotton percale",
      "Walk-in rainfall shower with cool granite floors",
      "Complimentary sunrise yoga & thermal plunge access",
      "In-room garment steamer & natural vetiver amenities",
    ],
    houseRules: [
      "Check-in from 3:00 PM; check-out until 11:00 AM",
      "Adults and quiet travelers sanctuary (max 2 guests)",
      "Smoke-free property",
    ],
    cancellationPolicy:
      "Free cancellation or date changes up to 48 hours before check-in.",
  },
  {
    id: "atelier-writers-suite",
    name: "The Atelier Writer's Suite",
    category: "Suites",
    tagline: "Quiet architectural sanctuary with custom library desk",
    description:
      "Built for readers, founders, and unhurried travelers, blending tactile lime-plaster niches, South Indian art monographs, a generous living lounge, and a deep soaking bath.",
    nightlyRate: 20500,
    maxGuests: 3,
    maxAdults: 2,
    maxChildren: 1,
    bedConfig: "1 King + Reading Alcove",
    sizeMetric: "64 m²",
    sizeImperial: "690 sq ft",
    view: "Courtyard & Terracotta Pavilions",
    floor: "2nd Floor",
    image: "/images/room-atelier-suite.jpg",
    gallery: [
      "/images/room-atelier-suite.jpg",
      "/images/exp-library.jpg",
      "/images/exp-spa.jpg",
    ],
    amenityTags: ["Free Breakfast", "Dedicated Workspace", "Soaking Tub"],
    fullAmenities: [
      "Separate study with full teak executive desk & fiber Wi-Fi",
      "Complimentary daily breakfast & evening spiced herbal tea",
      "Sculpted soaking tub and dual stone vanity",
      "Curated library shelf on Tamil architecture & coastal craft",
      "Acoustic double-glazed windows for deep rest",
      "Priority reservations at the Rooftop Dining Room",
    ],
    houseRules: [
      "Check-in from 3:00 PM; check-out until 11:00 AM",
      "Rollaway cot available on request for 1 child",
      "No smoking anywhere on premises",
    ],
    cancellationPolicy:
      "Flexible modification or full cancellation up to 48 hours prior to arrival.",
  },
  {
    id: "pallava-stone-casita",
    name: "Pallava Stone Sanctuary Casita",
    category: "Garden Villas",
    tagline: "Freestanding courtyard bungalow with arched stone alcove",
    description:
      "A secluded single-story casita tucked beneath coastal casuarina and banyan trees, offering warm granite textures, indoor-outdoor terrace dining, and generous space for small families.",
    nightlyRate: 22000,
    maxGuests: 4,
    maxAdults: 4,
    maxChildren: 2,
    bedConfig: "1 King + 1 Queen Sofa Bed",
    sizeMetric: "70 m²",
    sizeImperial: "755 sq ft",
    view: "Banyan Grove & Reflecting Pool",
    floor: "Ground Casita",
    image: "/images/room-stone-casita.jpg",
    gallery: [
      "/images/room-stone-casita.jpg",
      "/images/room-garden-villa.jpg",
      "/images/gallery-pool.jpg",
    ],
    amenityTags: ["Private Balcony", "Soaking Tub", "Pet Friendly"],
    fullAmenities: [
      "Private stone veranda overlooking the reflecting pool",
      "Deep carved granite soaking tub",
      "Pet-friendly ground-floor entry",
      "Separate sleeping parlor for children or guests",
      "Cool natural stone bathroom floors & brass fixtures",
      "Complimentary coastal cruiser bicycles",
    ],
    houseRules: [
      "Check-in from 3:00 PM; check-out until 11:00 AM",
      "Pets welcome (max 2 dogs)",
      "Family friendly; baby cot provided free of charge",
    ],
    cancellationPolicy:
      "Free cancellation up to 48 hours before arrival date.",
  },
  {
    id: "solstice-penthouse",
    name: "The Solstice Penthouse",
    category: "Penthouse",
    tagline: "Top-floor panoramic residence with wraparound ocean terrace",
    description:
      "Vespera's flagship residence spans the entire top ridge of the property, featuring a carved limestone salon, full dining pavilion, private plunge terrace, and unobstructed Bay of Bengal sunrises.",
    nightlyRate: 42000,
    maxGuests: 4,
    maxAdults: 4,
    maxChildren: 2,
    bedConfig: "2 King Bedrooms",
    sizeMetric: "132 m²",
    sizeImperial: "1,420 sq ft",
    view: "270° Bay of Bengal & Shore Panorama",
    floor: "5th Floor (Private Keyed Lift)",
    image: "/images/room-penthouse.jpg",
    gallery: [
      "/images/room-penthouse.jpg",
      "/images/exp-dining.jpg",
      "/images/exp-spa.jpg",
    ],
    amenityTags: [
      "Free Breakfast",
      "Private Balcony",
      "Dedicated Workspace",
      "Soaking Tub",
      "Pet Friendly",
    ],
    fullAmenities: [
      "Private keyed lift & wrap-around sea-breeze terrace",
      "Complimentary daily breakfast & private Chennai airport transfer",
      "Two separate king bedrooms with en-suite stone baths",
      "Dedicated glass-walled study & living salon",
      "Freestanding sculptural soaking tub overlooking the coast",
      "Complimentary pet concierge & dedicated valet space",
    ],
    houseRules: [
      "Check-in from 3:00 PM; complimentary 1:00 PM late checkout",
      "Private gatherings up to 6 registered guests; no loud events",
      "Smoke-free residence",
    ],
    cancellationPolicy:
      "Free cancellation up to 72 hours prior to arrival for Penthouse reservations.",
    featured: true,
  },
];

export const STAY_ADDONS: StayAddOn[] = [
  {
    id: "artisan-breakfast",
    label: "Daily South Indian & Artisan Breakfast",
    description:
      "Ghee podi dosa, artisanal sourdough, tropical fruit, and Nilgiri filter coffee served on the terrace or in-suite.",
    price: 1200,
    billingType: "per_night",
  },
  {
    id: "airport-transfer",
    label: "Private Chennai Airport (MAA) Transfer",
    description:
      "Chauffeured electric sedan pickup along East Coast Road from Chennai International Airport with chilled tender coconut water.",
    price: 3200,
    billingType: "flat",
  },
  {
    id: "late-checkout",
    label: "Late 2 PM Checkout",
    description:
      "Enjoy an unhurried final morning at the thermal spa and courtyard pool until 2:00 PM.",
    price: 2500,
    billingType: "flat",
  },
];

export const EXPERIENCE_STATS = [
  { value: "4.9★", label: "Guest Rating" },
  { value: "100%", label: "Direct-Booking Perks" },
  { value: "24h", label: "Concierge" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "thermal-spa",
    title: "Thermal Spa & Ayurvedic Plunge",
    subtitle: "Subterranean Limestone Baths",
    description:
      "Move between a warm herbal mineral pool, eucalyptus cedar steam, and cold coastal plunge reserved exclusively for in-house guests.",
    hours: "7:00 AM – 9:30 PM Daily",
    image: "/images/exp-spa.jpg",
  },
  {
    id: "rooftop-dining",
    title: "Coastal Hearth & Chettinad Kitchen",
    subtitle: "Terrace Dining & Sundowners",
    description:
      "Line-caught Coromandel seafood, heirloom Chettinad spice roasts, and botanical infusions served beside the moonlit courtyard pool.",
    hours: "Breakfast 7 AM · Dinner 6:30 PM",
    image: "/images/exp-dining.jpg",
  },
  {
    id: "quiet-library",
    title: "Quiet Library & Workspace",
    subtitle: "Acoustic Calm & Fiber Connectivity",
    description:
      "Sun-dappled reading salon stocked with Dravidian architecture monographs, complimentary filter coffee, and private acoustic booths.",
    hours: "Open 24 Hours with Keycard",
    image: "/images/exp-library.jpg",
  },
  {
    id: "guided-tours",
    title: "Guided Tamil Heritage Walks",
    subtitle: "Shore Temple, Stone Craft & Pondicherry",
    description:
      "Sunrise walks through Mahabalipuram's 7th-century Pallava rock carvings, master sculptor ateliers, and day trips to Pondicherry's French Quarter.",
    hours: "Curated by Concierge Daily",
    image: "/images/gallery-pool.jpg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Limestone Courtyard",
    caption: "Morning light across the central lap pool and terracotta colonnade",
    category: "Architecture",
    image: "/images/hero-courtyard.jpg",
  },
  {
    id: "gal-2",
    title: "Coromandel Corner Suite",
    caption: "Burma teak joinery, handloom linen, and calm coastal views",
    category: "Suites",
    image: "/images/room-harbor-suite.jpg",
  },
  {
    id: "gal-3",
    title: "Thermal Soaking Rituals",
    caption: "Carved stone baths and mineral pools bathed in diffused daylight",
    category: "Wellness",
    image: "/images/exp-spa.jpg",
  },
  {
    id: "gal-4",
    title: "The Courtyard Terrace",
    caption: "Golden hour filter coffee and seasonal coastal dining by the water",
    category: "Dining",
    image: "/images/exp-dining.jpg",
  },
  {
    id: "gal-5",
    title: "Thermal Plunge Pavilion",
    caption: "Quiet subterranean stone pavilion reserved for restorative rituals",
    category: "Pool & Spa",
    image: "/images/gallery-pool.jpg",
  },
  {
    id: "gal-6",
    title: "The Reading Salon",
    caption: "Candlelit evening calm, curated art books, and teak lounges",
    category: "Lounge",
    image: "/images/exp-library.jpg",
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "rev-1",
    name: "Ananya & Karthik Subramanian",
    origin: "Bengaluru, India",
    stayContext: "Stayed in Garden Villa · 3 nights",
    rating: 5,
    quote:
      "Every texture feels intentional—from the cool Athangudi-inspired stone floors to the stillness of our private frangipani courtyard. The ECR drive from Chennai was effortless.",
  },
  {
    id: "rev-2",
    name: "Rohan Deshmukh",
    origin: "Mumbai, India",
    stayContext: "Stayed in Atelier Writer's Suite · 4 nights",
    rating: 5,
    quote:
      "Rarely does a coastal retreat in Tamil Nadu balance true editorial quiet with a workspace this thoughtful. I worked overlooking the courtyard before evening swims.",
  },
  {
    id: "rev-3",
    name: "Meenakshi Sundaram",
    origin: "Chennai & London",
    stayContext: "Stayed in Coromandel Corner Suite · 2 nights",
    rating: 5,
    quote:
      "Waking up to the Bay of Bengal breeze through sheer linen curtains and enjoying crisp podi dosa on the terrace felt restorative in a way large resorts never achieve.",
  },
];
