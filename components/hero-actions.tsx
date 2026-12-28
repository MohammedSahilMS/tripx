"use client"

import { useRouter } from "next/navigation"

import { useI18n } from "@/components/i18n-provider"
import { LiquidGlassButton } from "@/components/ui/liquid-glass"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { getWhatsAppUrl } from "@/lib/site"

export function HeroActions() {
  const router = useRouter()
  const { dict, href } = useI18n()

  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <LiquidGlassButton
        appearance="dark"
        material="clear"
        interactive
        refraction={18}
        dispersion={0}
        blur={0}
        className="text-white"
        onClick={() => router.push(href("/packages"))}
      >
        {dict.hero.explore}
      </LiquidGlassButton>
      <a
        href={getWhatsAppUrl(dict.whatsapp.defaultMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-medium text-white"
      >
        <WhatsAppIcon className="size-4" />
        {dict.hero.chat}
      </a>
    </div>
  )
}
