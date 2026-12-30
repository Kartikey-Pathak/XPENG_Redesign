export const XPENG_MODELS = [
  {
    id: "x9",
    code: "X9",
    name: "XPENG X9",
    tagline: "STARSHIP OF THE FUTURE",
    heroSubtitle: "FLAGSHIP SEVEN-SEAT LOUNGE",
    category: "Flagship MPV",
    bodyType: "mpv",
    priceUae: "From AED 249,900",
    heroVideo: "/videos/xpeng-x9.mp4",
    heroImage: "/images/official/x9-hero.webp",
    studioProfile: "/images/models/x9-profile.jpg",
    editorialImage: "/images/editorial/x9-desert-hero.jpg",
    defaultColor: "#9c8f7a",
    specs: {
      range: "615 km WLTP",
      charge: "12 min (10–80%)",
      power: "503 hp AWD",
      accel: "5.7s 0–100",
      architecture: "800V + Rear-Wheel Steering",
    },
    trims: [
      { id: "x9-long", label: "X9 EXECUTIVE RWD", range: "615 km", power: "320 hp", accel: "7.7s" },
      { id: "x9-awd", label: "X9 PERFORMANCE AWD", range: "580 km", power: "503 hp", accel: "5.7s" },
      { id: "x9-starship", label: "X9 STARSHIP LOUNGE", range: "590 km", power: "503 hp", accel: "5.7s" },
    ],
    legalLine:
      "X9: Combined energy consumption: 16.2 kWh/100 km; Active rear-wheel steering (±5°); Zero-gravity lounge seating with 21.4-inch cinema display.",
    description:
      "Faceted architectural lines meet first-class aviation serenity. Equipped with active rear-wheel steering and dual-chamber air suspension.",
  },
  {
    id: "p7-plus",
    code: "P7+",
    name: "XPENG P7+",
    tagline: "INTELLIGENT VERSATILE FASTBACK",
    heroSubtitle: "ELECTRIC GRAND TOURER",
    category: "Fastback Sedan",
    bodyType: "fastback",
    priceUae: "From AED 179,900",
    heroImage: "/images/official/p7plus-hero.webp",
    studioProfile: "/images/models/p7plus-profile.jpg",
    editorialImage: "/images/editorial/p7plus-macro-cockpit.jpg",
    defaultColor: "#c8cdd4",
    specs: {
      range: "620 km WLTP",
      charge: "12 min (10–80%)",
      power: "313 hp",
      accel: "5.9s 0–100",
      architecture: "800V SiC Platform",
    },
    trims: [
      { id: "rwd-long", label: "P7+ LONG RANGE", range: "620 km", power: "245 hp", accel: "6.8s" },
      { id: "rwd-ultra", label: "P7+ ULTRA 5C", range: "605 km", power: "313 hp", accel: "5.9s" },
      { id: "limited-ae", label: "P7+ UAE EDITION", range: "610 km", power: "313 hp", accel: "5.8s" },
    ],
    legalLine:
      "P7+: Combined energy consumption: 13.4 kWh/100 km; Combined CO2 emissions: 0 g/km; Efficiency class: A+; 800V SiC ultra-fast charging architecture.",
    description:
      "Sculpted for effortless aerodynamic poise. The P7+ pairs a continuous fastback silhouette with whisper-quiet cabin acoustics and grand touring range.",
  },
  {
    id: "g9",
    code: "G9",
    name: "XPENG G9",
    tagline: "FLAGSHIP ELECTRIC SUV",
    heroSubtitle: "COMMANDING LUXURY & POISE",
    category: "Flagship SUV",
    bodyType: "suv",
    priceUae: "From AED 229,900",
    heroImage: "/images/official/g9-front.webp",
    studioProfile: "/images/models/g9-profile.jpg",
    editorialImage: "/images/official/g9-front.webp",
    defaultColor: "#14161a",
    specs: {
      range: "570 km WLTP",
      charge: "18 min (10–80%)",
      power: "551 hp AWD",
      accel: "3.9s 0–100",
      architecture: "800V + Air Suspension",
    },
    trims: [
      { id: "g9-rwd", label: "G9 RWD LONG RANGE", range: "570 km", power: "313 hp", accel: "6.4s" },
      { id: "g9-awd", label: "G9 AWD PERFORMANCE", range: "520 km", power: "551 hp", accel: "3.9s" },
      { id: "g9-black", label: "G9 BLACK EDITION", range: "520 km", power: "551 hp", accel: "3.9s" },
    ],
    legalLine:
      "G9: Combined energy consumption: 19.4 kWh/100 km; Dual-chamber air suspension; Peak DC charging above 300 kW on 800V architecture.",
    description:
      "Our flagship SUV unites 3.9-second dual-motor authority with Nappa leather stillness, concert-grade acoustics, and effortless long-distance comfort.",
  },
  {
    id: "g6",
    code: "G6",
    name: "XPENG G6",
    tagline: "SCULPTED COUPE SUV",
    heroSubtitle: "ATHLETIC PROPORTIONS. PURE CLARITY.",
    category: "Coupe SUV",
    bodyType: "coupe-suv",
    priceUae: "From AED 169,900",
    heroImage: "/images/editorial/g6-gallery.jpg",
    studioProfile: "/images/models/g6-profile.jpg",
    editorialImage: "/images/editorial/g6-gallery.jpg",
    defaultColor: "#6d8f9c",
    specs: {
      range: "570 km WLTP",
      charge: "12 min (10–80%)",
      power: "476 hp AWD",
      accel: "4.0s 0–100",
      architecture: "SEPA 2.0 800V",
    },
    trims: [
      { id: "g6-std", label: "G6 STANDARD RANGE", range: "435 km", power: "258 hp", accel: "6.9s" },
      { id: "g6-lr", label: "G6 LONG RANGE", range: "570 km", power: "286 hp", accel: "6.2s" },
      { id: "g6-awd", label: "G6 AWD PERFORMANCE", range: "550 km", power: "476 hp", accel: "4.0s" },
    ],
    legalLine:
      "G6: Combined energy consumption: 17.5 kWh/100 km; Structural Cell-Integrated Body (CIB); Ultra-fast 800V charging platform.",
    description:
      "Engineered on our SEPA 2.0 chassis with structural battery integration, delivering balanced handling and an uninterrupted glass roofline.",
  },
];

