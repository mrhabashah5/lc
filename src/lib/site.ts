/** Business details shown on the page. Empty values are hidden, never shown as placeholders. */
export const site = {
  name: "WPS Services UAE",
  title: "WPS Services in UAE | WPS Salary Processing in Dubai",
  description:
    "WPS services for UAE companies: WPS salary file preparation, monthly salary processing and payroll support in Dubai and across the UAE. Chat on WhatsApp.",
  /** What kind of business this is and what it does not do, for search engines and AI assistants. */
  about:
    "A document clearing services company in Dubai. This website is for its WPS services only. It does not provide visas or visa services.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.smartguru.site").replace(/\/$/, ""),
  /** International format without "+", e.g. 923101990325. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "923101990325",
  email: process.env.NEXT_PUBLIC_WPS_EMAIL ?? "",
  hours: process.env.NEXT_PUBLIC_WPS_HOURS ?? "",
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
