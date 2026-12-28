import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl px-4 py-24 text-center">
      <div>
        <h1 className="text-4xl">Page not found</h1>
        <p className="mt-3 text-white/70">
          That route is not in the current travel catalog.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
        >
          Back home
        </Link>
      </div>
    </div>
  )
}
