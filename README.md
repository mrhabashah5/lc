# WPS Services UAE

A one-page landing site for WPS (Wage Protection System) services for UAE companies. Every button opens a WhatsApp chat with the first message already typed.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things are

| What | File |
| --- | --- |
| Business details: name, WhatsApp number, address, page title and description | `src/lib/site.ts` |
| Page text: services, reasons, business types, steps, FAQs, disclaimer | `src/lib/content.ts` |
| Page layout and sections | `src/app/page.tsx` |
| Colours and shared styles | `src/app/globals.css` |
| Structured data for search engines | `src/lib/schema.ts` |
| Share image | `src/app/opengraph-image.tsx` |
| Summary for AI assistants (`/llms.txt`) | `src/app/llms.txt/route.ts` |
| Crawler rules (`/robots.txt`) | `src/app/robots.ts` |

## Settings

Copy `.env.example` to `.env.local`. The contact email and business hours are hidden on the page until `NEXT_PUBLIC_WPS_EMAIL` and `NEXT_PUBLIC_WPS_HOURS` are set.

## Tracking

WhatsApp button clicks are recorded as a GA4 `whatsapp_click` event (when `NEXT_PUBLIC_GA_ID` is set) and a Meta Pixel `Contact` event.
