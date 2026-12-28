"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock3, MapPin, Star } from "lucide-react"

import { useI18n } from "@/components/i18n-provider"
import { Badge } from "@/components/ui/badge"
import { GlassPanel } from "@/components/glass-panel"
import type { TravelPackage } from "@/lib/packages"

export function PackageCard({ item }: { item: TravelPackage }) {
  const { dict, href } = useI18n()

  return (
    <Link href={href(`/packages/${item.slug}`)} className="group block h-full">
      <GlassPanel className="flex h-full flex-col p-3">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
          <Badge className="absolute top-3 start-3 bg-black/50 text-white">
            {dict.packages.categories[item.category]}
          </Badge>
        </div>
        <div className="flex flex-1 flex-col gap-3 px-2 pt-4 pb-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-heading text-xl leading-tight">{item.title}</h3>
            <span className="inline-flex items-center gap-1 text-sm text-primary">
              <Star className="size-3.5 fill-current" />
              {item.rating}
            </span>
          </div>
          <p className="line-clamp-2 text-sm text-white/70">{item.summary}</p>
          <div className="mt-auto flex flex-wrap items-center gap-3 text-xs text-white/65">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" />
              {item.destination}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="size-3.5" />
              {item.duration}
            </span>
          </div>
          <p className="text-sm font-medium text-primary">
            {dict.packages.from} {item.priceFrom}
          </p>
        </div>
      </GlassPanel>
    </Link>
  )
}
