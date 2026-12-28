"use client"

import type { ReactNode } from "react"
import Link from "next/link"

import { LiquidGlassButton } from "@/components/ui/liquid-glass"

export function LiquidCta({
  href,
  children,
  className,
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <LiquidGlassButton
      asChild
      appearance="dark"
      material="clear"
      interactive
      refraction={16}
      dispersion={0}
      blur={0}
      className={className}
    >
      <Link href={href}>{children}</Link>
    </LiquidGlassButton>
  )
}
