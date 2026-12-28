import type { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  Dancing_Script,
  Noto_Sans_Arabic,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google"

import { I18nProvider } from "@/components/i18n-provider"
import { ScrollPerf } from "@/components/scroll-perf"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { isLocale, localeDirection, locales } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/dictionaries"
import { unsplash } from "@/lib/site"

import "../globals.css"

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const brand = Dancing_Script({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["500"],
})

const arabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
})

const hindi = Noto_Sans_Devanagari({
  variable: "--font-hindi",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
})

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) {
    return { title: "Tripx Holidays" }
  }
  const dict = getDictionary(lang)
  return {
    title: {
      default: dict.meta.title,
      template: `%s · ${dict.meta.title}`,
    },
    description: dict.meta.description,
  }
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const dict = getDictionary(lang)

  return (
    <html
      lang={lang}
      dir={localeDirection(lang)}
      className={`dark ${jakarta.variable} ${brand.variable} ${arabic.variable} ${hindi.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col">
        <I18nProvider locale={lang} dict={dict}>
          <ScrollPerf />
          <div
            aria-hidden
            className="site-bg pointer-events-none fixed inset-0 -z-10"
            style={{
              backgroundImage: `linear-gradient(#07101866, #07101866), radial-gradient(circle at top, rgba(56,189,248,0.22), transparent 36%), radial-gradient(circle at 80% 20%, rgba(45,212,191,0.2), transparent 30%), url("${unsplash("photo-1507525428034-b723cf961d3e", 1400)}")`,
            }}
          />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
        </I18nProvider>
      </body>
    </html>
  )
}
