# Smartguru WPS services

A one-page landing site for Smartguru's WPS (Wage Protection System) services for UAE companies. Every button opens a WhatsApp chat with the first message already typed, and the quotation form in the hero opens WhatsApp with the visitor's answers. The website stores nothing.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things are

| What | File |
| --- | --- |
| Business details: name, WhatsApp number, address, hours, page title and description | `src/lib/site.ts` |
| Page text: services, reasons, business types, steps, FAQs, disclaimer, and the employer guide (UAE rules with their sources) | `src/lib/content.ts` |
| Page layout and sections | `src/app/page.tsx` |
| Quotation form (opens WhatsApp) | `src/components/EnquiryForm.tsx` |
| Privacy and legal notice (`/privacy`) | `src/app/privacy/page.tsx` |
| Colours and shared styles | `src/app/globals.css` |
| Structured data for search engines | `src/lib/schema.ts` |
| Share image | `src/app/opengraph-image.tsx` |
| Summary for AI assistants (`/llms.txt`) | `src/app/llms.txt/route.ts` |
| Crawler rules (`/robots.txt`) | `src/app/robots.ts` |

## Settings

Copy `.env.example` to `.env.local`. The contact email and trade licence number are hidden on the page until `NEXT_PUBLIC_WPS_EMAIL` and `NEXT_PUBLIC_TRADE_LICENCE` are set.

## Tracking

WhatsApp button clicks and quotation form submissions are recorded as a GA4 `whatsapp_click` event (when `NEXT_PUBLIC_GA_ID` is set) and a Meta Pixel `Contact` event.
