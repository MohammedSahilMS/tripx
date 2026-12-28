import { KeralaMap } from "@/components/kerala-map"
import { interpolate } from "@/lib/i18n/dictionaries"
import type { Dictionary } from "@/lib/i18n/types"
import { keralaDistrictGuides } from "@/lib/kerala-places"
import { getWhatsAppUrl } from "@/lib/site"

export function HomeKerala({ dict }: { dict: Dictionary }) {
  const items = keralaDistrictGuides.flatMap((district) => {
    const copy = dict.keralaDistricts?.[district.id]
    if (!copy) return []
    return [
      {
        id: district.id,
        name: copy.name,
        mapName: district.mapName,
        history: copy.history,
        famousFor: copy.famousFor,
        lat: district.lat,
        lng: district.lng,
        image: district.image,
        backdrop: district.backdrop,
        href: getWhatsAppUrl(
          interpolate(dict.whatsapp.keralaEnquiry, { place: copy.name })
        ),
        attractions: district.attractions.flatMap((attraction) => {
          const attractionCopy = copy.attractions[attraction.id]
          if (!attractionCopy) return []
          return [
            {
              id: attraction.id,
              name: attractionCopy.name,
              summary: attractionCopy.summary,
              image: attraction.image,
            },
          ]
        }),
      },
    ]
  })

  return (
    <KeralaMap
      items={items}
      eyebrow={dict.home.keralaEyebrow}
      heading={dict.home.keralaTitle}
      caption={dict.home.keralaCaption}
      labels={dict.home.kerala}
    />
  )
}
