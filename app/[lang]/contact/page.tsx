import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ContactDetails } from "@/components/contact-details"
import { ContactForm } from "@/components/contact-form"
import { GlassPanel } from "@/components/glass-panel"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { isLocale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/dictionaries"
import { getWhatsAppUrl } from "@/lib/site"

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return { title: "Contact" }
  const dict = getDictionary(lang)
  return {
    title: dict.contact.title,
    description: dict.contact.description,
  }
}

export default async function ContactPage({
  params,
}: PageProps<"/[lang]/contact">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <p className="text-sm tracking-[0.2em] text-primary uppercase">
          {dict.contact.title}
        </p>
        <h1 className="font-heading mt-2 text-4xl md:text-5xl">
          {dict.contact.heading}
        </h1>
        <p className="mt-4 text-white/75">{dict.contact.intro}</p>
        <GlassPanel className="mt-8 space-y-5 p-6 text-sm text-white/75">
          <ContactDetails contact={dict.contact} />
          <a
            href={getWhatsAppUrl(dict.whatsapp.defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-white"
          >
            <WhatsAppIcon className="size-4" />
            {dict.contact.openChat}
          </a>
        </GlassPanel>
      </div>
      <GlassPanel strong className="p-6 md:p-8">
        <h2 className="font-heading text-2xl">{dict.contact.formTitle}</h2>
        <p className="mt-2 mb-6 text-sm text-white/70">{dict.contact.formIntro}</p>
        <ContactForm />
      </GlassPanel>
    </div>
  )
}
