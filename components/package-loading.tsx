"use client"

import { useI18n } from "@/components/i18n-provider"

export function PackageLoading() {
  const { dict } = useI18n()
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 text-white/70">
      {dict.packageDetail.loading}
    </div>
  )
}
