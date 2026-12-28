export const serviceIds = [
  "flights",
  "trains",
  "buses",
  "visitVisa",
  "apostille",
  "tourPackages",
  "customTours",
  "kerala",
  "medicalTourism",
  "umrah",
  "insurance",
  "passport",
  "visaStamping",
  "visaMedical",
] as const

export type ServiceId = (typeof serviceIds)[number]
