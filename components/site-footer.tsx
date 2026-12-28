"use client"

import Link from "next/link"

import { ContactDetails } from "@/components/contact-details"
import { useI18n } from "@/components/i18n-provider"
import { GlassPanel } from "@/components/glass-panel"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { getWhatsAppUrl } from "@/lib/site"

export function SiteFooter() {
  const { dict, href } = useI18n()

  return (
    <footer className="mt-auto px-4 pb-8">
      <GlassPanel className="mx-auto grid max-w-6xl gap-8 px-6 py-8 md:grid-cols-3">
        <div>
          <p className="font-heading text-2xl">{dict.brand.name}</p>
          <p className="mt-2 max-w-sm text-sm text-white/70">
            {dict.brand.tagline} {dict.brand.ideologyLead}
          </p>
        </div>
        <div className="text-sm text-white/75">
          <p className="mb-3 font-medium text-white">{dict.footer.explore}</p>
          <div className="flex flex-col gap-2">
            <Link href={href("/packages")} className="hover:text-white">
              {dict.footer.travelPackages}
            </Link>
            <Link href={href("/services")} className="hover:text-white">
              {dict.services.listTitle}
            </Link>
            <Link href={href("/about")} className="hover:text-white">
              {dict.footer.aboutUs}
            </Link>
            <Link href={href("/contact")} className="hover:text-white">
              {dict.footer.contact}
            </Link>
          </div>
        </div>
        <div className="text-sm text-white/75">
          <p className="mb-3 font-medium text-white">{dict.footer.talk}</p>
          <ContactDetails contact={dict.contact} />
          <a
            href={getWhatsAppUrl(dict.whatsapp.defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-white"
          >
            <WhatsAppIcon className="size-4" />
            {dict.footer.message}
          </a>
        </div>
      </GlassPanel>
    </footer>
  )
}