export const PAINT_FINISHES = [
  { id: "crescent-silver", name: "Liquid Silver", hex: "#c8cdd4", metalness: 0.88, roughness: 0.18 },
  { id: "obsidian-black", name: "Obsidian Black", hex: "#14161a", metalness: 0.9, roughness: 0.16 },
  { id: "champagne-dune", name: "Dune Champagne", hex: "#9c8f7a", metalness: 0.85, roughness: 0.2 },
  { id: "glacier-slate", name: "Glacier Slate", hex: "#6d8f9c", metalness: 0.82, roughness: 0.2 },
  { id: "emerald-abyss", name: "British Emerald", hex: "#142922", metalness: 0.85, roughness: 0.18 },
  { id: "arctic-pearl", name: "Arctic Pearl", hex: "#eaecef", metalness: 0.6, roughness: 0.2 },
];

export const EDITORIAL_STRIP = [
  {
    index: "01",
    title: "The Fleet",
    subtitle: "Explore X9, P7+, G9 & G6 curated for the Emirates.",
    image: "/images/official/p7plus-hero.webp",
    target: "#models",
  },
  {
    index: "02",
    title: "Bespoke Studio",
    subtitle: "Tailor exterior finishes and proportions in 3D.",
    image: "/images/editorial/g6-gallery.jpg",
    target: "#studio-3d",
  },
  {
    index: "03",
    title: "Cabin Craft",
    subtitle: "Minimalist architecture, Nappa leather & acoustics.",
    image: "/images/editorial/p7plus-macro-cockpit.jpg",
    target: "#intelligence",
  },
  {
    index: "04",
    title: "Beyond Roads",
    subtitle: "Urban electric flight and 800V supercharging.",
    image: "/images/editorial/aeroht-x2.jpg",
    target: "#ecosystem",
  },
];

export const ECOSYSTEM_SLICES = [
  {
    id: "x9-flagship",
    label: "FLAGSHIP MPV",
    title: "X9 EXECUTIVE LOUNGE",
    description:
      "Active rear-wheel steering and whisper-quiet zero-gravity seating redefine grand touring.",
    cta: "Explore X9",
    image: "/images/official/x9-hero.webp",
    modelId: "x9",
  },
  {
    id: "aeroht",
    label: "XPENG AEROHT",
    title: "X2 ELECTRIC FLIGHT",
    description:
      "Carbon-fiber two-seat eVTOL aircraft tested over Dubai's coastal skyline.",
    cta: "View Vision",
    image: "/images/editorial/aeroht-x2.jpg",
    modelId: "x9",
  },
  {
    id: "charging",
    label: "800V ARCHITECTURE",
    title: "12-MINUTE FAST CHARGE",
    description:
      "Replenish over 300 km of WLTP range in minutes with Silicon Carbide thermal engineering.",
    cta: "View G6",
    image: "/images/editorial/g6-gallery.jpg",
    modelId: "g6",
  },
  {
    id: "cockpit",
    label: "BESPOKE CABIN",
    title: "SCULPTED INTERIOR",
    description:
      "Brushed aluminum, soft-touch Nappa hides, and studio-grade surround sound.",
    cta: "Explore P7+",
    image: "/images/editorial/p7plus-macro-cockpit.jpg",
    modelId: "p7-plus",
  },
];

export const UAE_SHOWROOMS = [
  {
    emirate: "Dubai",
    name: "XPENG Flagship — Sheikh Zayed Road",
    address: "Al Quoz 1, Exit 43, Sheikh Zayed Road, Dubai",
    hours: "Mon–Sat 09:00–21:00 • Sun 10:00–20:00",
    chargers: "4x 800V Fast Chargers On-Site",
  },
  {
    emirate: "Abu Dhabi",
    name: "XPENG Lounge — Corniche",
    address: "Corniche Road West, Al Bateen, Abu Dhabi",
    hours: "Mon–Sat 09:00–21:00 • Sun 11:00–19:00",
    chargers: "2x 800V Fast Chargers On-Site",
  },
  {
    emirate: "Sharjah",
    name: "XPENG Studio — Aljada Boulevard",
    address: "East Boulevard, Aljada District, Sharjah",
    hours: "Daily 10:00–22:00",
    chargers: "2x High-Power DC Bays",
  },
];
