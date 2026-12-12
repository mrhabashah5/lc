import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import { gaId, metaPixelId } from "@/lib/analytics";
import { disclaimer } from "@/lib/content";
import { addressLine, site, whatsappDisplay, whatsappHref } from "@/lib/site";

const title = "Privacy and Legal Notice";
const description = `What the ${site.name} website collects, how enquiries sent on WhatsApp are used, and the legal notice for its WPS services.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", siteName: site.name, locale: "en_AE", title: `${title} | ${site.name}`, description, url: "/privacy" },
  twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
};

const reviewed = new Date(`${site.updated}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl">{heading}</h2>
      <div className="mt-3 space-y-3 text-lg leading-relaxed text-muted">{children}</div>
    </section>
  );
}

const link = "font-bold text-green-ink underline underline-offset-4";

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
          <Logo href="/" />
          <Link href="/" className="font-semibold text-navy underline-offset-8 hover:text-green-ink hover:underline">
            Back to WPS services
          </Link>
        </div>
      </header>

      <main className="flex-1 bg-white">
        <div className="container-x section max-w-3xl">
          <h1 className="text-4xl sm:text-5xl">{title}</h1>
          <p className="mt-4 text-muted">Last reviewed on {reviewed}.</p>

          <Section heading="Who we are">
            <p>
              This website belongs to {site.name}, {addressLine}. You can reach us on WhatsApp at{" "}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={link}>
                {whatsappDisplay}
              </a>
              {site.email ? (
                <>
                  {" "}
                  or by email at{" "}
                  <a href={`mailto:${site.email}`} className={link}>
                    {site.email}
                  </a>
                </>
              ) : null}
              .
            </p>
          </Section>

          <Section heading="What this website collects">
            <p>
              The website has no accounts and does not store what you type. The quotation form on the home page does not send your
              answers to the website. It puts them into a WhatsApp message, which opens on your device for you to send.
            </p>
            {metaPixelId ? (
              <p>
                We use the Meta Pixel, a tool from Meta Platforms (Facebook and Instagram), to measure how our adverts perform. It
                records visits to this website and taps on the WhatsApp buttons, and it may place cookies in your browser. Meta may
                connect this with your Facebook or Instagram account under its own privacy policy.
              </p>
            ) : null}
            {gaId ? (
              <p>
                We use Google Analytics to count visits and see which parts of the page are used. It may place cookies in your
                browser.
              </p>
            ) : null}
            <p>
              Our hosting provider keeps standard technical logs, such as the IP address, browser type and time of each request, to
              keep the website running and secure.
            </p>
          </Section>

          <Section heading="When you contact us on WhatsApp">
            <p>
              When you send us a message, we receive your phone number, your WhatsApp name and whatever you choose to send, such as
              your name, company name, email address and details of your requirements.
            </p>
            <p>
              We use this information to reply to you, prepare a quotation and provide the service you ask for. We share it with
              others only when that is needed to provide the service you asked for, or when the law requires it.
            </p>
            <p>WhatsApp is operated by Meta and handles messages under its own privacy policy.</p>
          </Section>

          <Section heading="Your choices">
            <p>
              You can block or delete cookies in your browser settings, and you can manage advert tracking in your Facebook or
              Instagram account settings.
            </p>
            <p>
              To see, correct or delete the information you have sent us, message us on WhatsApp and we will handle your request.
            </p>
          </Section>

          <Section heading="Legal notice">
            <p>{disclaimer}</p>
            <p>
              The WPS guide on this website is general information and is not legal advice. Rules can change, so please confirm the
              current requirements with the Ministry of Human Resources and Emiratisation (MOHRE) or with your bank.
            </p>
            <p>
              MOHRE and the Central Bank of the UAE are named on this website only to explain the rules. {site.name} is not part of
              those bodies and they do not endorse it.
            </p>
            <p>
              The text and design of this website belong to {site.name}. The photo of the Dubai skyline is by Sirav Talwar on
              Unsplash.
            </p>
          </Section>

          <Section heading="Changes to this notice">
            <p>We may update this notice when the website or our services change. The date at the top shows the latest review.</p>
          </Section>

          <div className="mt-12">
            <WhatsAppCta className="w-full sm:w-auto">Contact Us on WhatsApp</WhatsAppCta>
          </div>
        </div>
      </main>

      <footer className="bg-navy text-on-navy">
        <div className="container-x flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.updated.slice(0, 4)} {site.name}. {addressLine}.
          </p>
          <Link href="/" className="font-semibold text-white underline underline-offset-4">
            WPS services for UAE companies
          </Link>
        </div>
      </footer>
    </>
  );
}
