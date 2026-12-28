import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { Check, Clock3, MapPin, Star } from "lucide-react"

import { GlassPanel } from "@/components/glass-panel"
import { LiquidCta } from "@/components/liquid-cta"
import { PackageLoading } from "@/components/package-loading"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { isLocale, locales, withLocale } from "@/lib/i18n/config"
import {
  getDictionary,
  interpolate,
  localizePackage,
} from "@/lib/i18n/dictionaries"
import { getPackageBySlug, packages } from "@/lib/packages"
import { getWhatsAppUrl } from "@/lib/site"

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    packages.map((item) => ({ lang, slug: item.slug }))
  )
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/packages/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params
  const item = getPackageBySlug(slug)

  if (!isLocale(lang)) {
    return { title: "Package not found" }
  }

  const dict = getDictionary(lang)
  if (!item) {
    return { title: dict.packageDetail.notFound }
  }

  const copy = localizePackage(item, dict)
  return {
    title: copy.title,
    description: copy.summary,
  }
}

export default async function PackageDetailPage({
  params,
}: PageProps<"/[lang]/packages/[slug]">) {
  const { lang, slug } = await params
  if (!isLocale(lang) || !getPackageBySlug(slug)) notFound()

  return (
    <Suspense fallback={<PackageLoading />}>
      <PackageDetail params={params} />
    </Suspense>
  )
}

async function PackageDetail({
  params,
}: {
  params: PageProps<"/[lang]/packages/[slug]">["params"]
}) {
  const { lang, slug } = await params
  if (!isLocale(lang)) notFound()

  const dict = getDictionary(lang)
  const source = getPackageBySlug(slug)
  if (!source) notFound()

  const item = localizePackage(source, dict)
  const enquiry = interpolate(dict.whatsapp.enquiry, {
    title: item.title,
    duration: item.duration,
  })

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Link href={withLocale(lang, "/packages")} className="text-sm text-primary">
        {dict.packageDetail.back}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
            <Image
              src={item.image}
              alt={item.title}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {item.gallery.map((image) => (
              <div
                key={image}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl"
              >
                <Image
                  src={image}
                  alt={`${item.title} ${dict.packageDetail.gallery}`}
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <GlassPanel strong className="h-fit p-6 md:p-8">
          <p className="text-sm tracking-[0.2em] text-primary uppercase">
            {dict.packages.categories[item.category]}
          </p>
          <h1 className="font-heading mt-2 text-4xl">{item.title}</h1>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-white/70">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-4" />
              {item.destination}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="size-4" />
              {item.duration}
            </span>
            <span className="inline-flex items-center gap-1 text-primary">
              <Star className="size-4 fill-current" />
              {item.rating} ({item.reviews})
            </span>
          </div>
          <p className="mt-4 text-white/75">{item.summary}</p>
          <p className="mt-6 text-2xl font-medium text-primary">
            {dict.packages.from} {item.priceFrom}
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={getWhatsAppUrl(enquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-medium text-white"
            >
              <WhatsAppIcon className="size-4" />
              {dict.packageDetail.enquire}
            </a>
            <LiquidCta href={withLocale(lang, "/contact")} className="w-full">
              {dict.packageDetail.custom}
            </LiquidCta>
          </div>
        </GlassPanel>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <GlassPanel className="p-6">
          <h2 className="font-heading text-2xl">{dict.packageDetail.highlights}</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            {item.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 text-primary" />
                {highlight}
              </li>
            ))}
          </ul>
        </GlassPanel>
        <GlassPanel className="p-6">
          <h2 className="font-heading text-2xl">{dict.packageDetail.included}</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            {item.includes.map((entry) => (
              <li key={entry} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 text-primary" />
                {entry}
              </li>
            ))}
          </ul>
        </GlassPanel>
      </div>

      <GlassPanel className="mt-6 p-6">
        <h2 className="font-heading text-2xl">{dict.packageDetail.itinerary}</h2>
        <div className="mt-6 space-y-5">
          {item.itinerary.map((stop) => (
            <div key={stop.day} className="border-s border-white/15 ps-4">
              <p className="text-xs tracking-[0.18em] text-primary uppercase">
                {stop.day}
              </p>
              <h3 className="mt-1 text-lg font-medium">{stop.title}</h3>
              <p className="mt-1 text-sm text-white/70">{stop.detail}</p>
            </div>
          ))}
        </div>
      </GlassPanel>
    </div>
  )
}
