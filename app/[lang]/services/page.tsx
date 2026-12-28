import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ServicesGrid } from "@/components/services"
import { isLocale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/dictionaries"

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return { title: "Services" }
  const dict = getDictionary(lang)
  return {
    title: dict.services.listTitle,
    description: `${dict.services.lead} ${dict.services.intro}`,
  }
}

export default async function ServicesPage({
  params,
}: PageProps<"/[lang]/services">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const copy = dict.services

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="max-w-3xl">
        <p className="text-sm tracking-[0.2em] text-primary uppercase">{copy.eyebrow}</p>
        <h1 className="font-heading mt-2 text-4xl leading-tight text-balance md:text-5xl">{copy.title}</h1>
        <p className="mt-4 text-lg text-white/90">{copy.lead}</p>
        <p className="mt-3 text-white/75">{copy.intro}</p>
      </header>

      <section className="mt-12">
        <h2 className="font-heading mb-6 text-3xl">{copy.listTitle}</h2>
        <ServicesGrid lang={lang} dict={dict} />
      </section>
    </div>
  )
}
