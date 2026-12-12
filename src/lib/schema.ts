import { faqs, services } from "@/lib/content";
import { emirates, site } from "@/lib/site";

/** schema.org data for the page: the business, its services, the page itself and the FAQs. */
export function siteGraph() {
  const business = `${site.url}/#business`;
  const areaServed = [
    { "@type": "Country", name: "United Arab Emirates" },
    ...emirates.map((name) => ({ "@type": "AdministrativeArea", name })),
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": business,
        name: site.name,
        url: site.url,
        description: site.description,
        image: `${site.url}/opengraph-image`,
        logo: `${site.url}/icon.svg`,
        telephone: `+${site.whatsapp}`,
        ...(site.email ? { email: site.email } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.city,
          addressCountry: site.address.countryCode,
        },
        areaServed,
        knowsAbout: ["Wage Protection System (WPS)", "WPS salary file (SIF) preparation", "Salary processing", "Payroll"],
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
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.text, areaServed, provider: { "@id": business } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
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
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": business },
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
