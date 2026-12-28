"use client"

import { FormEvent, useState } from "react"

import { useI18n } from "@/components/i18n-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { interpolate } from "@/lib/i18n/dictionaries"
import { getWhatsAppUrl } from "@/lib/site"

export function ContactForm() {
  const { dict } = useI18n()
  const [name, setName] = useState("")
  const [destination, setDestination] = useState("")
  const [message, setMessage] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = [
      dict.contact.hello,
      name ? interpolate(dict.contact.nameLine, { name }) : null,
      destination
        ? interpolate(dict.contact.interestLine, { destination })
        : null,
      message || dict.contact.defaultMessage,
    ]
      .filter(Boolean)
      .join(" ")

    window.open(getWhatsAppUrl(text), "_blank", "noopener,noreferrer")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">{dict.contact.name}</Label>
        <Input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={dict.contact.namePlaceholder}
          className="h-11 rounded-xl bg-white/8"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="destination">{dict.contact.destination}</Label>
        <Input
          id="destination"
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          placeholder={dict.contact.destinationPlaceholder}
          className="h-11 rounded-xl bg-white/8"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">{dict.contact.message}</Label>
        <Textarea
          id="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={dict.contact.messagePlaceholder}
          className="min-h-32 rounded-xl bg-white/8"
        />
      </div>
      <Button
        type="submit"
        className="h-11 w-full rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5d]"
      >
        <WhatsAppIcon className="size-4" />
        {dict.contact.send}
      </Button>
    </form>
  )
}
