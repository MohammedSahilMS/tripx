# Tripx Holidays

Frontend for Tripx Holidays. Built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui, with a liquid glass visual theme.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update client details

Edit `lib/site.ts`:

- `whatsappNumber` — international format, digits only (example: `9198XXXXXXXX`)
- `email`, `phoneDisplay`, `address`

Brand copy lives in `lib/i18n/messages/en.ts`, with Arabic and Hindi in `ar.ts` and `hi.ts`.

Edit `lib/packages.ts` when the client shares the real package catalog, then update the matching package copy in the language files.

The site defaults to English. Use the language selector in the navbar for العربية and हिन्दी.

The floating WhatsApp button, header button, contact form, and package enquiry links all use the number in `lib/site.ts`.
