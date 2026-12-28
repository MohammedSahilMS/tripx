import { unsplash } from "@/lib/site"

export type PackageCategory = "beach" | "city" | "adventure" | "wildlife"

export type TravelPackage = {
  slug: string
  title: string
  destination: string
  duration: string
  nights: number
  priceFrom: string
  rating: number
  reviews: number
  category: PackageCategory
  featured: boolean
  image: string
  gallery: string[]
  summary: string
  highlights: string[]
  includes: string[]
  itinerary: { day: string; title: string; detail: string }[]
}

export const packages: TravelPackage[] = [
  {
    slug: "santorini-sunset-escape",
    title: "Santorini Sunset Escape",
    destination: "Santorini, Greece",
    duration: "6 days / 5 nights",
    nights: 5,
    priceFrom: "₹1,24,000",
    rating: 4.9,
    reviews: 128,
    category: "beach",
    featured: true,
    image: unsplash("photo-1613395877344-13d4a8e0d49e"),
    gallery: [
      unsplash("photo-1613395877344-13d4a8e0d49e", 1400),
      unsplash("photo-1533104816931-20fa691ff6ca", 1400),
      unsplash("photo-1507525428034-b723cf961d3e", 1400),
    ],
    summary:
      "Cliffside stays, caldera views, and slow evenings in Oia. A romantic island itinerary with private transfers and a sunset catamaran.",
    highlights: [
      "Caldera-view suite",
      "Sunset catamaran cruise",
      "Wine tasting in Pyrgos",
      "Private airport transfers",
    ],
    includes: [
      "5 nights boutique stay",
      "Daily breakfast",
      "Airport transfers",
      "Guided village walk",
      "Catamaran cruise",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Santorini",
        detail: "Private transfer to your caldera suite and a welcome dinner.",
      },
      {
        day: "Day 2",
        title: "Oia and Ammoudi Bay",
        detail: "Village walk, blue-domed viewpoints, and lunch by the water.",
      },
      {
        day: "Day 3",
        title: "Catamaran day",
        detail: "Sail the caldera, swim in volcanic waters, and watch the sunset.",
      },
      {
        day: "Day 4",
        title: "Wine and villages",
        detail: "Taste Assyrtiko wines and explore Pyrgos and Megalochori.",
      },
      {
        day: "Day 5",
        title: "Free island day",
        detail: "Beach time, spa, or an optional photography session.",
      },
      {
        day: "Day 6",
        title: "Departure",
        detail: "Breakfast and private transfer to the airport.",
      },
    ],
  },
  {
    slug: "maldives-overwater-retreat",
    title: "Maldives Overwater Retreat",
    destination: "Maldives",
    duration: "5 days / 4 nights",
    nights: 4,
    priceFrom: "₹1,68,000",
    rating: 4.8,
    reviews: 96,
    category: "beach",
    featured: true,
    image: unsplash("photo-1514282401047-d79a71a590e8"),
    gallery: [
      unsplash("photo-1514282401047-d79a71a590e8", 1400),
      unsplash("photo-1507525428034-b723cf961d3e", 1400),
      unsplash("photo-1476514525535-07fb3b4ae5f1", 1400),
    ],
    summary:
      "Wake above turquoise water in an overwater villa, with seaplane transfers and a private sandbank picnic.",
    highlights: [
      "Overwater villa",
      "Seaplane arrival",
      "Sandbank picnic",
      "House-reef snorkeling",
    ],
    includes: [
      "4 nights overwater villa",
      "Breakfast and dinner",
      "Seaplane transfers",
      "Snorkel gear",
      "Sandbank experience",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Seaplane to the atoll",
        detail: "Arrive in Male and fly to the resort for a sunset welcome.",
      },
      {
        day: "Day 2",
        title: "Reef and lagoon",
        detail: "Snorkel the house reef and unwind with a spa ritual.",
      },
      {
        day: "Day 3",
        title: "Sandbank picnic",
        detail: "A private boat takes you to a sandbank for lunch.",
      },
      {
        day: "Day 4",
        title: "Slow island day",
        detail: "Kayak, paddleboard, or stay in the villa with ocean views.",
      },
      {
        day: "Day 5",
        title: "Departure",
        detail: "Breakfast and seaplane transfer back to Male.",
      },
    ],
  },
  {
    slug: "bali-temple-and-coast",
    title: "Bali Temple and Coast",
    destination: "Bali, Indonesia",
    duration: "7 days / 6 nights",
    nights: 6,
    priceFrom: "₹78,000",
    rating: 4.7,
    reviews: 214,
    category: "adventure",
    featured: true,
    image: unsplash("photo-1537996194471-e657df975ab4"),
    gallery: [
      unsplash("photo-1537996194471-e657df975ab4", 1400),
      unsplash("photo-1507525428034-b723cf961d3e", 1400),
      unsplash("photo-1469854523086-cc02fe5d8800", 1400),
    ],
    summary:
      "Ubud rice terraces, cliff temples, and a few unhurried days on the south coast.",
    highlights: [
      "Ubud rice terraces",
      "Uluwatu sunset",
      "Private driver",
      "Beach club afternoon",
    ],
    includes: [
      "6 nights stay",
      "Daily breakfast",
      "Private driver on touring days",
      "Temple entries",
      "Airport transfers",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Bali",
        detail: "Transfer to Ubud and settle in among the rice fields.",
      },
      {
        day: "Day 2",
        title: "Ubud highlights",
        detail: "Tegallalang terraces, a temple visit, and a local lunch.",
      },
      {
        day: "Day 3",
        title: "Waterfalls and crafts",
        detail: "A slower day with a waterfall stop and artisan villages.",
      },
      {
        day: "Day 4",
        title: "Move to the coast",
        detail: "Drive south, check in, and catch sunset at Uluwatu.",
      },
      {
        day: "Day 5-6",
        title: "Coastal days",
        detail: "Beach time, optional surf lesson, and a farewell dinner.",
      },
      {
        day: "Day 7",
        title: "Departure",
        detail: "Breakfast and airport transfer.",
      },
    ],
  },
  {
    slug: "paris-and-loire",
    title: "Paris and Loire",
    destination: "Paris, France",
    duration: "6 days / 5 nights",
    nights: 5,
    priceFrom: "₹1,12,000",
    rating: 4.8,
    reviews: 87,
    category: "city",
    featured: false,
    image: unsplash("photo-1502602898657-3e91760cbb34"),
    gallery: [
      unsplash("photo-1502602898657-3e91760cbb34", 1400),
      unsplash("photo-1469854523086-cc02fe5d8800", 1400),
      unsplash("photo-1488646953014-85cb44e25828", 1400),
    ],
    summary:
      "A polished city break with museum time, neighborhood dining, and a day among Loire chateaux.",
    highlights: [
      "Central Paris stay",
      "Skip-the-line museum entry",
      "Seine evening cruise",
      "Loire Valley day trip",
    ],
    includes: [
      "5 nights hotel",
      "Daily breakfast",
      "Museum tickets",
      "Seine cruise",
      "Loire day trip",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Paris",
        detail: "Check in and take an evening walk along the Seine.",
      },
      {
        day: "Day 2",
        title: "Classic Paris",
        detail: "Louvre highlights and a guided Left Bank stroll.",
      },
      {
        day: "Day 3",
        title: "Montmartre and cruise",
        detail: "Hilltop views by day and a Seine cruise at dusk.",
      },
      {
        day: "Day 4",
        title: "Loire Valley",
        detail: "Day trip to chateaux with wine tasting.",
      },
      {
        day: "Day 5",
        title: "Free day",
        detail: "Shopping, cafes, or an optional food tour.",
      },
      {
        day: "Day 6",
        title: "Departure",
        detail: "Breakfast and airport transfer.",
      },
    ],
  },
  {
    slug: "dubai-desert-and-skyline",
    title: "Dubai Desert and Skyline",
    destination: "Dubai, UAE",
    duration: "5 days / 4 nights",
    nights: 4,
    priceFrom: "₹69,000",
    rating: 4.6,
    reviews: 173,
    category: "city",
    featured: false,
    image: unsplash("photo-1512453979798-5ea266f8880c"),
    gallery: [
      unsplash("photo-1512453979798-5ea266f8880c", 1400),
      unsplash("photo-1516426122078-c23e76319801", 1400),
      unsplash("photo-1488646953014-85cb44e25828", 1400),
    ],
    summary:
      "Skyline hotels, old Dubai souks, and a desert evening with dinner under the stars.",
    highlights: [
      "Downtown stay",
      "Desert safari",
      "Old Dubai walk",
      "Marina evening",
    ],
    includes: [
      "4 nights hotel",
      "Daily breakfast",
      "Desert safari with dinner",
      "City tour",
      "Airport transfers",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Dubai",
        detail: "Transfer to the hotel and an evening at the fountain.",
      },
      {
        day: "Day 2",
        title: "City and souks",
        detail: "Old Dubai, abra ride, and modern skyline stops.",
      },
      {
        day: "Day 3",
        title: "Desert evening",
        detail: "Dune drive, camp dinner, and cultural performances.",
      },
      {
        day: "Day 4",
        title: "Leisure day",
        detail: "Beach, mall, or an optional theme park visit.",
      },
      {
        day: "Day 5",
        title: "Departure",
        detail: "Breakfast and airport transfer.",
      },
    ],
  },
  {
    slug: "swiss-alps-rail",
    title: "Swiss Alps by Rail",
    destination: "Switzerland",
    duration: "7 days / 6 nights",
    nights: 6,
    priceFrom: "₹1,86,000",
    rating: 4.9,
    reviews: 64,
    category: "adventure",
    featured: true,
    image: unsplash("photo-1531366936337-7c912a4589a7"),
    gallery: [
      unsplash("photo-1531366936337-7c912a4589a7", 1400),
      unsplash("photo-1504829857797-ddff29c27927", 1400),
      unsplash("photo-1469854523086-cc02fe5d8800", 1400),
    ],
    summary:
      "Scenic trains, alpine villages, and lake towns linked by first-class rail passes.",
    highlights: [
      "Scenic rail journeys",
      "Jungfrau region day",
      "Lake Lucerne cruise",
      "Village stays",
    ],
    includes: [
      "6 nights hotels",
      "Daily breakfast",
      "Swiss Travel Pass",
      "Lake cruise",
      "Station transfers",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Zurich",
        detail: "Train to Lucerne and an evening by the lake.",
      },
      {
        day: "Day 2",
        title: "Lucerne",
        detail: "Old town walk and a lake cruise.",
      },
      {
        day: "Day 3",
        title: "Into the Alps",
        detail: "Scenic rail to Interlaken and mountain views.",
      },
      {
        day: "Day 4",
        title: "Jungfrau region",
        detail: "A full day among peaks, weather permitting.",
      },
      {
        day: "Day 5-6",
        title: "Zermatt or Montreux",
        detail: "Choose a high-alpine village or lakeside promenade.",
      },
      {
        day: "Day 7",
        title: "Departure",
        detail: "Rail or transfer to the airport.",
      },
    ],
  },
  {
    slug: "kyoto-and-tokyo",
    title: "Kyoto and Tokyo",
    destination: "Japan",
    duration: "8 days / 7 nights",
    nights: 7,
    priceFrom: "₹1,54,000",
    rating: 4.9,
    reviews: 141,
    category: "city",
    featured: false,
    image: unsplash("photo-1493976040374-85c8e12f0c0e"),
    gallery: [
      unsplash("photo-1493976040374-85c8e12f0c0e", 1400),
      unsplash("photo-1488646953014-85cb44e25828", 1400),
      unsplash("photo-1469854523086-cc02fe5d8800", 1400),
    ],
    summary:
      "Temple mornings in Kyoto, bullet-train travel, and neon evenings in Tokyo.",
    highlights: [
      "Kyoto temple walk",
      "Shinkansen tickets",
      "Tokyo neighborhood tour",
      "Tea ceremony",
    ],
    includes: [
      "7 nights hotels",
      "Daily breakfast",
      "Shinkansen tickets",
      "Guided Kyoto walk",
      "Airport transfers",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Tokyo",
        detail: "Transfer and a first evening in Shinjuku or Shibuya.",
      },
      {
        day: "Day 2",
        title: "Tokyo neighborhoods",
        detail: "Markets, shrines, and a guided city walk.",
      },
      {
        day: "Day 3",
        title: "Bullet train to Kyoto",
        detail: "Shinkansen ride and an evening in Gion.",
      },
      {
        day: "Day 4-5",
        title: "Kyoto",
        detail: "Temples, bamboo grove, and a tea ceremony.",
      },
      {
        day: "Day 6-7",
        title: "Return to Tokyo",
        detail: "Free days for food, shopping, or a day trip.",
      },
      {
        day: "Day 8",
        title: "Departure",
        detail: "Breakfast and airport transfer.",
      },
    ],
  },
  {
    slug: "kenya-safari-classic",
    title: "Kenya Safari Classic",
    destination: "Kenya",
    duration: "7 days / 6 nights",
    nights: 6,
    priceFrom: "₹1,42,000",
    rating: 4.8,
    reviews: 73,
    category: "wildlife",
    featured: false,
    image: unsplash("photo-1516426122078-c23e76319801"),
    gallery: [
      unsplash("photo-1516426122078-c23e76319801", 1400),
      unsplash("photo-1469854523086-cc02fe5d8800", 1400),
      unsplash("photo-1476514525535-07fb3b4ae5f1", 1400),
    ],
    summary:
      "Game drives in the Maasai Mara, lodge stays, and wide savannah light from dawn to dusk.",
    highlights: [
      "Maasai Mara game drives",
      "Safari lodge stay",
      "Sundowner drives",
      "Nairobi stopover",
    ],
    includes: [
      "6 nights lodges",
      "Full board on safari",
      "Game drives",
      "Park fees",
      "Airport transfers",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Nairobi",
        detail: "Meet and transfer to a city hotel.",
      },
      {
        day: "Day 2",
        title: "Fly to the Mara",
        detail: "Afternoon game drive after lodge check-in.",
      },
      {
        day: "Day 3-5",
        title: "Safari days",
        detail: "Morning and evening drives with time at the lodge midday.",
      },
      {
        day: "Day 6",
        title: "Return to Nairobi",
        detail: "Morning drive, then fly back to the city.",
      },
      {
        day: "Day 7",
        title: "Departure",
        detail: "Breakfast and airport transfer.",
      },
    ],
  },
]

export const categories: { id: PackageCategory | "all"; label: string }[] = [
  { id: "all", label: "All packages" },
  { id: "beach", label: "Beach" },
  { id: "city", label: "City" },
  { id: "adventure", label: "Adventure" },
  { id: "wildlife", label: "Wildlife" },
]

export function getPackageBySlug(slug: string) {
  return packages.find((item) => item.slug === slug)
}

export function getFeaturedPackages() {
  return packages.filter((item) => item.featured)
}
