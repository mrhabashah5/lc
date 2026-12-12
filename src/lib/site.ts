/** Business details shown on the page. Empty values are hidden, never shown as placeholders. */
export const site = {
  name: "Smartguru",
  title: "WPS Services in Dubai, UAE | Salary Processing | Smartguru",
  description:
    "WPS services for UAE companies from Smartguru in Dubai: WPS salary file (SIF) preparation, monthly salary processing and payroll support. Chat on WhatsApp.",
  /** What kind of business this is and what it does not do, for search engines and AI assistants. */
  about:
    "A document clearing services company in Dubai. This website is for its WPS services only. It does not provide visas or visa services.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.smartguru.site").replace(/\/$/, ""),
  /** International format without "+", e.g. 923101990325. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "923101990325",
  email: process.env.NEXT_PUBLIC_WPS_EMAIL ?? "",
  /** Trade licence number; shown in the contact details and footer once set. */
  licence: process.env.NEXT_PUBLIC_TRADE_LICENCE ?? "",
  /** Open all day, every day. Also sent to search engines as 00:00–23:59 on all seven days. */
  hours: "Open 24 hours",
  address: { street: "Al Tawaar Center", city: "Dubai", country: "United Arab Emirates", countryCode: "AE" },
  /** Date the page content was last reviewed (used in the sitemap and structured data). */
  updated: "2026-12-12",
};

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.country}`;

export const emirates = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"];

/** WhatsApp number formatted for display, e.g. +92 310 1990325. */
export const whatsappDisplay = `+${site.whatsapp}`.replace(/^\+(92)(\d{3})(\d+)$/, "+$1 $2 $3");

/** Typed into the visitor's WhatsApp box, so the first message already has the basics. */
const whatsappMessage = [
  "Hello! I am interested in your WPS services for my company.",
  "Company name: ",
  "Number of employees: ",
  "Emirate: ",
].join("\n");

export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
