"use client"

import { useI18n } from "@/components/i18n-provider"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { getWhatsAppUrl } from "@/lib/site"

export function WhatsAppFloat() {
  const { dict } = useI18n()

  return (
    <a
      href={getWhatsAppUrl(dict.whatsapp.defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.whatsapp.floatLabel}
      className="fixed end-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] focus-visible:ring-3 focus-visible:ring-[#25D366]/50"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
