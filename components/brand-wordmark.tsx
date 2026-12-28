import { cn } from "@/lib/utils"

export function BrandWordmark({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  return (
    <span
      dir="ltr"
      className={cn(
        "inline-block max-w-full min-w-0 truncate align-middle px-1 py-0.5 font-brand text-[1.45rem] leading-tight font-medium text-white sm:text-[1.7rem]",
        className
      )}
    >
      {name}
    </span>
  )
}
