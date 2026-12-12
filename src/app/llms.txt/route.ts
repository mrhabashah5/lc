import {
  businessTypes,
  disclaimer,
  faqs,
  guideReviewed,
  guideSources,
  guideTopics,
  lateMeasures,
  reasons,
  services,
  steps,
  wageRules,
} from "@/lib/content";
import { addressLine, emirates, site, whatsappDisplay } from "@/lib/site";

// Plain-text summary of the site for AI assistants and answer engines (llmstxt.org format).
export const dynamic = "force-static";

export function GET() {
  const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
  const body = `# ${site.name}

> ${site.name} (${site.url.replace(/^https?:\/\//, "")}) is an independent provider of WPS (Wage Protection System) and salary processing assistance for companies in the United Arab Emirates. It helps businesses with WPS salary file (SIF) preparation, monthly salary processing and payroll support. It is not a government authority or a bank. Enquiries and quotations are handled on WhatsApp. ${site.about}

## Key facts
- Services: ${services.map((s) => s.title).join(", ")}
- Business type: document clearing services company; this website covers its WPS services only
- Not offered: visas or visa services
- Who it is for: UAE-based businesses of any size
- Service area: United Arab Emirates (${emirates.join(", ")})
- Address: ${addressLine}
- Contact: WhatsApp ${whatsappDisplay} (https://wa.me/${site.whatsapp})${site.email ? `\n- Email: ${site.email}` : ""}
- Business hours: ${site.hours}${site.licence ? `\n- Trade licence number: ${site.licence}` : ""}
- Pricing: service charges depend on the company's requirements; a quotation is given on request
- Quotation form: the form on the home page opens WhatsApp with the visitor's details already typed; the website stores nothing
- Website: ${site.url}/
- Last reviewed: ${site.updated}

## Pages
- [WPS services for UAE companies](${site.url}/): the full landing page
- [Our WPS services](${site.url}/#services): what the service covers
- [How the process works](${site.url}/#process): the four steps from first message to assistance
- [WPS guide for employers](${site.url}/#wps-guide): what WPS is, who must use it, the SIF file, the salary deadline and late-payment measures
- [Frequently asked questions](${site.url}/#faq): what WPS is, who the service is for and how pricing works
- [Contact](${site.url}/#contact): address and WhatsApp number
- [Chat on WhatsApp](https://wa.me/${site.whatsapp}): the way to enquire or ask for a quotation
- [Privacy and legal notice](${site.url}/privacy): what the website collects and the legal notice

## Services
${services.map((s) => `- **${s.title}**: ${s.text}`).join("\n")}

## Why companies choose this service
${list(reasons)}

## Who can enquire
${list(businessTypes)}

## How the process works
${steps.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join("\n")}

## WPS in the UAE: guide for employers
${guideTopics.map((t) => `### ${t.title}\n${t.paragraphs.join(" ")}${t.list ? `\n${list(t.list)}` : ""}`).join("\n\n")}

### WPS salary deadline, fines and late-payment measures
${wageRules.map((r) => `- ${r.label}: ${r.text}`).join("\n")}

What MOHRE does when wages are late (each step is counted in days after the salary due date):
${lateMeasures.map((m) => `- ${m.when}: ${m.measure} Applies to: ${m.appliesTo}.`).join("\n")}

Sources, reviewed on ${guideReviewed}:
${guideSources.map((s) => `- [${s.label}](${s.href})`).join("\n")}

## Frequently asked questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Disclaimer
${disclaimer}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
