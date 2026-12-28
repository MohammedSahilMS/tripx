import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

export function GlassPanel({
  className,
  strong = false,
  ...props
}: ComponentProps<"div"> & { strong?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-3xl",
        strong ? "glass-panel-strong" : "glass-panel",
        className
      )}
      {...props}
    />
  )
}
