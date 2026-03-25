export const client = {
  // Business Details
  name: "ALC Garden Care",
  tagline: "Garden Design | Landscaping | Paving | Planting",
  description: "Professional garden care services in Guildford, Surrey.",
  category: "Garden Care",
  yearEstablished: "2018",

  // Contact
  phone: "07930 958827",
  email: "info@alcgardencare.co.uk",
  website: "",

  // Location
  address: "Guildford",
  city: "Guildford",
  county: "Surrey",
  postcode: "",
  basedIn: "Guildford, Surrey",

  // People
  founderName: "Suk",
  founderSurname: "Dosanjh",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "6",

  // Services
  services: [
    { title: "Garden Design", description: "Bespoke garden designs tailored to your lifestyle and space.", icon: "tree" },
    { title: "Landscaping", description: "Complete hard and soft landscaping to transform your outdoor area.", icon: "shovel" },
    { title: "Paving & Patios", description: "Beautiful paving solutions using premium natural stone and porcelain.", icon: "wall" },
    { title: "Planting Schemes", description: "Year-round colour and interest with expertly curated planting plans.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio & Fencing" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder (extract real reviews via Chrome MCP separately)
  reviews: [
    { name: "Fiona Sheldrick", rating: 5, text: "Abi and Aidan are great, they work hard, keep my garden looking spick and span, and are lovely to have around! I thoroughly recommend them!", date: "January 2026" },
    { name: "Claire Chandler", rating: 5, text: "Very reliable! They take good care of my garden, very hard working and very friendly. Would highly recommend.", date: "January 2026" },
    { name: "Peter Gill", rating: 5, text: "Very pleased with the service that Abi and colleague have provided. Very hardworking and diligent in all that they do.", date: "January 2026" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "ALC Garden Care | Garden Care in Guildford",
    description: "Professional garden care in Guildford, Surrey. 5-star rated with 6 Google reviews. Call for a free quote.",
  },
};
