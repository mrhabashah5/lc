import { faqs, guideSources, services, steps } from "@/lib/content";
import { emirates, site } from "@/lib/site";

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** schema.org data for the page: the business, its services, the page itself, the steps and the FAQs. */
export function siteGraph() {
  const business = `${site.url}/#business`;
  const website = `${site.url}/#website`;
  const image = `${site.url}/opengraph-image`;
  const areaServed = [
    { "@type": "Country", name: "United Arab Emirates" },
    ...emirates.map((name) => ({ "@type": "AdministrativeArea", name })),
  ];
  const serviceId = (title: string) => `${site.url}/#service-${slug(title)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": business,
        name: site.name,
        alternateName: `${site.name} WPS Services`,
        url: site.url,
        description: site.description,
        disambiguatingDescription: site.about,
        image,
        logo: `${site.url}/apple-icon.png`,
        telephone: `+${site.whatsapp}`,
        ...(site.email ? { email: site.email } : {}),
        ...(site.licence ? { identifier: { "@type": "PropertyValue", name: "Trade licence number", value: site.licence } } : {}),
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.city,
          addressCountry: site.address.countryCode,
        },
        areaServed,
        knowsAbout: [
          "Wage Protection System (WPS)",
          "WPS salary file (SIF) preparation",
          "WPS registration",
          "MOHRE wage payment rules",
          "Salary processing",
          "Payroll",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: `+${site.whatsapp}`,
          url: `https://wa.me/${site.whatsapp}`,
          areaServed: "AE",
          availableLanguage: ["English"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "WPS services",
          itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@id": serviceId(s.title) } })),
        },
      },
      ...services.map((s) => ({
        "@type": "Service",
        "@id": serviceId(s.title),
        name: s.title,
        serviceType: s.title,
        description: s.text,
        provider: { "@id": business },
        areaServed,
        audience: { "@type": "BusinessAudience", name: "Companies based in the United Arab Emirates" },
      })),
      {
        "@type": "WebSite",
        "@id": website,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en-AE",
        publisher: { "@id": business },
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: "en-AE",
        dateModified: site.updated,
        lastReviewed: site.updated,
        // The official texts the employer guide is written from.
        citation: guideSources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.href })),
        isPartOf: { "@id": website },
        about: { "@id": business },
        mainEntity: { "@id": business },
        primaryImageOfPage: { "@type": "ImageObject", url: image, width: 1200, height: 630 },
        // The parts of the page that answer "what is this?" in a sentence or two.
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "#intro"] },
      },
      {
        "@type": "HowTo",
        "@id": `${site.url}/#process`,
        name: "How to get WPS services for a UAE company",
        step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
