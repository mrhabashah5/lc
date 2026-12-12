import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Briefcase,
  Building2,
  CalendarClock,
  Check,
  ClipboardList,
  Clock,
  FileSpreadsheet,
  Handshake,
  HardHat,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
  ReceiptText,
  ShieldCheck,
  ShoppingBag,
  SprayCan,
  Store,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Analytics } from "@/components/Analytics";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Logo } from "@/components/Logo";
import { WhatsAppCta } from "@/components/WhatsAppCta";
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
import { siteGraph } from "@/lib/schema";
import { addressLine, emirates, site, whatsappDisplay, whatsappHref } from "@/lib/site";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#process", label: "Process" },
  { href: "#wps-guide", label: "WPS Guide" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const serviceIcons = [FileSpreadsheet, Banknote, Users, Briefcase];
const businessIcons = [Building2, ShoppingBag, HardHat, UtensilsCrossed, Store, SprayCan, Briefcase];
const stepIcons = [MessageCircle, ClipboardList, ReceiptText, Handshake];
const guideIcons = [ShieldCheck, Building2, Landmark, FileSpreadsheet];

const emirateList = `${emirates.slice(0, -1).join(", ")} and ${emirates.at(-1)}`;

function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <p className={`text-sm font-bold tracking-widest uppercase ${onDark ? "text-green-bright" : "text-green-ink"}`}>{children}</p>
  );
}

/** Right side of the hero: the enquiry form on top of a photo of Dubai's skyline. */
function HeroVisual() {
  return (
    <div className="relative isolate flex items-center justify-center overflow-hidden bg-navy px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
      {/* Served as-is: the file is already a small WebP, so re-encoding it would only lose quality. */}
      <Image
        src="/dubai-business-bay-skyline.webp"
        alt="Dubai skyline with the Burj Khalifa and the towers of Business Bay"
        fill
        unoptimized
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="-z-20 object-cover object-[50%_20%]"
      />
      {/* Darkens the photo so the white form stands out. */}
      <div className="absolute inset-0 -z-10 bg-navy/55" />
      <EnquiryForm />
    </div>
  );
}

