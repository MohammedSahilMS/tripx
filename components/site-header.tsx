"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"

import { BrandWordmark } from "@/components/brand-wordmark"
import { useI18n } from "@/components/i18n-provider"
import { LanguageSelect } from "@/components/language-select"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { LiquidGlass } from "@/components/ui/liquid-glass"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { stripLocale } from "@/lib/i18n/config"
import { getWhatsAppUrl } from "@/lib/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const { dict, href, locale } = useI18n()
  const currentPath = stripLocale(pathname)

  const links = [
    { href: href("/"), path: "/", label: dict.nav.home },
    { href: href("/packages"), path: "/packages", label: dict.nav.packages },
    { href: href("/services"), path: "/services", label: dict.nav.services },
    { href: href("/about"), path: "/about", label: dict.nav.about },
    { href: href("/contact"), path: "/contact", label: dict.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <LiquidGlass
        appearance="dark"
        material="clear"
        refraction={22}
        dispersion={0}
        blur={0}
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-4 py-2.5 md:px-6"
      >
        <Link href={href("/")} className="flex min-w-0 items-center">
          <BrandWordmark name={dict.brand.name} />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.href}
              className={cn(
                "rounded-full px-2.5 py-1.5 text-sm whitespace-nowrap text-white/75 lg:px-3 transition-colors hover:bg-white/10 hover:text-white",
                currentPath === link.path && "bg-white/12 text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSelect />
          <Button
            asChild
            className="hidden rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5d] lg:inline-flex"
          >
            <a
              href={getWhatsAppUrl(dict.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4" />
              {dict.nav.whatsapp}
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full md:hidden"
                aria-label={dict.nav.openMenu}
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side={locale === "ar" ? "left" : "right"}
              className="border-white/15 bg-transparent"
            >
              <SheetHeader>
                <SheetTitle className="pr-10">
                  <BrandWordmark name={dict.brand.name} />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-2 px-4">
                {links.map((link) => (
                  <SheetClose key={link.path} asChild>
                    <Link
                      href={link.href}
                      className="rounded-xl px-3 py-2 text-base hover:bg-white/10"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                <a
                  href={getWhatsAppUrl(dict.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-medium text-white"
                >
                  <WhatsAppIcon className="size-4" />
                  {dict.hero.chat}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </LiquidGlass>
    </header>
  )
}
