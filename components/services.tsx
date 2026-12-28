import Link from "next/link"
import {
  ArrowRight,
  BookUser,
  Bus,
  Earth,
  FileBadge,
  HeartPulse,
  Luggage,
  MoonStar,
  Plane,
  Route,
  ShieldCheck,
  Stamp,
  Stethoscope,
  TrainFront,
  TreePalm,
  type LucideIcon,
} from "lucide-react"

import { GlassPanel } from "@/components/glass-panel"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { withLocale, type Locale } from "@/lib/i18n/config"
import { interpolate } from "@/lib/i18n/dictionaries"
import type { Dictionary } from "@/lib/i18n/types"
import { serviceIds, type ServiceId } from "@/lib/services"
import { getWhatsAppUrl } from "@/lib/site"

const serviceIcons: Record<ServiceId, LucideIcon> = {
  flights: Plane,
  trains: TrainFront,
  buses: Bus,
  visitVisa: Earth,
  apostille: FileBadge,
  tourPackages: Luggage,
  customTours: Route,
  kerala: TreePalm,
  medicalTourism: HeartPulse,
  umrah: MoonStar,
  insurance: ShieldCheck,
  passport: BookUser,
  visaStamping: Stamp,
  visaMedical: Stethoscope,
}

export function ServicesGrid({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const copy = dict.services
  const shortcuts: Partial<Record<ServiceId, { href: string; label: string }>> = {
    tourPackages: { href: withLocale(lang, "/packages"), label: copy.viewPackages },
    kerala: { href: `${withLocale(lang, "/")}#kerala`, label: copy.exploreKerala },
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {serviceIds.map((id) => {
        const item = copy.items[id]
        const Icon = serviceIcons[id]
        const shortcut = shortcuts[id]
        return (
          <li key={id}>
            <GlassPanel className="flex h-full flex-col p-6">
              <span className="grid size-11 place-items-center rounded-2xl bg-primary/15 text-primary">
                <Icon aria-hidden className="size-5" />
              </span>
              <h3 className="font-heading mt-4 text-xl leading-snug">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm">
                <a
                  href={getWhatsAppUrl(
                    interpolate(dict.whatsapp.serviceEnquiry, { service: item.title })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${copy.enquire}: ${item.title}`}
                  className="inline-flex items-center gap-1.5 font-medium text-primary hover:text-white"
                >
                  <WhatsAppIcon className="size-4" />
                  {copy.enquire}
                </a>
                {shortcut && (
                  <Link
                    href={shortcut.href}
                    className="inline-flex items-center gap-1 text-white/80 hover:text-white"
                  >
                    {shortcut.label}
                    <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
                  </Link>
                )}
              </div>
            </GlassPanel>
          </li>
        )
      })}
      <li className="sm:col-span-2 lg:col-span-1">
        <GlassPanel strong className="flex h-full flex-col justify-center p-6">
          <h3 className="font-heading text-2xl leading-snug text-balance">{copy.ctaTitle}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/75">{copy.ctaText}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <a
              href={getWhatsAppUrl(dict.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 font-medium text-white hover:bg-[#1ebe5d]"
            >
              <WhatsAppIcon className="size-4" />
              {dict.hero.chat}
            </a>
            <Link
              href={withLocale(lang, "/contact")}
              className="inline-flex items-center gap-1 text-white/80 hover:text-white"
            >
              {dict.nav.contact}
              <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </GlassPanel>
      </li>
    </ul>
  )
}
