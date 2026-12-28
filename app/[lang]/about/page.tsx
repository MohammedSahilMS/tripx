import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import {
  Compass,
  HandHeart,
  Heart,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react"

import { GlassPanel } from "@/components/glass-panel"
import { isLocale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/dictionaries"
import { unsplash } from "@/lib/site"

const valueIcons = [HandHeart, Compass, ShieldCheck, Wallet, Heart, Sparkles]

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return { title: "About" }
  const dict = getDictionary(lang)
  return {
    title: dict.nav.about,
    description: `${dict.brand.name}: ${dict.brand.tagline} ${dict.brand.intro}`,
  }
}

export default async function AboutPage({
  params,
}: PageProps<"/[lang]/about">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-sm tracking-[0.2em] text-primary uppercase">
            {dict.about.eyebrow}
          </p>
          <h1 className="font-heading mt-2 text-4xl md:text-5xl">
            {dict.brand.tagline}
          </h1>
          <p className="mt-4 text-white/75">{dict.brand.intro}</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image
            src={unsplash("photo-1469854523086-cc02fe5d8800", 1400)}
            alt={dict.about.imageAlt}
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <GlassPanel className="p-6 md:p-8">
          <p className="text-sm tracking-[0.2em] text-primary uppercase">
            {dict.brand.visionTitle}
          </p>
          <h2 className="font-heading mt-3 text-3xl">{dict.brand.visionLead}</h2>
          <p className="mt-4 text-white/75">{dict.brand.vision}</p>
        </GlassPanel>
        <GlassPanel strong className="p-6 md:p-8">
          <p className="text-sm tracking-[0.2em] text-primary uppercase">
            {dict.brand.missionTitle}
          </p>
          <h2 className="font-heading mt-3 text-3xl">{dict.brand.missionLead}</h2>
          <p className="mt-4 text-white/75">{dict.brand.mission}</p>
        </GlassPanel>
      </div>

      <GlassPanel className="mt-12 p-6 md:p-8">
        <p className="text-sm tracking-[0.2em] text-primary uppercase">
          {dict.brand.ideologyTitle}
        </p>
        <h2 className="font-heading mt-3 text-3xl">{dict.brand.ideologyLead}</h2>
        <p className="mt-4 max-w-3xl text-white/75">{dict.brand.ideology}</p>
      </GlassPanel>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {dict.brand.values.map((item, index) => {
          const Icon = valueIcons[index]
          return (
            <GlassPanel key={item.title} className="p-6">
              <Icon className="size-5 text-primary" />
              <h3 className="mt-4 font-heading text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm text-white/70">{item.text}</p>
            </GlassPanel>
          )
        })}
      </div>
    </div>
  )
}
