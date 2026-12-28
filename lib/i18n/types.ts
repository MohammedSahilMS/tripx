import type { PackageCategory } from "@/lib/packages"
import type { ServiceId } from "@/lib/services"

export type PackageCopy = {
  title: string
  destination: string
  duration: string
  summary: string
  highlights: string[]
  includes: string[]
  itinerary: { day: string; title: string; detail: string }[]
}

export type Dictionary = {
  meta: {
    title: string
    description: string
  }
  brand: {
    name: string
    tagline: string
    intro: string
    visionTitle: string
    visionLead: string
    vision: string
    missionTitle: string
    missionLead: string
    mission: string
    ideologyTitle: string
    ideologyLead: string
    ideology: string
    values: { title: string; text: string }[]
  }
  nav: {
    home: string
    packages: string
    services: string
    about: string
    contact: string
    whatsapp: string
    openMenu: string
    language: string
  }
  hero: {
    explore: string
    chat: string
    imageAlt: string
  }
  home: {
    valuesTitle: string
    visionLink: string
    featured: string
    packagesTitle: string
    viewAll: string
    destinationsTitle: string
    destinationsCaption: string
    destinations: {
      santorini: string
      maldives: string
      bali: string
      swiss: string
    }
    globe: {
      previous: string
      next: string
      pin: string
      place: string
      places: string
      country: string
      countries: string
      explore: string
      enquire: string
      custom: string
    }
    keralaEyebrow: string
    keralaTitle: string
    keralaCaption: string
    kerala: {
      previous: string
      next: string
      pin: string
      district: string
      districts: string
      history: string
      famousFor: string
      placesToVisit: string
      enquire: string
    }
  }
  services: {
    eyebrow: string
    title: string
    lead: string
    intro: string
    listTitle: string
    enquire: string
    viewPackages: string
    exploreKerala: string
    ctaTitle: string
    ctaText: string
    items: Record<ServiceId, { title: string; text: string }>
  }
  about: {
    eyebrow: string
    imageAlt: string
  }
  packages: {
    title: string
    intro: string
    from: string
    categories: Record<PackageCategory | "all", string>
  }
  packageDetail: {
    back: string
    highlights: string
    included: string
    itinerary: string
    enquire: string
    custom: string
    loading: string
    notFound: string
    gallery: string
    reviews: string
  }
  contact: {
    title: string
    description: string
    heading: string
    intro: string
    openChat: string
    address: string
    phoneLabel: string
    emailLabel: string
    addressLabel: string
    formTitle: string
    formIntro: string
    name: string
    namePlaceholder: string
    destination: string
    destinationPlaceholder: string
    message: string
    messagePlaceholder: string
    send: string
    hello: string
    nameLine: string
    interestLine: string
    defaultMessage: string
  }
  footer: {
    explore: string
    travelPackages: string
    aboutUs: string
    contact: string
    talk: string
    message: string
  }
  whatsapp: {
    defaultMessage: string
    floatLabel: string
    enquiry: string
    keralaEnquiry: string
    destinationEnquiry: string
    serviceEnquiry: string
  }
  notFound: {
    title: string
    body: string
    browse: string
  }
  packageCopy: Record<string, PackageCopy>
  globePlaces: Record<string, { name: string; city: string; summary: string }>
  keralaDistricts: Record<
    string,
    {
      name: string
      history: string
      famousFor: string[]
      attractions: Record<string, { name: string; summary: string }>
    }
  >
}
