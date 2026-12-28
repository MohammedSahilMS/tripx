"use client"

import * as React from "react"

import { LiquidGlass } from "@/components/ui/liquid-glass"
import { cn } from "@/lib/utils"
import {
  keralaDistricts,
  keralaMap,
  keralaOutline,
  projectKerala,
} from "@/lib/kerala-map"

const AUTOPLAY_MS = 3000

type Tone = 1 | 2 | 3 | 4 | 5

export type KeralaAttractionItem = {
  id: string
  name: string
  summary: string
  image: string
}

export type KeralaMapItem = {
  id: string
  name: string
  mapName: string
  history: string
  famousFor: string[]
  lat: number
  lng: number
  image: string
  backdrop?: string
  href: string
  attractions: KeralaAttractionItem[]
}

export type KeralaMapLabels = {
  previous: string
  next: string
  pin: string
  district: string
  districts: string
  history: string
  famousFor: string
  placesToVisit: string
  enquire: string
}

const RING = {
  1: "ring-chart-1",
  2: "ring-chart-2",
  3: "ring-chart-3",
  4: "ring-chart-4",
  5: "ring-chart-5",
} as const

const PING = {
  1: "border-chart-1",
  2: "border-chart-2",
  3: "border-chart-3",
  4: "border-chart-4",
  5: "border-chart-5",
} as const

function toneOf(index: number): Tone {
  return (((index % 5) + 1) as Tone)
}

function backdropSrc(src: string) {
  if (src.includes("commons.wikimedia.org")) {
    return src.replace(/width=\d+/, "width=1800")
  }
  if (src.includes("images.unsplash.com")) {
    return src.replace(/([?&]w=)\d+/, "$11800")
  }
  return src
}

function DistrictBackdrop({ src }: { src: string }) {
  const nextSrc = backdropSrc(src)
  return (
    <img
      key={nextSrc}
      src={nextSrc}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full object-cover"
    />
  )
}

function PlacePhoto({ src, className }: { src: string; className?: string }) {
  const [failed, setFailed] = React.useState(false)
  const [shownSrc, setShownSrc] = React.useState(src)
  if (shownSrc !== src) {
    setShownSrc(src)
    setFailed(false)
  }
  if (failed) {
    return (
      <span
        className={cn(
          "grid place-items-center bg-muted text-muted-foreground",
          className
        )}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-3/5"
          fill="currentColor"
        >
          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
        </svg>
      </span>
    )
  }
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      decoding="async"
      className={cn("object-cover", className)}
      onError={() => setFailed(true)}
    />
  )
}