export default function HomePage() {
  const contact = [
    { icon: MapPin, label: "Address", value: `${addressLine}.` },
    { icon: MessageCircle, label: "WhatsApp", value: whatsappDisplay, href: whatsappHref },
    ...(site.email ? [{ icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
    { icon: Clock, label: "Business Hours", value: site.hours },
    ...(site.licence ? [{ icon: BadgeCheck, label: "Trade Licence No.", value: site.licence }] : []),
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <header id="top" className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="font-semibold text-navy underline-offset-8 hover:text-green-ink hover:underline">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {/* Phones use the fixed bar at the bottom instead. */}
          <div className="hidden md:block">
            <WhatsAppCta size="sm">WhatsApp Us</WhatsAppCta>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* Hero */}
        <section className="bg-white">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:py-14 lg:pr-6 lg:pl-[max(2rem,calc(100%_-_34rem))]">
              <Eyebrow>Wage Protection System (WPS) support in Dubai</Eyebrow>
              <h1 className="mt-4 text-[2.5rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem]">
                WPS Services for <span className="underline-green">UAE Companies</span>
              </h1>
              <p className="mt-5 text-xl font-bold text-balance text-green-ink sm:text-2xl">Simplify your monthly salary processing!</p>
              <p id="intro" className="mt-5 text-lg leading-relaxed text-muted">
                Looking for professional WPS services in the UAE? {site.name} provides WPS and salary processing assistance to
                businesses,
                helping companies manage their monthly salary processing requirements conveniently and efficiently.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Whether you operate a small business or an established company, our team is ready to assist you with your WPS
                requirements.
              </p>
              <div className="mt-8 flex flex-col gap-x-4 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
                <WhatsAppCta className="sm:whitespace-nowrap">Contact Us on WhatsApp</WhatsAppCta>
                <a href="#services" className="inline-flex items-center justify-center gap-2 px-1 py-3 font-bold whitespace-nowrap text-navy hover:text-green-ink">
                  See our services <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-navy">
                {["Small and large companies", "Across the UAE", "Quotation on WhatsApp", site.hours].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check size={18} strokeWidth={3} className="text-green-ink" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <HeroVisual />
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section bg-surface">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>What we do</Eyebrow>
              <h2 className="section-title mt-3">Our WPS Services</h2>
              <p className="mt-4 text-lg text-muted">
                Support for each part of your company&apos;s monthly WPS salary processing in the UAE.
              </p>
            </div>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => {
                const Icon = serviceIcons[i];
                return (
                  <li key={s.title} className="relative rounded-lg border border-line bg-white p-6 shadow-card">
                    <span className="absolute top-0 right-0 rounded-tr-lg rounded-bl-lg bg-navy px-3 py-1.5 text-xs font-bold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-soft text-green-ink">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-xl">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                  </li>
                );
              })}
            </ul>
            <div className="mt-12 flex flex-col items-center gap-5 rounded-lg bg-white p-6 text-center shadow-card sm:flex-row sm:justify-between sm:p-8 sm:text-left">
              <p className="text-2xl font-bold">Need assistance with WPS?</p>
              <WhatsAppCta className="w-full sm:w-auto">Chat with Our Team on WhatsApp</WhatsAppCta>
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section id="why-us" className="bg-white">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center bg-navy px-5 py-14 text-white sm:px-8 lg:py-24 lg:pr-14 lg:pl-[max(2rem,calc(100%_-_34rem))]">
              <Eyebrow onDark>Why us</Eyebrow>
              <h2 className="section-title mt-3 text-white">Why Choose Our WPS Services?</h2>
              <p className="mt-5 text-lg leading-relaxed text-on-navy">
                Our goal is to make your company&apos;s WPS processing easier and more convenient.
              </p>
              <p className="mt-4 leading-relaxed text-on-navy">We assist companies in {emirateList}.</p>
              <div className="mt-8">
                <WhatsAppCta variant="bright" className="w-full sm:w-auto">
                  Chat with Us on WhatsApp
                </WhatsAppCta>
              </div>
            </div>
            <ul className="grid content-center gap-4 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:py-24 lg:pl-14 lg:pr-[max(2rem,calc(100%_-_34rem))]">
              {reasons.map((r) => (
                <li key={r} className="flex items-start gap-3 rounded-lg border border-line p-5 font-semibold">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-ink text-white">
                    <Check size={16} strokeWidth={3.5} aria-hidden="true" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Business types */}
        <section id="businesses" className="section bg-surface">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>Who we help</Eyebrow>
              <h2 className="section-title mt-3">WPS Services for All Types of Businesses</h2>
              <p className="mt-4 text-lg text-muted">We welcome enquiries from:</p>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {businessTypes.map((b, i) => {
                const Icon = businessIcons[i];
                return (
                  <li key={b} className="flex flex-col items-start gap-3 rounded-lg border border-line bg-white p-5 font-semibold">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-soft text-green-ink">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    {b}
                  </li>
                );
              })}
              <li className="flex flex-col justify-center gap-2 rounded-lg bg-navy p-5 text-white">
                <span className="font-bold">Is your business not listed?</span>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-green-bright underline underline-offset-4">
                  Ask us on WhatsApp <ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            </ul>
            <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted">
              Whether your company has a small team or a larger workforce, contact us to discuss your requirements.
            </p>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="section bg-white">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>4 simple steps</Eyebrow>
              <h2 className="section-title mt-3">How Our Process Works</h2>
            </div>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => {
                const Icon = stepIcons[i];
                return (
                  <li key={s.title} className="rounded-lg border border-line p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold tracking-widest text-green-ink uppercase">Step {i + 1}</span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Employer guide. The rules and their sources are in src/lib/content.ts. */}
        <section id="wps-guide" className="section bg-surface">
          <div className="container-x">
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow>WPS guide</Eyebrow>
              <h2 className="section-title mt-3">WPS in the UAE: A Short Guide for Employers</h2>
              <p className="mt-4 text-lg text-muted">
                What the Wage Protection System is, who must use it, how the salary file works, and what the Ministry of Human
                Resources and Emiratisation (MOHRE) does when salaries are paid late.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {guideTopics.map((t, i) => {
                const Icon = guideIcons[i];
                return (
                  <article key={t.id} id={t.id} className="rounded-lg border border-line bg-white p-6 shadow-card sm:p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-soft text-green-ink">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-xl">{t.title}</h3>
                    {t.paragraphs.map((p) => (
                      <p key={p} className="mt-3 leading-relaxed text-muted">
                        {p}
                      </p>
                    ))}
                    {t.list ? (
                      <ul className="mt-3 space-y-2">
                        {t.list.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 leading-relaxed text-muted">
                            <Check size={18} strokeWidth={3} className="mt-1 shrink-0 text-green-ink" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                );
              })}
            </div>

            <article id="wps-deadline-fines" className="mt-5 rounded-lg border border-line bg-white p-6 shadow-card sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                  <CalendarClock size={24} aria-hidden="true" />
                </span>
                <h3 className="text-2xl">WPS Salary Deadline, Fines and Late-Payment Measures</h3>
              </div>
              <dl className="mt-6 grid gap-4 md:grid-cols-2">
                {wageRules.map((r) => (
                  <div key={r.label} className="rounded-lg bg-surface p-5">
                    <dt className="text-sm font-bold tracking-widest text-green-ink uppercase">{r.label}</dt>
                    <dd className="mt-2 leading-relaxed">{r.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 text-lg font-bold">What MOHRE does when wages are late</p>
              <p className="mt-1 text-muted">Each step is counted in days after the salary due date.</p>
              <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {lateMeasures.map((m) => (
                  <li key={m.when} className="rounded-lg border border-line p-5">
                    <span className="inline-block rounded-md bg-navy px-2.5 py-1 text-sm font-bold text-white">{m.when}</span>
                    <p className="mt-3 leading-relaxed font-semibold">{m.measure}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">Applies to: {m.appliesTo}.</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 leading-relaxed text-muted">
                The resolution does not list fine amounts. Fines are applied under Cabinet Resolution No. 21 of 2020.
              </p>
            </article>

            <div className="mt-8 text-sm leading-relaxed text-muted">
              <p className="font-bold text-navy">Sources, reviewed on {guideReviewed}</p>
              <ul className="mt-2 space-y-1">
                {guideSources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-green-ink underline underline-offset-4">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 max-w-4xl">
                This guide is general information and is not legal advice. Rules can change, so please confirm the current
                requirements with MOHRE or with your bank. {site.name} is an independent business. It is not part of MOHRE or
                the Central Bank of the UAE, and those bodies do not endorse it.
              </p>
            </div>

            <div className="mt-10 flex flex-col items-center gap-5 rounded-lg bg-white p-6 text-center shadow-card sm:flex-row sm:justify-between sm:p-8 sm:text-left">
              <p className="text-2xl font-bold">Need help with your WPS salary file?</p>
              <WhatsAppCta className="w-full sm:w-auto">Ask Us on WhatsApp</WhatsAppCta>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-navy text-white">
          <div className="container-x section flex flex-col items-center text-center">
            <h2 className="section-title max-w-3xl text-white">Get Professional WPS Assistance Today!</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-on-navy">
              Looking for reliable WPS support for your UAE company? Let our team help you simplify your monthly salary processing
              requirements.
            </p>
            <p className="mt-8 text-sm font-bold tracking-widest text-green-bright uppercase">Contact our team today</p>
            <WhatsAppCta variant="bright" className="mt-4 w-full sm:w-auto">
              Chat with Us on WhatsApp
            </WhatsAppCta>
            <p className="mt-4 text-on-navy">
              WhatsApp: <span className="font-bold text-white">{whatsappDisplay}</span>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section bg-surface">
          <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="section-title mt-3">Frequently Asked Questions</h2>
              <p className="mt-4 text-lg text-muted">
                Couldn&apos;t find what you are looking for?{" "}
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold text-green-ink underline underline-offset-4">
                  Ask us on WhatsApp
                </a>
                .
              </p>
            </div>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0} className="group rounded-lg border border-line bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-bold">
                    <h3 className="text-lg">{f.q}</h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-soft text-green-ink transition-transform group-open:rotate-45">
                      <Plus size={18} strokeWidth={3} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section bg-white">
          <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>Contact {site.name}</Eyebrow>
              <h2 className="section-title mt-3">WPS Services for UAE Businesses</h2>
              <address className="mt-8 not-italic">
                <ul className="space-y-5">
                  {contact.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-soft text-green-ink">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold tracking-wider text-muted uppercase">{label}</span>
                        {href ? (
                          <a
                            href={href}
                            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="text-lg font-bold underline-offset-4 hover:text-green-ink hover:underline"
                          >
                            {value}
                          </a>
                        ) : (
                          <span className="text-lg font-bold">{value}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </address>
            </div>
            <div className="flex flex-col justify-center rounded-lg bg-navy p-8 text-white sm:p-10">
              <h3 className="text-2xl text-white sm:text-3xl">Tell us about your company&apos;s WPS requirements</h3>
              <p className="mt-4 text-lg leading-relaxed text-on-navy">
                Send us a WhatsApp message. We will discuss your requirements and explain the next steps.
              </p>
              <WhatsAppCta variant="bright" className="mt-7 w-full sm:w-auto sm:self-start">
                Contact Us Today
              </WhatsAppCta>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy pb-28 text-on-navy md:pb-0">
        <div className="container-x py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <Logo onDark />
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-white">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="underline-offset-4 hover:underline">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <p className="mt-8 border-t border-white/15 pt-8 text-sm leading-relaxed italic">{disclaimer}</p>
          <p className="mt-4 text-sm">
            © {site.updated.slice(0, 4)} {site.name}. {addressLine}.{site.licence ? ` Trade licence no. ${site.licence}.` : ""}{" "}
            <Link href="/privacy" className="font-semibold text-white underline underline-offset-4">
              Privacy and legal notice
            </Link>
          </p>
        </div>
      </footer>

      {/* Always-visible WhatsApp button on phones */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <WhatsAppCta className="w-full">Chat on WhatsApp</WhatsAppCta>
      </div>

      <JsonLd data={siteGraph()} />
      <Analytics />
    </>
  );
}
