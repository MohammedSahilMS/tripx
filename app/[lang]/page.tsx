import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowRight,
  Compass,
  HandHeart,
  Heart,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react"

import { GlassPanel } from "@/components/glass-panel"
import { HeroActions } from "@/components/hero-actions"
import { HomeDestinations } from "@/components/home-destinations"
import { HomeKerala } from "@/components/home-kerala"
import { PackageCard } from "@/components/package-card"
import { ServicesGrid } from "@/components/services"
import { isLocale, withLocale } from "@/lib/i18n/config"
import { getDictionary, localizePackage } from "@/lib/i18n/dictionaries"
import { getFeaturedPackages } from "@/lib/packages"
import { unsplash } from "@/lib/site"

const valueIcons = [HandHeart, Compass, ShieldCheck, Wallet, Heart, Sparkles]

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const dict = getDictionary(lang)
  const featured = getFeaturedPackages().map((item) =>
    localizePackage(item, dict)
  )

  return (
    <div className="pb-16">
      <section className="relative mx-auto mt-6 max-w-6xl px-4">
        <div className="relative min-h-[78vh] overflow-hidden rounded-[2rem]">
          <Image
            src={unsplash("photo-1476514525535-07fb3b4ae5f1", 2000)}
            alt={dict.hero.imageAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071018] via-[#071018]/35 to-black/20" />
          <div className="relative flex min-h-[78vh] flex-col justify-end p-6 md:p-12">
            <GlassPanel strong className="max-w-2xl p-6 md:p-8">
              <p className="text-sm tracking-[0.24em] text-primary uppercase">
                {dict.brand.name}
              </p>
              <h1 className="font-heading mt-3 text-4xl leading-tight text-balance md:text-6xl">
                {dict.brand.tagline}
              </h1>
              <p className="mt-4 max-w-xl text-base text-white/75 md:text-lg">
                {dict.brand.intro}
              </p>
              <HeroActions />
            </GlassPanel>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto mt-16 max-w-6xl scroll-mt-24 px-4">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm tracking-[0.2em] text-primary uppercase">
            {dict.services.listTitle} · {dict.services.eyebrow}
          </p>
          <h2 className="font-heading mt-2 text-3xl leading-tight text-balance md:text-4xl">
            {dict.services.title}
          </h2>
          <p className="mt-3 text-white/90">{dict.services.lead}</p>
          <p className="mt-2 text-sm text-white/75 md:text-base">{dict.services.intro}</p>
        </div>
        <ServicesGrid lang={lang} dict={dict} />
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm tracking-[0.2em] text-primary uppercase">
              {dict.brand.ideologyLead}
            </p>
            <h2 className="font-heading mt-2 text-3xl md:text-4xl">
              {dict.home.valuesTitle}
            </h2>
          </div>
          <Link
            href={withLocale(lang, "/about")}
            className="inline-flex items-center gap-1 text-sm text-primary"
          >
            {dict.home.visionLink}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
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
      </section>

      <section id="kerala" className="mx-auto mt-20 max-w-7xl scroll-mt-24 px-3 md:px-4">
        <HomeKerala dict={dict} />
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm tracking-[0.2em] text-primary uppercase">
              {dict.home.featured}
            </p>
            <h2 className="font-heading mt-2 text-3xl md:text-4xl">
              {dict.home.packagesTitle}
            </h2>
          </div>
          <Link
            href={withLocale(lang, "/packages")}
            className="inline-flex items-center gap-1 text-sm text-primary"
          >
            {dict.home.viewAll}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((item) => (
            <PackageCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl gap-4 px-4 md:grid-cols-2">
        <GlassPanel className="p-6 md:p-8">
          <p className="text-sm tracking-[0.2em] text-primary uppercase">
            {dict.brand.visionTitle}
          </p>
          <h2 className="font-heading mt-3 text-2xl md:text-3xl">
            {dict.brand.visionLead}
          </h2>
          <p className="mt-4 text-sm text-white/70">{dict.brand.vision}</p>
        </GlassPanel>
        <GlassPanel strong className="p-6 md:p-8">
          <p className="text-sm tracking-[0.2em] text-primary uppercase">
            {dict.brand.missionTitle}
          </p>
          <h2 className="font-heading mt-3 text-2xl md:text-3xl">
            {dict.brand.missionLead}
          </h2>
          <p className="mt-4 text-sm text-white/70">{dict.brand.mission}</p>
        </GlassPanel>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-3 md:px-4">
        <HomeDestinations lang={lang} dict={dict} />
      </section>
    </div>
  )
}
