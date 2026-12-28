export const locales = ["en", "ar", "hi"] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "en"

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
  hi: "हिन्दी",
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

export function stripLocale(pathname: string) {
  const segments = pathname.split("/")
  if (isLocale(segments[1] ?? "")) {
    const rest = `/${segments.slice(2).join("/")}`
    return rest === "/" ? "/" : rest.replace(/\/$/, "") || "/"
  }
  return pathname || "/"
}

export function withLocale(locale: Locale, path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`
  if (locale === defaultLocale) return normalized
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`
}

export function localeDirection(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr"
}
