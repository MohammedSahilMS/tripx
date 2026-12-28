import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PackagesGrid } from "@/components/packages-grid"
import { isLocale } from "@/lib/i18n/config"
import { getDictionary, localizePackage } from "@/lib/i18n/dictionaries"
import { packages } from "@/lib/packages"

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/packages">): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return { title: "Packages" }
  const dict = getDictionary(lang)
  return {
    title: dict.packages.title,
    description: dict.packages.intro,
  }
}

export default async function PackagesPage({
  params,
}: PageProps<"/[lang]/packages">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const localized = packages.map((item) => localizePackage(item, dict))

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm tracking-[0.2em] text-primary uppercase">
        {dict.brand.name}
      </p>
      <h1 className="font-heading mt-2 text-4xl md:text-5xl">
        {dict.packages.title}
      </h1>
      <p className="mt-3 max-w-2xl text-white/70">{dict.packages.intro}</p>
      <div className="mt-10">
        <PackagesGrid items={localized} />
      </div>
    </div>
  )
}
