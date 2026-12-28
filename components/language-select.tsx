"use client"

import { usePathname, useRouter } from "next/navigation"

import { useI18n } from "@/components/i18n-provider"
import {
  localeLabels,
  locales,
  stripLocale,
  withLocale,
  type Locale,
} from "@/lib/i18n/config"

export function LanguageSelect() {
  const { locale, dict } = useI18n()
  const pathname = usePathname()
  const router = useRouter()

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{dict.nav.language}</span>
      <select
        value={locale}
        aria-label={dict.nav.language}
        onChange={(event) => {
          const nextLocale = event.target.value as Locale
          router.push(withLocale(nextLocale, stripLocale(pathname)))
        }}
        className="h-9 rounded-full border border-white/15 bg-white/8 px-3 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-white/50"
      >
        {locales.map((item) => (
          <option key={item} value={item} className="bg-[#0b1720] text-white">
            {localeLabels[item]}
          </option>
        ))}
      </select>
    </label>
  )
}