export function KeralaMap({
  items,
  heading,
  caption,
  eyebrow,
  labels,
}: {
  items: KeralaMapItem[]
  heading: string
  caption: string
  eyebrow: string
  labels: KeralaMapLabels
}) {
  const headingId = React.useId()
  const [active, setActive] = React.useState(() =>
    Math.max(
      0,
      items.findIndex((item) => item.id === "ernakulam")
    )
  )
  const count = items.length
  const item = items[active]
  const pinSize = 42
  const mapRef = React.useRef<HTMLDivElement>(null)
  const [inView, setInView] = React.useState(false)
  const [keyboardFocus, setKeyboardFocus] = React.useState(false)
  const [selections, setSelections] = React.useState(0)

  React.useEffect(() => {
    const node = mapRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.2),
      { threshold: [0, 0.2] }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (count < 2 || !inView || keyboardFocus) return

    const next = items[(active + 1) % count]
    const preload = new window.Image()
    preload.src = backdropSrc(next.backdrop ?? next.image)

    const timer = window.setTimeout(
      () => setActive((index) => (index + 1) % count),
      AUTOPLAY_MS
    )
    return () => window.clearTimeout(timer)
  }, [active, count, inView, items, keyboardFocus, selections])

  const select = (index: number) => {
    setActive(index)
    setSelections((value) => value + 1)
  }

  const go = (index: number) => {
    if (count === 0) return
    select(((index % count) + count) % count)
  }

  const selectMapName = (mapName: string) => {
    const index = items.findIndex((entry) => entry.mapName === mapName)
    if (index >= 0) select(index)
  }

  return (
    <section
      aria-labelledby={headingId}
      className="relative isolate w-full overflow-hidden rounded-[2rem] text-foreground"
      onFocus={(event) => {
        setKeyboardFocus(event.target.matches(":focus-visible"))
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setKeyboardFocus(false)
        }
      }}
    >
      {item && <DistrictBackdrop src={item.backdrop ?? item.image} />}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#071018]/55"
      />

      <div className="relative px-3 py-6 md:px-6 md:py-8">
        <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="m-0 text-xs font-medium tracking-[0.18em] text-primary uppercase">
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className="font-heading m-0 mt-2 text-3xl tracking-tight text-balance md:text-4xl"
          >
            {heading}
          </h2>
          <p className="m-0 mt-3 max-w-prose text-pretty text-sm text-white/75">
            {caption}
          </p>
          <p className="mt-4 text-sm text-white/70">
            <span className="font-semibold text-foreground tabular-nums">
              {count}
            </span>{" "}
            {count === 1 ? labels.district : labels.districts}
          </p>
        </header>

        <div className="mt-8 grid items-start gap-6 xl:grid-cols-[minmax(340px,520px)_minmax(0,1fr)] xl:gap-8">
          <LiquidGlass
            appearance="dark"
            material="clear"
            refraction={40}
            dispersion={0}
            blur={0}
            className="mx-auto w-full max-w-[520px] rounded-[2rem] p-3 md:p-6"
          >
            <div
              ref={mapRef}
              dir="ltr"
              className="relative mx-auto w-full"
              style={{ aspectRatio: `${keralaMap.width} / ${keralaMap.height}` }}
            >
              <svg
                viewBox={`0 0 ${keralaMap.width} ${keralaMap.height}`}
                role="img"
                aria-label={heading}
                className="absolute inset-0 size-full overflow-visible"
              >
                <title>{heading}</title>
                {keralaDistricts.map((district) => {
                  const selected = item?.mapName === district.name
                  return (
                    <path
                      key={district.name}
                      d={district.d}
                      className={cn(
                        "cursor-pointer transition-[fill,stroke] duration-200",
                        selected
                          ? "fill-primary/40 stroke-primary"
                          : "fill-white/12 stroke-white/30 hover:fill-white/20"
                      )}
                      strokeWidth={selected ? 1.6 : 0.9}
                      strokeLinejoin="round"
                      onClick={() => selectMapName(district.name)}
                    />
                  )
                })}
                <g
                  aria-hidden="true"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none"
                >
                  <path
                    d={keralaOutline}
                    className="stroke-primary/20"
                    strokeWidth={1}
                  />
                  <path
                    d={keralaOutline}
                    pathLength={100}
                    strokeDasharray="12 88"
                    style={{ animationDelay: "-11.16s" }}
                    className="kerala-border-trace stroke-primary/30"
                    strokeWidth={3.2}
                  />
                  <path
                    d={keralaOutline}
                    pathLength={100}
                    strokeDasharray="5 95"
                    className="kerala-border-trace stroke-primary"
                    strokeWidth={1.6}
                  />
                </g>
              </svg>

              {items.map((place, index) => {
                const point = projectKerala(place.lat, place.lng)
                const featured = index === active
                const tone = toneOf(index)
                return (
                  <button
                    key={place.id}
                    type="button"
                    aria-label={`${labels.pin} ${place.name}`}
                    aria-current={featured ? "true" : undefined}
                    aria-pressed={featured}
                    className="group/pin absolute rounded-2xl outline-none"
                    style={{
                      width: pinSize,
                      height: pinSize,
                      left: `${(point.x / keralaMap.width) * 100}%`,
                      top: `${(point.y / keralaMap.height) * 100}%`,
                      transform: "translate(-50%, -50%)",
                      zIndex: featured ? 20 : 10,
                    }}
                    onClick={() => select(index)}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-0 rounded-2xl border-2 animate-ping [animation-duration:3s] motion-reduce:hidden",
                        PING[tone],
                        featured ? "opacity-80" : "opacity-25"
                      )}
                      style={{ animationDelay: `${(index % 5) * 0.6}s` }}
                    />
                    <span
                      className={cn(
                        "relative block size-full overflow-hidden rounded-2xl bg-muted shadow-md ring-offset-2 ring-offset-background transition-[scale,box-shadow] duration-200 ease-out motion-reduce:transition-none",
                        "group-focus-visible/pin:outline-2 group-focus-visible/pin:outline-offset-[5px] group-focus-visible/pin:outline-foreground",
                        RING[tone],
                        featured ? "scale-[1.2] ring-[3px]" : "ring-2"
                      )}
                    >
                      <PlacePhoto src={place.image} className="block size-full" />
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {items.map((place, index) => (
                <button
                  key={place.id}
                  type="button"
                  aria-pressed={index === active}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs transition-colors",
                    index === active
                      ? "bg-primary text-primary-foreground"
                      : "bg-white/10 text-white/80 hover:bg-white/16 hover:text-white"
                  )}
                  onClick={() => select(index)}
                >
                  {place.name}
                </button>
              ))}
            </div>
          </LiquidGlass>

          {item && (
            <LiquidGlass
              appearance="dark"
              material="clear"
              refraction={36}
              dispersion={0}
              blur={0}
              className="relative min-w-0 rounded-[2rem] p-4 md:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.18em] text-primary uppercase">
                    {labels.district}
                  </p>
                  <h3 className="font-heading mt-1 text-3xl">{item.name}</h3>
                </div>
                {count > 1 && (
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      aria-label={labels.previous}
                      className="grid size-8 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      onClick={() => go(active - 1)}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        className="size-4 rtl:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 3.5 5.5 8l4.5 4.5" />
                      </svg>
                    </button>
                    <span className="min-w-12 text-center text-xs text-white/70 tabular-nums">
                      {active + 1} / {count}
                    </span>
                    <button
                      type="button"
                      aria-label={labels.next}
                      className="grid size-8 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      onClick={() => go(active + 1)}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        className="size-4 rtl:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 3.5 10.5 8 6 12.5" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>

              <div className="relative mt-4 h-44 overflow-hidden rounded-2xl md:h-52">
                <PlacePhoto src={item.image} className="size-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              <div className="mt-5">
                <p className="text-xs tracking-[0.16em] text-primary uppercase">
                  {labels.history}
                </p>
                <p className="mt-2 text-pretty text-sm leading-6 text-white/80">
                  {item.history}
                </p>
              </div>

              <div className="mt-5">
                <p className="text-xs tracking-[0.16em] text-primary uppercase">
                  {labels.famousFor}
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {item.famousFor.map((entry) => (
                    <li
                      key={entry}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/85"
                    >
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <p className="text-xs tracking-[0.16em] text-primary uppercase">
                  {labels.placesToVisit}
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {item.attractions.map((attraction) => (
                    <article
                      key={attraction.id}
                      className="overflow-hidden rounded-2xl bg-black/20"
                    >
                      <div className="relative h-32">
                        <PlacePhoto
                          src={attraction.image}
                          className="size-full"
                        />
                      </div>
                      <div className="p-3">
                        <h4 className="font-heading text-lg">{attraction.name}</h4>
                        <p className="mt-1 text-sm leading-5 text-white/75">
                          {attraction.summary}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
              >
                {labels.enquire}
              </a>
            </LiquidGlass>
          )}
        </div>
      </div>
    </section>
  )
}
