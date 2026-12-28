"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import Link from "next/link"
import createGlobe from "cobe"
import type { Globe } from "cobe"

import { LiquidGlass } from "@/components/ui/liquid-glass"
import { cn } from "@/lib/utils"

type Vec3 = [number, number, number]
type GlState = "pending" | "ready" | "unavailable"
type Tone = 1 | 2 | 3 | 4 | 5

export interface GlobeDestination {
  id: string
  name: string
  summary: string
  city: string
  country?: string
  lat: number
  lng: number
  image: string
  duration: string
  priceFrom?: string
  href: string
  external?: boolean
  cta?: string
  rating?: number
  tone?: Tone
}

export interface DestinationGlobeLabels {
  previous: string
  next: string
  pin: string
  place: string
  places: string
  country: string
  countries: string
  explore: string
  from: string
}

export interface DestinationGlobeProps extends React.ComponentProps<"section"> {
  items: GlobeDestination[]
  eyebrow?: string
  heading?: string
  caption?: string
  action?: React.ReactNode
  autoRotate?: boolean
  rotationSpeed?: number
  autoplay?: boolean
  interval?: number
  active?: number | null
  onActiveChange?: (index: number | null) => void
  size?: number
  labels?: Partial<DestinationGlobeLabels>
}

const GLOBE_RADIUS = 0.8
const THETA = 0.3
const PIN_ALTITUDE = 0.05
const DRAG_FRICTION = 0.92
const RELEASE_GRACE_MS = 80
const TEXTURE_RETRY_MS = [150, 600, 1500]
const TURN_MS = 1200
const SWAP_MS = 220
const HOLD_MS = 7000
const DRAG_SLOP = 6
const SWIPE_MIN = 40
const WIDE_MIN = 760
const FRONT_MARGIN = 0.06
const MAX_CONTENT = 1280
const LAND_COLOR: Vec3 = [0.07, 0.22, 0.62]

