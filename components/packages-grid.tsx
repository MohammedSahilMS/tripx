"use client"

import { useMemo, useState } from "react"

import { useI18n } from "@/components/i18n-provider"
import { PackageCard } from "@/components/package-card"
import { Button } from "@/components/ui/button"
import { categories, type PackageCategory, type TravelPackage } from "@/lib/packages"

export function PackagesGrid({ items }: { items: TravelPackage[] }) {
  const { dict } = useI18n()
  const [category, setCategory] = useState<PackageCategory | "all">("all")

  const visible = useMemo(() => {
    if (category === "all") return items
    return items.filter((item) => item.category === category)
  }, [category, items])

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <Button
            key={item.id}
            variant={category === item.id ? "default" : "outline"}
            className="rounded-full"
            onClick={() => setCategory(item.id)}
          >
            {dict.packages.categories[item.id]}
          </Button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((item) => (
          <PackageCard key={item.slug} item={item} />
        ))}
      </div>
    </div>
  )
}
