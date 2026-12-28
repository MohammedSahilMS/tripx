import { ar } from "@/lib/i18n/messages/ar"
import { en } from "@/lib/i18n/messages/en"
import { hi } from "@/lib/i18n/messages/hi"
import type { Locale } from "@/lib/i18n/config"
import type { Dictionary } from "@/lib/i18n/types"
import type { TravelPackage } from "@/lib/packages"

const dictionaries: Record<Locale, Dictionary> = { en, ar, hi }

export function getDictionary(locale: Locale) {
  return dictionaries[locale]
}

export function interpolate(
  template: string,
  values: Record<string, string>
) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "")
}

export function localizePackage(item: TravelPackage, dict: Dictionary) {
  const copy = dict.packageCopy[item.slug]
  if (!copy) return item
  return {
    ...item,
    ...copy,
  }
}
