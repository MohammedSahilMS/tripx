"use client"

import Link from "next/link"

import { useOptionalI18n } from "@/components/i18n-provider"
import { GlassPanel } from "@/components/glass-panel"
import { en } from "@/lib/i18n/messages/en"

export default function NotFound() {
  const i18n = useOptionalI18n()
  const dict = i18n?.dict ?? en
  const packagesHref = i18n?.href("/packages") ?? "/packages"

  return (
    <div className="mx-auto flex max-w-xl px-4 py-24">
      <GlassPanel className="w-full p-8 text-center">
        <h1 className="font-heading text-4xl">{dict.notFound.title}</h1>
        <p className="mt-3 text-white/70">{dict.notFound.body}</p>
        <Link
          href={packagesHref}
          className="mt-6 inline-flex rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
        >
          {dict.notFound.browse}
        </Link>
      </GlassPanel>
    </div>
  )
}