const DEFAULT_LABELS: DestinationGlobeLabels = {
  previous: "Previous place",
  next: "Next place",
  pin: "Show",
  place: "place",
  places: "places",
  country: "country",
  countries: "countries",
  explore: "View this journey",
  from: "From",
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

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (t: number) => t * t * (3 - 2 * t)

function toneOf(item: GlobeDestination, index: number): Tone {
  return item.tone ?? ((((index % 5) + 1) as Tone))
}

function toCartesian(lat: number, lng: number): Vec3 {
  const la = (lat * Math.PI) / 180
  const lo = (lng * Math.PI) / 180 - Math.PI
  const c = Math.cos(la)
  return [-c * Math.cos(lo), Math.sin(la), c * Math.sin(lo)]
}

function project([x, y, z]: Vec3, phi: number, theta: number, altitude: number) {
  const cp = Math.cos(phi)
  const sp = Math.sin(phi)
  const ct = Math.cos(theta)
  const st = Math.sin(theta)
  const radius = GLOBE_RADIUS * (1 + altitude)
  const sx = (cp * x + sp * z) * radius
  const sy = (sp * st * x + ct * y - cp * st * z) * radius
  const depth = -sp * ct * x + st * y + cp * ct * z
  return {
    x: (sx + 1) / 2,
    y: (1 - sy) / 2,
    depth,
    rim: Math.hypot(sx, sy) - GLOBE_RADIUS,
  }
}

function facingPhi(lng: number) {
  return (3 * Math.PI) / 2 - (lng * Math.PI) / 180
}

function nearestTurn(from: number, angle: number) {
  const tau = Math.PI * 2
  return angle + tau * Math.round((from - angle) / tau)
}

function pinOpacity(depth: number, rim: number) {
  if (depth >= 0) return 0.45 + 0.55 * smooth(clamp01(depth / 0.3))
  const exposed = Math.max(clamp01(rim / 0.04), clamp01(1 + depth * 8))
  return 0.45 * exposed * clamp01(1 + depth * 3)
}

function pinScale(depth: number) {
  return 0.62 + 0.38 * smooth(clamp01((depth + 0.2) / 0.7))
}

function easeOutExpo(t: number) {
  return t >= 1 ? 1 : (1 - Math.pow(2, -10 * t)) / (1 - Math.pow(2, -10))
}

function useDevicePixelRatio() {
  const [dpr, setDpr] = React.useState(() =>
    typeof window === "undefined" ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  )
  React.useEffect(() => {
    let query: MediaQueryList | null = null
    const watch = () => {
      query?.removeEventListener("change", watch)
      setDpr(Math.min(window.devicePixelRatio || 1, 2))
      query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
      query.addEventListener("change", watch)
    }
    watch()
    return () => query?.removeEventListener("change", watch)
  }, [])
  return dpr
}

const STAR_POINTS = Array.from({ length: 10 }, (_, k) => {
  const r = k % 2 ? 4.1 : 9.4
  const a = (k * Math.PI) / 5 - Math.PI / 2
  return `${(10 + r * Math.cos(a)).toFixed(2)},${(10.6 + r * Math.sin(a)).toFixed(2)}`
}).join(" ")

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <polygon
        points={STAR_POINTS}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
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
      <path d={direction === "left" ? "M10 3.5 5.5 8l4.5 4.5" : "M6 3.5 10.5 8 6 12.5"} />
    </svg>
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
      <span className={cn("grid place-items-center bg-muted text-muted-foreground", className)}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3/5" fill="currentColor">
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

interface PlaceCardProps {
  item: GlobeDestination
  index: number
  tone: Tone
  roomy: boolean
  mode: "current" | "leaving" | "sizer"
  exploreLabel: string
  fromLabel: string
  ref?: React.ComponentProps<"figure">["ref"]
}

const PlaceCard = React.memo(function PlaceCard({
  item,
  index,
  tone,
  roomy,
  mode,
  exploreLabel,
  fromLabel,
  ref,
}: PlaceCardProps) {
  const rating =
    item.rating === undefined ? null : Math.max(0, Math.min(5, Math.round(item.rating)))
  const hidden = mode !== "current"
  const cta = item.cta ?? exploreLabel
  const ctaClass =
    "shrink-0 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
  return (
    <figure
      ref={ref}
      data-quote-card={mode === "current" ? "" : undefined}
      data-quote-leaving={mode === "leaving" ? "" : undefined}
      data-index={mode === "current" ? index : undefined}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={cn(
        "relative col-start-1 row-start-1 m-0 flex min-w-0 flex-col overflow-hidden rounded-3xl text-card-foreground",
        roomy ? "p-4" : "p-3",
        mode === "sizer" && "invisible",
        mode === "leaving" && "pointer-events-none"
      )}
    >
      <div className={cn("relative overflow-hidden rounded-2xl", roomy ? "h-44" : "h-36")}>
        {mode !== "sizer" && <PlacePhoto src={item.image} className="size-full" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <span
          className={cn(
            "absolute start-3 bottom-3 rounded-full bg-black/45 px-2 py-0.5 text-[11px] tracking-wide text-white ring-2",
            RING[tone]
          )}
        >
          {item.city}
        </span>
      </div>
      <div className={cn("relative flex items-center gap-3", roomy ? "mt-4 h-7" : "mt-3 h-6")}>
        <h3 className={cn("min-w-0 truncate font-heading", roomy ? "text-2xl" : "text-xl")}>
          {item.name}
        </h3>
        {rating !== null && (
          <span
            role="img"
            aria-label={`${rating} / 5`}
            className="ms-auto flex items-center gap-0.5"
          >
            {[0, 1, 2, 3, 4].map((k) => (
              <StarIcon
                key={k}
                className={cn("size-3.5", k < rating ? "text-chart-4" : "text-muted-foreground/30")}
              />
            ))}
          </span>
        )}
      </div>
      <p
        className={cn(
          "relative m-0 line-clamp-3 text-pretty text-white/80",
          roomy ? "mt-3 text-[15px] leading-6" : "mt-2 text-sm leading-5"
        )}
      >
        {item.summary}
      </p>
      <figcaption className={cn("relative mt-auto flex items-end justify-between gap-3", roomy ? "pt-5" : "pt-3")}>
        <span className="min-w-0">
          <span className="block truncate text-sm text-white/70">{item.duration}</span>
          {item.priceFrom && (
            <span className="mt-1 block text-sm font-medium text-primary">
              {fromLabel} {item.priceFrom}
            </span>
          )}
        </span>
        {mode !== "current" ? (
          <span className={ctaClass}>{cta}</span>
        ) : item.external ? (
          <a href={item.href} target="_blank" rel="noopener noreferrer" className={ctaClass}>
            {cta}
          </a>
        ) : (
          <Link href={item.href} className={ctaClass}>
            {cta}
          </Link>
        )}
      </figcaption>
    </figure>
  )
})

interface PinProps {
  item: GlobeDestination
  index: number
  tone: Tone
  size: number
  label: string
  featured: boolean
  approaching: boolean
  pressed: boolean
  tabbable: boolean
  register: (index: number, el: HTMLButtonElement | null) => void
  onEnter: (index: number, event: React.PointerEvent) => void
  onLeave: (index: number, event: React.PointerEvent) => void
  onPress: (index: number) => void
  onKey: (index: number, event: React.KeyboardEvent) => void
  onFocusPin: (index: number, target: HTMLElement) => void
}

const Pin = React.memo(function Pin({
  item,
  index,
  tone,
  size,
  label,
  featured,
  approaching,
  pressed,
  tabbable,
  register,
  onEnter,
  onLeave,
  onPress,
  onKey,
  onFocusPin,
}: PinProps) {
  return (
    <button
      ref={(el) => register(index, el)}
      type="button"
      data-pin={index}
      data-featured={featured ? "" : undefined}
      data-target={approaching ? "" : undefined}
      tabIndex={tabbable ? 0 : -1}
      aria-label={label}
      aria-current={featured ? "true" : undefined}
      aria-pressed={pressed}
      className="group/pin absolute top-0 left-0 rounded-2xl opacity-0 outline-none will-change-transform"
      style={{ width: size, height: size }}
      onPointerEnter={(event) => onEnter(index, event)}
      onPointerLeave={(event) => onLeave(index, event)}
      onClick={() => onPress(index)}
      onKeyDown={(event) => onKey(index, event)}
      onFocus={(event) => onFocusPin(index, event.currentTarget)}
    >
      <span
        aria-hidden="true"
        data-ping
        className={cn(
          "pointer-events-none absolute inset-0 rounded-2xl border-2 animate-ping [animation-duration:3s] motion-reduce:hidden",
          PING[tone],
          featured || approaching ? "opacity-80" : "opacity-25"
        )}
        style={{ animationDelay: `${(index % 5) * 0.6}s` }}
      />
      <span
        data-pin-face
        className={cn(
          "relative block size-full overflow-hidden rounded-2xl bg-muted shadow-md ring-offset-2 ring-offset-background/60 transition-[scale,box-shadow] duration-200 ease-out motion-reduce:transition-none",
          "group-focus-visible/pin:outline-2 group-focus-visible/pin:outline-offset-[5px] group-focus-visible/pin:outline-foreground",
          RING[tone],
          featured ? "scale-[1.35] ring-[3px]" : "ring-2"
        )}
      >
        <PlacePhoto src={item.image} className="block size-full" />
      </span>
    </button>
  )
})

interface Turn {
  from: number
  to: number
  start: number
  index: number
  commit: boolean
}

export function DestinationGlobe({
  items,
  eyebrow,
  heading,
  caption,
  action,
  autoRotate = true,
  rotationSpeed = 0.12,
  autoplay = false,
  interval = 3500,
  active,
  onActiveChange,
  size = 720,
  labels,
  ref,
  className,
  onFocus,
  onBlur,
  ...rest
}: DestinationGlobeProps) {
  const text = { ...DEFAULT_LABELS, ...labels }
  const count = items.length
  const headingId = React.useId()
  const landFilterId = `globe-land-${headingId.replace(/[^a-zA-Z0-9_-]/g, "")}`
  const rootRef = React.useRef(null as HTMLElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const globeBoxRef = React.useRef(null as HTMLDivElement | null)
  const canvasHostRef = React.useRef(null as HTMLDivElement | null)
  const pinRefs = React.useRef([] as (HTMLButtonElement | null)[])
  const regionRef = React.useRef(null as HTMLDivElement | null)
  const cardRef = React.useRef(null as HTMLElement | null)
  const leavingRef = React.useRef(null as HTMLElement | null)
  const leaderRef = React.useRef(null as SVGGElement | null)
  const lineRef = React.useRef(null as SVGLineElement | null)
  const startDotRef = React.useRef(null as SVGCircleElement | null)
  const endDotRef = React.useRef(null as SVGCircleElement | null)
  const globeRef = React.useRef(null as Globe | null)
  const kickRef = React.useRef(() => {})
  const swipeRef = React.useRef(null as { id: number; x: number; y: number } | null)
  const writtenRef = React.useRef(
    [] as { el: HTMLElement; opacity: number; z: string; hit: string }[]
  )

  const [width, setWidth] = React.useState(0)
  const [glState, setGlState] = React.useState("pending" as GlState)
  const [glVersion, setGlVersion] = React.useState(0)
  const [reduced, setReduced] = React.useState(false)
  const [visible, setVisible] = React.useState(true)
  const [internal, setInternal] = React.useState((count > 0 ? 0 : null) as number | null)
  const [pinned, setPinned] = React.useState(false)
  const [hoverPin, setHoverPin] = React.useState(null as number | null)
  const [cardHover, setCardHover] = React.useState(false)
  const [keyboard, setKeyboard] = React.useState(false)
  const [interacting, setInteracting] = React.useState(false)
  const [target, setTarget] = React.useState(null as number | null)
  const dpr = useDevicePixelRatio()

  const controlled = active !== undefined
  const requested = controlled ? active : internal
  const featured =
    requested !== null && requested >= 0 && requested < count ? Math.floor(requested) : null

  const pad = width >= 1024 ? 16 : width >= 620 ? 12 : 4
  const inner = Math.max(0, Math.min(width, MAX_CONTENT) - pad * 2)
  const wide = inner >= WIDE_MIN
  const diameter = Math.max(
    0,
    Math.round(
      width === 0
        ? Math.min(size, 320)
        : wide
          ? Math.min(size, inner * 0.58)
          : Math.min(size, 560, inner + pad)
    )
  )
  const pinSize = diameter >= 600 ? 38 : diameter >= 420 ? 32 : 28
  const columnGap = width >= 1024 ? 32 : 20
  const roomy = wide && Math.min(inner - diameter - columnGap, 544) >= 420
  const ready = glState !== "pending"
  const running =
    autoplay &&
    !reduced &&
    count > 1 &&
    !pinned &&
    hoverPin === null &&
    !cardHover &&
    !keyboard &&
    !interacting &&
    visible

  const live = React.useRef({
    phi: 0,
    theta: THETA,
    velocity: 0,
    dragging: false,
    interacting: false,
    pressed: false,
    moved: false,
    pointerId: -1,
    pressX: 0,
    pressY: 0,
    lastX: 0,
    lastMoveAt: 0,
    moveGap: 0,
    turn: null as Turn | null,
    vectors: [] as Vec3[],
    longitudes: [] as number[],
    depths: [] as number[],
    size: diameter,
    pin: pinSize,
    wide,
    featured: null as number | null,
    requested: null as number | null,
    front: -1,
    spin: false,
    follow: false,
    speed: rotationSpeed,
    reduced: false,
    onScreen: true,
    started: false,
    globeX: 0,
    globeY: 0,
    anchorX: 0,
    anchorY: 0,
    anchored: false,
    leaderShown: false,
    growStart: 0,
    growing: false,
    controlled,
    pinnedNow: false,
    onChange: onActiveChange,
  })
  const handlers = React.useRef<{
    arrive: (index: number) => void
    front: (index: number) => void
    settle: () => void
  }>({
    arrive: () => {},
    front: () => {},
    settle: () => {},
  })

  const setRoot = React.useCallback(
    (el: HTMLElement | null) => {
      rootRef.current = el
      if (typeof ref === "function") ref(el)
      else if (ref) ref.current = el
    },
    [ref]
  )

  const kick = () => kickRef.current()

  const select = React.useCallback((index: number | null) => {
    const s = live.current
    if (index === s.featured) return
    s.requested = index
    if (!s.controlled) {
      s.featured = index
      s.growStart = performance.now()
      setInternal(index)
    }
    s.onChange?.(index)
  }, [])

  const turnTo = React.useCallback((index: number, commit: boolean) => {
    const s = live.current
    const lng = s.longitudes[index]
    if (lng === undefined) return
    if (s.turn && s.turn.index === index && s.turn.commit === commit) return
    const to = nearestTurn(s.phi, facingPhi(lng))
    s.velocity = 0
    if (s.reduced) {
      s.phi = to
      s.turn = null
      if (commit) handlers.current.arrive(index)
    } else {
      s.turn = { from: s.phi, to, start: performance.now(), index, commit }
    }
    kickRef.current()
  }, [])

  const go = React.useCallback(
    (index: number) => {
      select(index)
      turnTo(index, false)
    },
    [select, turnTo]
  )

  React.useLayoutEffect(() => {
    const s = live.current
    if (s.vectors.length !== items.length) {
      s.front = -1
      s.depths.length = items.length
    }
    s.vectors = items.map((item) => toCartesian(item.lat, item.lng))
    s.longitudes = items.map((item) => item.lng)
    if (!s.started && diameter > 0) {
      s.started = true
      const first = featured === null ? undefined : items[featured]
      if (first) s.phi = facingPhi(first.lng)
    }
    if (s.featured !== featured) {
      const fromHost = controlled && featured !== s.requested
      s.featured = featured
      s.requested = featured
      s.growStart = performance.now()
      if (fromHost && featured !== null && s.started) turnTo(featured, false)
    }
    s.size = diameter
    s.pin = pinSize
    s.wide = wide
    s.speed = rotationSpeed
    s.reduced = reduced
    s.controlled = controlled
    s.pinnedNow = pinned
    s.onChange = onActiveChange
    s.spin = autoRotate && !reduced && !pinned && !keyboard
    s.follow =
      (!autoplay || interacting) && !pinned && hoverPin === null && !keyboard && !cardHover
    handlers.current = {
      arrive: (index) => {
        setTarget(null)
        select(index)
      },
      front: (index) => select(index),
      settle: () => setInteracting(false),
    }
    kickRef.current()
  })

  React.useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => setWidth(root.clientWidth)
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    measure()
    return () => observer.disconnect()
  }, [])

  const measureAnchor = React.useCallback(() => {
    const stage = stageRef.current
    const box = globeBoxRef.current
    const region = regionRef.current
    const s = live.current
    if (!stage || !box || !region) {
      s.anchored = false
      return
    }
    const sr = stage.getBoundingClientRect()
    const br = box.getBoundingClientRect()
    const rr = region.getBoundingClientRect()
    s.globeX = br.left - sr.left
    s.globeY = br.top - sr.top
    s.anchorX = (rr.left < br.left ? rr.right : rr.left) - sr.left
    s.anchorY = rr.top - sr.top + Math.min(44, rr.height / 2)
    s.anchored = rr.width > 0
    kickRef.current()
  }, [])

  React.useLayoutEffect(() => {
    measureAnchor()
    const stage = stageRef.current
    const region = regionRef.current
    if (!stage || !region) return
    const observer = new ResizeObserver(measureAnchor)
    observer.observe(stage)
    observer.observe(region)
    return () => observer.disconnect()
  }, [measureAnchor, wide, diameter])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const s = live.current
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMotion = () => {
      s.reduced = motion.matches
      setReduced(motion.matches)
      kickRef.current()
    }
    const sync = () => {
      setVisible(s.onScreen && !document.hidden)
      kickRef.current()
    }
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1]
      s.onScreen = entry?.isIntersecting ?? true
      sync()
    })
    onMotion()
    motion.addEventListener("change", onMotion)
    document.addEventListener("visibilitychange", sync)
    observer.observe(root)
    return () => {
      motion.removeEventListener("change", onMotion)
      document.removeEventListener("visibilitychange", sync)
      observer.disconnect()
    }
  }, [])

  const place = React.useCallback((now: number) => {
    const s = live.current
    const written = writtenRef.current
    const { vectors, size: d, phi, theta } = s
    let front = -1
    let frontDepth = -Infinity
    let featuredPoint: { x: number; y: number; depth: number; scale: number } | null = null
    for (let i = 0; i < vectors.length; i++) {
      const vector = vectors[i]
      if (!vector) continue
      const point = project(vector, phi, theta, PIN_ALTITUDE)
      s.depths[i] = point.depth
      if (point.depth > frontDepth) {
        frontDepth = point.depth
        front = i
      }
      const el = pinRefs.current[i]
      if (!el) continue
      const isFeatured = i === s.featured
      const opacity = Math.round(pinOpacity(point.depth, point.rim) * 100) / 100
      const scale = pinScale(point.depth)
      const z = String((isFeatured ? 100 : 0) + Math.round((point.depth + 1) * 40))
      const hit = opacity > 0.4 ? "auto" : "none"
      const prev = written[i]?.el === el ? written[i] : undefined
      if (!prev || prev.opacity !== opacity) el.style.opacity = String(opacity)
      if (!prev || prev.z !== z) el.style.zIndex = z
      if (!prev || prev.hit !== hit) el.style.pointerEvents = hit
      written[i] = { el, opacity, z, hit }
      if (opacity > 0) {
        el.style.transform = `translate3d(${(point.x * d).toFixed(2)}px, ${(point.y * d).toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`
      }
      if (isFeatured) featuredPoint = { x: point.x * d, y: point.y * d, depth: point.depth, scale }
    }

    if (front >= 0 && front !== s.front) {
      const current = s.depths[s.front] ?? -Infinity
      if (s.front < 0) s.front = front
      else if (frontDepth > current + FRONT_MARGIN) {
        s.front = front
        if (s.follow && !s.turn) handlers.current.front(front)
      }
    }

    const group = leaderRef.current
    const line = lineRef.current
    const startDot = startDotRef.current
    const endDot = endDotRef.current
    s.growing = false
    if (!group || !line || !startDot || !endDot) return
    const show = s.wide && s.anchored && !s.turn && !!featuredPoint && featuredPoint.depth > 0.15
    if (show !== s.leaderShown) {
      s.leaderShown = show
      group.style.opacity = show ? "1" : "0"
      if (show) s.growStart = now
    }
    if (!show || !featuredPoint) return
    const x0 = s.globeX + featuredPoint.x
    const y0 = s.globeY + featuredPoint.y
    const dx = s.anchorX - x0
    const dy = s.anchorY - y0
    const distance = Math.hypot(dx, dy) || 1
    const gap = (s.pin / 2) * 1.35 * featuredPoint.scale + 6
    const length = Math.max(0, distance - gap)
    const grow = s.reduced ? 1 : smooth(clamp01((now - s.growStart) / 360))
    s.growing = grow < 1
    const sx = x0 + (dx / distance) * gap
    const sy = y0 + (dy / distance) * gap
    line.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px) rotate(${Math.atan2(dy, dx).toFixed(4)}rad) scaleX(${Math.max(0.001, length * grow).toFixed(2)})`
    startDot.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px)`
    endDot.style.transform = `translate(${s.anchorX.toFixed(2)}px, ${s.anchorY.toFixed(2)}px) scale(${grow >= 1 ? 1 : 0})`
  }, [])

  React.useLayoutEffect(() => {
    place(performance.now())
  }, [place, diameter, pinSize, featured, wide, count])

  const hasSize = diameter > 0

  React.useEffect(() => {
    const host = canvasHostRef.current
    if (!host || !hasSize) return
    const canvas = document.createElement("canvas")
    canvas.style.cssText = `width:100%;height:100%;display:block;filter:url(#${landFilterId})`
    host.appendChild(canvas)

    const s = live.current
    let globe: Globe | null = null
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: s.size,
        height: s.size,
        phi: s.phi,
        theta: s.theta,
        dark: 0,
        diffuse: 1,
        shading: 0,
        mapSamples: 20000,
        mapBrightness: 2.2,
        mapFade: 0.12,
        baseColor: [1, 1, 1],
        mapColor: [0, 0, 0],
        markerColor: [0, 0, 0],
        glowColor: [1, 1, 1],
        markers: [],
        markerElevation: 0,
      })
    } catch {
      globe = null
    }
    const gl = globe
      ? ((canvas.getContext("webgl2") ?? canvas.getContext("webgl")) as WebGLRenderingContext | null)
      : null
    globeRef.current = globe

    let raf = 0
    let last = 0
    let renderedSize = s.size
    let phiLabel = ""
    const isBusy = () =>
      s.dragging ||
      s.interacting ||
      s.turn !== null ||
      s.growing ||
      Math.abs(s.velocity) > 1e-4 ||
      (s.spin && s.speed !== 0)

    const frame = (now: number) => {
      raf = 0
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      const turn = s.turn
      if (turn) {
        const t = s.reduced ? 1 : clamp01((now - turn.start) / TURN_MS)
        s.phi = turn.from + (turn.to - turn.from) * easeOutExpo(t)
        s.velocity = 0
        if (t >= 1) {
          s.turn = null
          s.phi = turn.to
          if (turn.commit) handlers.current.arrive(turn.index)
        }
      } else if (!s.dragging) {
        if (Math.abs(s.velocity) > 1e-4) {
          const steps = dt * 60
          s.phi += s.velocity * steps
          s.velocity *= Math.pow(DRAG_FRICTION, steps)
        } else {
          s.velocity = 0
          if (s.spin) s.phi += s.speed * dt
        }
      }
      if (s.interacting && !s.dragging && s.velocity === 0) {
        s.interacting = false
        handlers.current.settle()
      }
      if (globe) {
        if (s.size !== renderedSize) {
          renderedSize = s.size
          globe.update({ phi: s.phi, theta: s.theta, width: s.size, height: s.size })
        } else {
          globe.update({ phi: s.phi, theta: s.theta })
        }
      }
      place(now)
      const label = s.phi.toFixed(2)
      if (label !== phiLabel) {
        phiLabel = label
        host.dataset.phi = label
      }
      if (isBusy() && s.onScreen && !document.hidden) raf = requestAnimationFrame(frame)
      else last = 0
    }

    kickRef.current = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    kickRef.current()

    const retries = TEXTURE_RETRY_MS.map((ms) => window.setTimeout(() => kickRef.current(), ms))

    const onLost = (event: Event) => {
      event.preventDefault()
      setGlState("unavailable")
    }
    const onRestored = () => setGlVersion((v) => v + 1)
    canvas.addEventListener("webglcontextlost", onLost)
    canvas.addEventListener("webglcontextrestored", onRestored)
    setGlState(gl ? "ready" : "unavailable")

    return () => {
      cancelAnimationFrame(raf)
      retries.forEach((id) => window.clearTimeout(id))
      canvas.removeEventListener("webglcontextlost", onLost)
      canvas.removeEventListener("webglcontextrestored", onRestored)
      kickRef.current = () => {}
      globe?.destroy()
      gl?.getExtension("WEBGL_lose_context")?.loseContext()
      globeRef.current = null
      host.replaceChildren()
      setGlState("pending")
    }
  }, [hasSize, dpr, glVersion, landFilterId, place])

  React.useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => {
      const next = ((live.current.featured ?? -1) + 1) % count
      setTarget(next)
      turnTo(next, true)
    }, Math.max(0, interval - TURN_MS))
    return () => window.clearTimeout(id)
  }, [running, featured, interval, count, turnTo])

  React.useEffect(() => {
    if (running) return
    const s = live.current
    if (s.turn?.commit) {
      s.turn = null
      kickRef.current()
    }
  }, [running])

  React.useEffect(() => {
    if (!pinned) return
    const id = window.setTimeout(() => setPinned(false), HOLD_MS)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPinned(false)
    }
    document.addEventListener("keydown", onKey)
    return () => {
      window.clearTimeout(id)
      document.removeEventListener("keydown", onKey)
    }
  }, [pinned, featured])

  const [cards, setCards] = React.useState({
    shown: featured,
    leaving: null as number | null,
    key: 0,
  })
  if (cards.shown !== featured) {
    setCards({ shown: featured, leaving: reduced ? null : cards.shown, key: cards.key + 1 })
  }
  React.useLayoutEffect(() => {
    if (cards.key === 0 || live.current.reduced) return
    const enter = cardRef.current
    const exit = leavingRef.current
    enter?.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: SWAP_MS, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
    )
    exit?.animate(
      [
        { opacity: 1, transform: "translateY(0) scale(1)" },
        { opacity: 0, transform: "translateY(12px) scale(0.98)" },
      ],
      { duration: SWAP_MS, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" }
    )
    const key = cards.key
    const id = window.setTimeout(
      () => setCards((c) => (c.key === key ? { ...c, leaving: null } : c)),
      SWAP_MS
    )
    return () => window.clearTimeout(id)
  }, [cards.key])

  const step = (delta: number) => {
    if (count === 0) return
    go((((featured ?? (delta > 0 ? -1 : 0)) + delta) % count + count) % count)
  }

  const registerPin = React.useCallback((index: number, el: HTMLButtonElement | null) => {
    pinRefs.current[index] = el
  }, [])

  const onPinEnter = React.useCallback(
    (index: number, event: React.PointerEvent) => {
      if (event.pointerType === "touch" || live.current.dragging) return
      flushSync(() => {
        setHoverPin(index)
        select(index)
      })
    },
    [select]
  )

  const onPinLeave = React.useCallback((index: number, event: React.PointerEvent) => {
    if (event.pointerType === "touch") return
    setHoverPin((current) => (current === index ? null : current))
  }, [])

  const onPinKey = React.useCallback(
    (index: number, event: React.KeyboardEvent) => {
      const total = live.current.vectors.length
      if (event.altKey || event.ctrlKey || event.metaKey || total === 0) return
      let next: number
      if (event.key === "ArrowRight") next = (index + 1) % total
      else if (event.key === "ArrowLeft") next = (index - 1 + total) % total
      else if (event.key === "Home") next = 0
      else if (event.key === "End") next = total - 1
      else return
      event.preventDefault()
      go(next)
      pinRefs.current[next]?.focus({ preventScroll: true })
    },
    [go]
  )

  const onPinPress = React.useCallback(
    (index: number) => {
      const s = live.current
      if (s.moved) {
        s.moved = false
        return
      }
      if (s.pinnedNow && s.featured === index) {
        setPinned(false)
        return
      }
      select(index)
      setPinned(true)
      turnTo(index, false)
    },
    [select, turnTo]
  )

  const onPinFocus = React.useCallback(
    (index: number, targetEl: HTMLElement) => {
      if (!targetEl.matches(":focus-visible")) return
      select(index)
      if ((live.current.depths[index] ?? -1) < 0.55) turnTo(index, false)
    },
    [select, turnTo]
  )

  const beginDrag = (event: React.PointerEvent) => {
    const s = live.current
    s.dragging = true
    s.interacting = true
    s.turn = null
    event.currentTarget.setPointerCapture(event.pointerId)
    setInteracting(true)
    kick()
  }

  const endDrag = () => {
    const s = live.current
    s.dragging = false
    s.pressed = false
    s.pointerId = -1
    kick()
  }

  const tabStop = featured ?? 0
  const countries = new Set(items.map((item) => item.country ?? item.city)).size
  const shownItem = cards.shown === null ? undefined : items[cards.shown]
  const leavingItem = cards.leaving === null ? undefined : items[cards.leaving]
  const headingSize = wide
    ? width >= 1024
      ? "text-4xl leading-[1.1]"
      : "text-[1.75rem] leading-[1.15]"
    : width >= 420
      ? "text-[1.65rem] leading-[1.15]"
      : "text-2xl leading-tight"

  return (
    <section
      {...rest}
      ref={setRoot}
      data-slot="destination-globe"
      data-layout={wide ? "wide" : "stacked"}
      data-active={featured ?? ""}
      data-paused={pinned ? "true" : "false"}
      data-autoplay={running ? "running" : "held"}
      data-gl={glState}
      aria-labelledby={rest["aria-labelledby"] ?? (heading ? headingId : undefined)}
      className={cn(
        "relative isolate w-full overflow-hidden text-foreground",
        className
      )}
      onFocus={(event) => {
        onFocus?.(event)
        if ((event.target as HTMLElement).matches(":focus-visible")) setKeyboard(true)
      }}
      onBlur={(event) => {
        onBlur?.(event)
        const next = event.relatedTarget as Node | null
        if (!next || !event.currentTarget.contains(next)) setKeyboard(false)
      }}
    >
      <svg aria-hidden="true" className="pointer-events-none absolute size-0">
        <filter id={landFilterId} colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values={`0 0 0 0 ${LAND_COLOR[0]} 0 0 0 0 ${LAND_COLOR[1]} 0 0 0 0 ${LAND_COLOR[2]} -1.6 0 0 0 1.6`}
            result="land"
          />
          <feComposite in="land" in2="SourceGraphic" operator="in" />
        </filter>
      </svg>
      <div
        ref={stageRef}
        className={cn(
          "relative mx-auto w-full",
          wide ? "grid items-center gap-y-6 py-4" : "flex flex-col items-center gap-4 py-4"
        )}
        style={{
          maxWidth: MAX_CONTENT,
          paddingInline: pad,
          ...(wide
            ? {
                gridTemplateColumns: `${diameter}px minmax(0, 34rem)`,
                columnGap,
                justifyContent: "center",
              }
            : {}),
        }}
      >
        <header
          className={cn(
            "flex min-w-0 flex-col",
            wide
              ? "col-start-2 row-start-1 items-start self-end text-start"
              : "w-full items-center text-center"
          )}
        >
          {eyebrow && (
            <p className="m-0 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              {eyebrow}
            </p>
          )}
          {heading && (
            <h2
              id={headingId}
              className={cn(
                "font-heading m-0 mt-2 text-balance tracking-tight text-foreground",
                headingSize
              )}
            >
              {heading}
            </h2>
          )}
          {caption && (
            <p className="m-0 mt-3 max-w-prose text-pretty text-sm text-muted-foreground">
              {caption}
            </p>
          )}
          <div
            className={cn(
              "flex flex-wrap items-center gap-x-5 gap-y-2",
              wide ? "mt-5 justify-start" : "mt-3 justify-center"
            )}
          >
            <dl className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <div className="flex items-baseline gap-1">
                <dt className="order-2">{count === 1 ? text.place : text.places}</dt>
                <dd className="order-1 m-0 font-semibold text-foreground tabular-nums">{count}</dd>
              </div>
              <span aria-hidden="true" className="h-3 w-px bg-border" />
              <div className="flex items-baseline gap-1">
                <dt className="order-2">{countries === 1 ? text.country : text.countries}</dt>
                <dd className="order-1 m-0 font-semibold text-foreground tabular-nums">
                  {countries}
                </dd>
              </div>
            </dl>
            {action}
          </div>
        </header>

        <div
          ref={globeBoxRef}
          data-globe-box
          className={cn(
            "relative shrink-0 touch-pan-y select-none",
            wide && "col-start-1 row-span-2 row-start-1 self-center"
          )}
          style={{ width: diameter, height: diameter }}
          onPointerDown={(event) => {
            if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return
            const s = live.current
            s.pressed = true
            s.moved = false
            s.pointerId = event.pointerId
            s.pressX = s.lastX = event.clientX
            s.pressY = event.clientY
            s.lastMoveAt = event.timeStamp
            s.moveGap = 0
            s.velocity = 0
            if (!(event.target as Element).closest("[data-pin]")) beginDrag(event)
          }}
          onPointerMove={(event) => {
            const s = live.current
            if (!s.pressed || event.pointerId !== s.pointerId) return
            if (!s.dragging) {
              if (Math.hypot(event.clientX - s.pressX, event.clientY - s.pressY) < DRAG_SLOP)
                return
              s.moved = true
              beginDrag(event)
            }
            const now = event.timeStamp
            const delta = ((event.clientX - s.lastX) / Math.max(s.size, 1)) * Math.PI
            const elapsed = Math.max(now - s.lastMoveAt, 1)
            s.moveGap = elapsed
            s.lastX = event.clientX
            s.lastMoveAt = now
            s.phi += delta
            s.velocity = (delta / elapsed) * (1000 / 60)
            if (Math.abs(event.clientX - s.pressX) > DRAG_SLOP) s.moved = true
          }}
          onPointerUp={(event) => {
            const s = live.current
            if (event.pointerId !== s.pointerId) return
            if (s.dragging) {
              const grace = Math.min(250, Math.max(RELEASE_GRACE_MS, s.moveGap * 1.5))
              if (s.reduced || event.timeStamp - s.lastMoveAt > grace) s.velocity = 0
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                event.currentTarget.releasePointerCapture(event.pointerId)
            }
            endDrag()
          }}
          onPointerCancel={() => {
            live.current.velocity = 0
            endDrag()
          }}
          onLostPointerCapture={(event) => {
            if (event.pointerId === live.current.pointerId) endDrag()
          }}
        >
          <LiquidGlass
            data-globe-glass
            circular
            aria-hidden="true"
            appearance="dark"
            material="clear"
            refraction={48}
            bezel={Math.round(diameter * 0.12)}
            dispersion={0}
            blur={0}
            className="pointer-events-none absolute inset-[10%] rounded-full"
            style={{
              boxShadow:
                "0 30px 60px -30px rgb(0 0 0 / 0.5), inset 0 0 0 1px rgb(255 255 255 / 0.22)",
            }}
          />

          {glState === "unavailable" && (
            <div
              aria-hidden="true"
              data-globe-fallback
              className="pointer-events-none absolute inset-[10%] overflow-hidden rounded-full border border-border"
              style={{
                background:
                  "radial-gradient(circle at 36% 30%, color-mix(in oklab, var(--color-foreground) 12%, transparent), color-mix(in oklab, var(--color-foreground) 3%, transparent) 72%)",
              }}
            >
              <svg
                viewBox="0 0 100 100"
                className="size-full text-foreground/15"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
              >
                <ellipse cx="50" cy="50" rx="50" ry="14" />
                <ellipse cx="50" cy="50" rx="50" ry="32" />
                <line x1="0" y1="50" x2="100" y2="50" />
                <ellipse cx="50" cy="50" rx="18" ry="50" />
                <ellipse cx="50" cy="50" rx="36" ry="50" />
                <line x1="50" y1="0" x2="50" y2="100" />
              </svg>
            </div>
          )}

          <div
            ref={canvasHostRef}
            data-globe
            aria-hidden="true"
            className={cn(
              "absolute inset-0 cursor-grab transition-opacity duration-150 active:cursor-grabbing motion-reduce:transition-none",
              ready ? "opacity-100" : "opacity-0"
            )}
          />

          <div className="pointer-events-none absolute inset-0">
            {items.map((item, i) => (
              <Pin
                key={item.id}
                item={item}
                index={i}
                tone={toneOf(item, i)}
                size={pinSize}
                label={`${text.pin} ${item.name}, ${item.city}`}
                featured={i === featured}
                approaching={running && target === i}
                pressed={i === featured && pinned}
                tabbable={i === tabStop}
                register={registerPin}
                onEnter={onPinEnter}
                onLeave={onPinLeave}
                onPress={onPinPress}
                onKey={onPinKey}
                onFocusPin={onPinFocus}
              />
            ))}
          </div>
        </div>

        <LiquidGlass
          data-globe-card
          appearance="dark"
          material="clear"
          refraction={36}
          dispersion={0}
          blur={0}
          className={cn("relative w-full min-w-0 rounded-3xl", wide ? "col-start-2 row-start-2 self-start" : "max-w-md")}
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") setCardHover(true)
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") setCardHover(false)
          }}
        >
          <div
            ref={regionRef}
            data-quote-region
            aria-live={running ? "off" : "polite"}
            aria-atomic="true"
            className="relative grid touch-pan-y"
            onPointerDown={(event) => {
              if (event.pointerType === "mouse") return
              swipeRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
            }}
            onPointerUp={(event) => {
              const swipe = swipeRef.current
              if (!swipe || swipe.id !== event.pointerId) return
              swipeRef.current = null
              const dx = event.clientX - swipe.x
              const dy = event.clientY - swipe.y
              if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5)
                step(dx < 0 ? 1 : -1)
            }}
            onPointerCancel={() => {
              swipeRef.current = null
            }}
          >
            {items.map((item, i) => (
              <PlaceCard
                key={`sizer-${item.id}`}
                item={item}
                index={i}
                tone={toneOf(item, i)}
                roomy={roomy}
                mode="sizer"
                exploreLabel={text.explore}
                fromLabel={text.from}
              />
            ))}
            {leavingItem && cards.leaving !== null && (
              <PlaceCard
                key={`leaving-${cards.key}`}
                ref={leavingRef}
                item={leavingItem}
                index={cards.leaving}
                tone={toneOf(leavingItem, cards.leaving)}
                roomy={roomy}
                mode="leaving"
                exploreLabel={text.explore}
                fromLabel={text.from}
              />
            )}
            {shownItem && cards.shown !== null && (
              <PlaceCard
                key={`card-${cards.key}`}
                ref={cardRef}
                item={shownItem}
                index={cards.shown}
                tone={toneOf(shownItem, cards.shown)}
                roomy={roomy}
                mode="current"
                exploreLabel={text.explore}
                fromLabel={text.from}
              />
            )}
          </div>
          {count > 1 && (
            <LiquidGlass
              appearance="dark"
              material="clear"
              refraction={16}
              dispersion={0}
              blur={2}
              className={cn(
                "absolute z-10 flex items-center gap-0.5 rounded-full px-1 py-0.5",
                roomy ? "end-6 top-6" : "end-5 top-5"
              )}
            >
              <button
                type="button"
                aria-label={text.previous}
                className="grid size-7 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                onClick={() => step(-1)}
              >
                <Chevron direction="left" />
              </button>
              <span className="min-w-12 text-center text-xs text-white/80 tabular-nums">
                {featured === null ? "–" : featured + 1} / {count}
              </span>
              <button
                type="button"
                aria-label={text.next}
                className="grid size-7 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                onClick={() => step(1)}
              >
                <Chevron direction="right" />
              </button>
            </LiquidGlass>
          )}
        </LiquidGlass>

        {wide && (
          <svg
            aria-hidden="true"
            data-leader
            className="pointer-events-none absolute top-0 left-0 z-[95] size-px overflow-visible text-foreground"
          >
            <g
              ref={leaderRef}
              className="opacity-0 transition-opacity duration-200 motion-reduce:transition-none"
            >
              <line
                ref={lineRef}
                x1="0"
                y1="0"
                x2="1"
                y2="0"
                stroke="currentColor"
                strokeOpacity="0.55"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <circle ref={startDotRef} r="2.5" className="fill-foreground/60" />
              <circle
                ref={endDotRef}
                r="3.5"
                className="fill-background stroke-foreground/50"
                strokeWidth="1.2"
              />
            </g>
          </svg>
        )}
      </div>
    </section>
  )
}
