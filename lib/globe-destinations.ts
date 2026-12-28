import { unsplash } from "@/lib/site"

export type GlobePin = {
  lat: number
  lng: number
  country: string
}

export const globePins: Record<string, GlobePin> = {
  "santorini-sunset-escape": { lat: 36.3932, lng: 25.4615, country: "GR" },
  "maldives-overwater-retreat": { lat: 3.2028, lng: 73.2207, country: "MV" },
  "bali-temple-and-coast": { lat: -8.4095, lng: 115.1889, country: "ID" },
  "paris-and-loire": { lat: 48.8566, lng: 2.3522, country: "FR" },
  "dubai-desert-and-skyline": { lat: 25.2048, lng: 55.2708, country: "AE" },
  "swiss-alps-rail": { lat: 46.0207, lng: 7.7491, country: "CH" },
  "kyoto-and-tokyo": { lat: 35.0116, lng: 135.7681, country: "JP" },
  "kenya-safari-classic": { lat: -1.4061, lng: 35.0084, country: "KE" },
}

export type GlobePlace = GlobePin & { id: string; image: string }

function place(
  id: string,
  country: string,
  lat: number,
  lng: number,
  photo: string
): GlobePlace {
  return { id, country, lat, lng, image: unsplash(photo, 900) }
}

export const globePlaces: GlobePlace[] = [
  place("india", "IN", 27.1751, 78.0421, "photo-1564507592333-c60657eea523"),
  place("thailand", "TH", 8.0119, 98.8376, "photo-1552465011-b4e21bf6e79a"),
  place("singapore", "SG", 1.2834, 103.8607, "photo-1525625293386-3f8f99389edd"),
  place("vietnam", "VN", 20.9101, 107.1839, "photo-1528127269322-539801943592"),
  place("egypt", "EG", 29.9792, 31.1342, "photo-1539650116574-8efeb43e2750"),
  place("italy", "IT", 41.8902, 12.4922, "photo-1552832230-c0197dd311b5"),
  place("turkey", "TR", 41.0082, 28.9784, "photo-1524231757912-21f4fe3a7200"),
  place("uk", "GB", 51.5074, -0.1278, "photo-1513635269975-59663e0ac1ad"),
  place("morocco", "MA", 31.6295, -7.9811, "photo-1539020140153-e479b8c22e70"),
  place("south-africa", "ZA", -33.9249, 18.4241, "photo-1580060839134-75a5edca2e99"),
  place("usa", "US", 40.7128, -74.006, "photo-1496442226666-8d4d0e62e6e9"),
  place("canada", "CA", 51.3217, -116.186, "photo-1503614472-8c93d56e92ce"),
  place("brazil", "BR", -22.9068, -43.1729, "photo-1483729558449-99ef09a8c325"),
  place("australia", "AU", -33.8688, 151.2093, "photo-1506973035872-a4ec16b8e8d9"),
]
