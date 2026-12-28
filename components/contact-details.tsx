import { Mail, MapPin, Phone } from "lucide-react"

import type { Dictionary } from "@/lib/i18n/types"
import { getMapsUrl, getTelUrl, siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"

export function ContactDetails({
  contact,
  className,
}: {
  contact: Dictionary["contact"]
  className?: string
}) {
  return (
    <address className={cn("space-y-3 text-sm text-white/80 not-italic", className)}>
      <div className="flex items-start gap-3">
        <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
        <span className="sr-only">{contact.phoneLabel}</span>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {siteConfig.phones.map((phone) => (
            <a
              key={phone}
              href={getTelUrl(phone)}
              dir="ltr"
              className="whitespace-nowrap hover:text-white"
            >
              {phone}
            </a>
          ))}
        </div>
      </div>
      <div className="flex items-start gap-3">
        <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
        <span className="sr-only">{contact.emailLabel}</span>
        <a
          href={`mailto:${siteConfig.email}`}
          dir="ltr"
          className="break-all hover:text-white"
        >
          {siteConfig.email}
        </a>
      </div>
      <div className="flex items-start gap-3">
        <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
        <span className="sr-only">{contact.addressLabel}</span>
        <a
          href={getMapsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="leading-relaxed hover:text-white"
        >
          {contact.address}
        </a>
      </div>
    </address>
  )
}
