export const siteConfig = {
  name: "Tripx Holidays",
  shortName: "Tripx",
  email: "tripxholidayscok@gmail.com",
  phones: ["+91 90741 29228", "+91 95264 26156"],
  // WhatsApp number in international format, digits only.
  whatsappNumber: "919074129228",
  address:
    "Opposite Guardian Angel H.S. School, Manjummel, Kalamassery, Ernakulam, Kochi, Kerala – 683501, India",
}

export function getTelUrl(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`
}

export function getMapsUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`
}

export function getWhatsAppUrl(message: string) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`
}

export function unsplash(photoId: string, width = 1600) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`
}
