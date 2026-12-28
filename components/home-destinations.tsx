import Link from "next/link"

import {
  DestinationGlobe,
  type GlobeDestination,
} from "@/components/destination-globe"
import { withLocale, type Locale } from "@/lib/i18n/config"
import { interpolate, localizePackage } from "@/lib/i18n/dictionaries"
import type { Dictionary } from "@/lib/i18n/types"
import { globePins, globePlaces } from "@/lib/globe-destinations"
import { packages } from "@/lib/packages"
import { getWhatsAppUrl } from "@/lib/site"

export function HomeDestinations({
  lang,
  dict,
}: {
  lang: Locale
  dict: Dictionary
}) {
  const packageItems: GlobeDestination[] = packages.flatMap((item) => {
    const pin = globePins[item.slug]
    if (!pin) return []
    const copy = localizePackage(item, dict)
    return [
      {
        id: item.slug,
        name: copy.title,
        summary: copy.summary,
        city: copy.destination,
        country: pin.country,
        lat: pin.lat,
        lng: pin.lng,
        image: item.image,
        duration: copy.duration,
        priceFrom: item.priceFrom,
        href: withLocale(lang, `/packages/${item.slug}`),
        rating: item.rating,
      },
    ]
  })

  const placeItems: GlobeDestination[] = globePlaces.flatMap((place) => {
    const copy = dict.globePlaces[place.id]
    if (!copy) return []
    return [
      {
        id: place.id,
        name: copy.name,
        summary: copy.summary,
        city: copy.city,
        country: place.country,
        lat: place.lat,
        lng: place.lng,
        image: place.image,
        duration: dict.home.globe.custom,
        href: getWhatsAppUrl(
          interpolate(dict.whatsapp.destinationEnquiry, { place: copy.name })
        ),
        external: true,
        cta: dict.home.globe.enquire,
      },
    ]
  })

  return (
    <DestinationGlobe
      items={[...packageItems, ...placeItems]}
      heading={dict.home.destinationsTitle}
      caption={dict.home.destinationsCaption}
      labels={{
        ...dict.home.globe,
        from: dict.packages.from,
      }}
      action={
        <Link
          href={withLocale(lang, "/packages")}
          className="text-sm font-medium text-primary"
        >
          {dict.home.viewAll}
        </Link>
      }
    />
  )
}
