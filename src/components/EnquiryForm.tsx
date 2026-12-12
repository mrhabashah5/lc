"use client";

import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { gaId, loadMetaPixel, metaPixelId, trackEvent, trackMeta } from "@/lib/analytics";
import { site } from "@/lib/site";

const field =
  "mt-1.5 block w-full rounded-md border border-line bg-white px-3.5 py-3 text-base font-medium text-navy placeholder:font-normal placeholder:text-muted focus:border-green-ink focus:outline-none focus:ring-2 focus:ring-green/40";

/**
 * Enquiry form. Nothing is sent to this website: on submit, the answers are put into a
 * WhatsApp message and WhatsApp opens with that message ready for the visitor to send.
 */
export function EnquiryForm() {
  const chat = `https://wa.me/${site.whatsapp}`;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const lines = [
      "Hello! I am interested in your WPS services for my company.",
      `Name: ${value("name")}`,
      `Company: ${value("company")}`,
      value("phone") && `Phone: ${value("phone")}`,
      value("email") && `Email: ${value("email")}`,
      value("message") && `Message: ${value("message")}`,
    ].filter(Boolean);
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;

    // Counted the same way as a tap on any other WhatsApp button.
    if (gaId) trackEvent("whatsapp_click", { link_url: chat, page_path: location.pathname, source: "enquiry_form" });
    if (metaPixelId) {
      loadMetaPixel();
      trackMeta("Contact", { content_name: "WhatsApp form", page_path: location.pathname });
    }

    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = url; // pop-up blocked: open WhatsApp in this tab instead
  }

  return (
    <form
      id="enquiry"
      // Without JavaScript the form still opens the WhatsApp chat.
      action={chat}
      method="get"
      target="_blank"
      onSubmit={onSubmit}
      className="w-full max-w-lg rounded-xl bg-white p-5 shadow-2xl sm:p-7"
    >
      <h2 className="text-2xl">Get a WPS Quotation</h2>
      <p className="mt-1.5 text-muted">Fill in your details and continue on WhatsApp. Our team replies there.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold">
          Name<span aria-hidden="true">*</span>
          <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="block text-sm font-bold">
          Company<span aria-hidden="true">*</span>
          <input name="company" type="text" required autoComplete="organization" placeholder="Your company" className={field} />
        </label>
        <label className="block text-sm font-bold">
          Phone
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+971 5X XXX XXXX" className={field} />
        </label>
        <label className="block text-sm font-bold">
          Email
          <input name="email" type="email" autoComplete="email" placeholder="Your email" className={field} />
        </label>
        <label className="block text-sm font-bold sm:col-span-2">
          Message
          <textarea
            name="message"
            rows={3}
            placeholder="Number of employees, emirate and what you need help with"
            className={`${field} resize-y`}
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-md bg-green-ink px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-green-hover"
      >
        <WhatsAppIcon size={24} className="shrink-0" />
        Send on WhatsApp
        <ArrowRight size={20} aria-hidden="true" />
      </button>
      <p className="mt-3 text-center text-sm text-muted">
        WhatsApp opens with your message ready. Nothing is sent until you press send there.
      </p>
    </form>
  );
}
