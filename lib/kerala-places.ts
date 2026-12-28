import { unsplash } from "@/lib/site"

export type KeralaAttraction = {
  id: string
  image: string
}

export type KeralaDistrictGuide = {
  id: string
  mapName: string
  lat: number
  lng: number
  image: string
  backdrop?: string
  attractions: KeralaAttraction[]
}

function commons(file: string, width = 1200) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`
}

export const keralaDistrictGuides: KeralaDistrictGuide[] = [
  {
    id: "kasaragod",
    mapName: "Kasaragod",
    lat: 12.5,
    lng: 74.99,
    image: commons("SeaFromBakel.jpg"),
    backdrop: commons("Bekal Fort.jpg", 1800),
    attractions: [
      { id: "bekal-fort", image: commons("Bekal Fort.jpg") },
      { id: "bekal-shore", image: commons("Bekal shore.jpg") },
      { id: "ranipuram", image: commons("Ranipuram.jpg") },
    ],
  },
  {
    id: "kannur",
    mapName: "Kannur",
    lat: 11.8745,
    lng: 75.3704,
    image: commons("Muzhappilangad Drive-in Beach 2.jpg"),
    backdrop: commons("Theyyam performer in Kannur.jpg", 1800),
    attractions: [
      { id: "theyyam", image: commons("Theyyam performer in Kannur.jpg") },
      { id: "st-angelo", image: commons("St. Angelo Fort.jpg") },
      { id: "muzhappilangad", image: commons("Muzhappilangad Drive-in Beach 2.jpg") },
    ],
  },
  {
    id: "wayanad",
    mapName: "Wayanad",
    lat: 11.685,
    lng: 76.132,
    image: commons("Soochipara Falls.jpg"),
    backdrop: commons("Chembra Peak.jpg", 1800),
    attractions: [
      { id: "chembra", image: commons("Chembra Peak.jpg") },
      { id: "edakkal", image: commons("Edakkal Caves.jpg") },
      { id: "soochipara", image: commons("Soochipara Falls.jpg") },
      { id: "banasura", image: commons("Banasura Sagar Dam.jpg") },
    ],
  },
  {
    id: "kozhikode",
    mapName: "Kozhikode",
    lat: 11.2588,
    lng: 75.7804,
    // Composite of Commons "Kerala biriyani.JPG" (Shobha Elizabeth John) and
    // "Halwa at Mitayi street clt.jpg" (Fotokannan), both CC BY-SA 4.0.
    image: "/kerala/kozhikode-biryani-halwa.jpg",
    backdrop: commons("Calicut Beach.jpg", 1800),
    attractions: [
      { id: "kozhikode-beach", image: commons("Calicut Beach.jpg") },
      { id: "kappad", image: commons("Kappad Beach.jpg") },
      { id: "beypore", image: commons("Beypore.jpg") },
    ],
  },
  {
    id: "malappuram",
    mapName: "Malappuram",
    lat: 11.051,
    lng: 76.0711,
    image: commons("Kadalundi Bird Sanctuary.jpg"),
    backdrop: commons("Adyanpara Waterfalls.jpg", 1800),
    attractions: [
      { id: "adyanpara", image: commons("Adyanpara Waterfalls.jpg") },
      { id: "nilambur", image: commons("Nilambur.jpg") },
      { id: "kadalundi", image: commons("Kadalundi Bird Sanctuary.jpg") },
      { id: "kottakkal", image: commons("Kottakkal Arya Vaidya Sala.jpg") },
    ],
  },
  {
    id: "palakkad",
    mapName: "Palakkad",
    lat: 10.7867,
    lng: 76.6548,
    image: commons("Palakkad Fort.jpg"),
    backdrop: commons("Malampuzha Dam.jpg", 1800),
    attractions: [
      { id: "palakkad-fort", image: commons("Palakkad Fort.jpg") },
      { id: "malampuzha", image: commons("Malampuzha Dam.jpg") },
      { id: "silent-valley", image: commons("Silent Valley National Park.jpg") },
      { id: "nelliyampathy", image: commons("Nelliyampathy.jpg") },
    ],
  },
  {
    id: "thrissur",
    mapName: "Thrissur",
    lat: 10.5276,
    lng: 76.2144,
    image: commons("Vadakkunnathan Temple Thrissur.jpg"),
    backdrop: commons("Thrissurpooram.jpg", 1800),
    attractions: [
      { id: "vadakkunnathan", image: commons("Vadakkunnathan Temple Thrissur.jpg") },
      { id: "pooram", image: commons("Thrissurpooram.jpg") },
      { id: "athirappilly", image: commons("Athirappilly Waterfalls.jpg") },
      { id: "guruvayur", image: commons("Guruvayur Temple.jpg") },
      { id: "peechi", image: commons("Peechi Dam.jpg") },
    ],
  },
  {
    id: "ernakulam",
    mapName: "Ernakulam",
    lat: 9.9312,
    lng: 76.2673,
    image: commons("Mattancherry Palace DSC 0899.JPG"),
    backdrop: commons("Kochi chinese fishing-net-20080215-01a.jpg", 1800),
    attractions: [
      { id: "fort-kochi", image: commons("Fort Kochi.jpg") },
      { id: "fishing-nets", image: commons("Kochi chinese fishing-net-20080215-01a.jpg") },
      { id: "mattancherry", image: commons("Mattancherry Palace DSC 0899.JPG") },
      { id: "jew-town", image: commons("Jewish synagouge kochi india.jpg") },
      { id: "marine-drive", image: commons("Kochi Marine Drive.jpg") },
      { id: "cherai", image: commons("Cherai Beach.jpg") },
    ],
  },
  {
    id: "idukki",
    mapName: "Idukki",
    lat: 10.0889,
    lng: 77.0595,
    image: commons("Ramakkalmedu.jpg"),
    backdrop: commons("Tea plantation in Munnar.jpg", 1800),
    attractions: [
      { id: "munnar", image: commons("Tea plantation in Munnar.jpg") },
      { id: "thekkady", image: commons("Thekkady.jpg") },
      { id: "idukki-dam", image: commons("Idukki009.jpg") },
      { id: "ramakkalmedu", image: commons("Ramakkalmedu.jpg") },
    ],
  },
  {
    id: "kottayam",
    mapName: "Kottayam",
    lat: 9.5916,
    lng: 76.5222,
    image: commons("Vembanad Lake.jpg"),
    backdrop: commons("Kumarakom.jpg", 1800),
    attractions: [
      { id: "kumarakom", image: commons("Kumarakom.jpg") },
      { id: "bird-sanctuary", image: commons("Kumarakom Bird Sanctuary.jpg") },
      { id: "vembanad", image: commons("Vembanad Lake.jpg") },
    ],
  },
  {
    id: "alappuzha",
    mapName: "Alappuzha",
    lat: 9.4981,
    lng: 76.3388,
    image: commons("Marari Beach.jpg"),
    backdrop: unsplash("photo-1602216056096-3b40cc0c9944", 1800),
    attractions: [
      { id: "backwaters", image: unsplash("photo-1602216056096-3b40cc0c9944", 1200) },
      { id: "alappuzha-beach", image: commons("Alappuzha Beach.jpg") },
      { id: "marari", image: commons("Marari Beach.jpg") },
    ],
  },
  {
    id: "pathanamthitta",
    mapName: "Pathanamthitta",
    lat: 9.2648,
    lng: 76.787,
    image: commons("Aranmula.jpg"),
    backdrop: commons("Aranmula Temple.JPG", 1800),
    attractions: [
      { id: "aranmula", image: commons("Aranmula Temple.JPG") },
      { id: "aranmula-boats", image: commons("Aranmula.jpg") },
      { id: "gavi", image: commons("Gavi, Kerala.jpg") },
    ],
  },
  {
    id: "kollam",
    mapName: "Kollam",
    lat: 8.8932,
    lng: 76.6141,
    image: commons("Ashtamudi Kerala.jpg"),
    backdrop: commons("Jatayu Earth Centre.jpg", 1800),
    attractions: [
      { id: "jatayu", image: commons("Jatayu Earth Centre.jpg") },
      { id: "ashtamudi", image: commons("Ashtamudi Kerala.jpg") },
      { id: "thenmala", image: commons("Thenmala Dam.jpg") },
    ],
  },
  {
    id: "thiruvananthapuram",
    mapName: "Thiruvananthapuram",
    lat: 8.5241,
    lng: 76.9366,
    image: commons("Kovalam Beach 1.JPG"),
    backdrop: commons("Padmanabhaswamy Temple.jpg", 1800),
    attractions: [
      { id: "padmanabhaswamy", image: commons("Padmanabhaswamy Temple.jpg") },
      { id: "kovalam", image: commons("Kovalam Beach 1.JPG") },
      { id: "varkala", image: commons("Varkala Cliff.jpg") },
      { id: "poovar", image: commons("Poovar.jpg") },
    ],
  },
]
