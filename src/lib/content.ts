export const services = [
  {
    title: "WPS File Preparation",
    text: "Get assistance with preparing your company's WPS salary files (SIF) according to your processing requirements.",
  },
  {
    title: "Salary Processing Assistance",
    text: "Get professional assistance with your company's monthly salary processing.",
  },
  {
    title: "Payroll Support",
    text: "Convenient support for businesses managing their employee salary requirements.",
  },
  {
    title: "WPS Business Assistance",
    text: "Get guidance and assistance with your company's WPS-related requirements.",
  },
];

export const reasons = [
  "Professional business support",
  "Convenient service process",
  "Assistance with monthly WPS requirements",
  "Support for businesses across the UAE",
  "Responsive customer service",
  "Solutions tailored to your business requirements",
];

export const businessTypes = [
  "Small and medium-sized businesses",
  "Trading companies",
  "Construction companies",
  "Restaurants and cafeterias",
  "Retail businesses",
  "Cleaning and maintenance companies",
  "Other UAE-based businesses",
];

export const steps = [
  { title: "Contact Us", text: "Send us a WhatsApp message and tell us about your company's WPS requirements." },
  { title: "Share Your Requirements", text: "Our team will understand your business needs and explain the available services." },
  { title: "Receive a Service Quotation", text: "Get information about the applicable service charges and processing requirements." },
  { title: "Get Assistance", text: "Our team will assist with the agreed WPS services." },
];

export const faqs = [
  {
    q: "What are WPS services?",
    a: "WPS stands for Wage Protection System. It is the UAE's electronic salary payment monitoring system for applicable private-sector employers.",
  },
  {
    q: "Do you provide WPS file preparation?",
    a: "Yes, we can assist with WPS file preparation as part of our available services.",
  },
  {
    q: "Do you provide services to small businesses?",
    a: "Yes, businesses of different sizes can contact us to discuss their requirements.",
  },
  {
    q: "How can I get your WPS services?",
    a: "Simply contact our team through WhatsApp. We will discuss your company's requirements and explain the next steps.",
  },
  {
    q: "How much do your WPS services cost?",
    a: "Service charges depend on your company's requirements. Contact us to receive a quotation.",
  },
  {
    q: "Is WPS mandatory in the UAE?",
    a: "Yes, for establishments registered with the Ministry of Human Resources and Emiratisation (MOHRE). They must pay their workers' wages through the Wage Protection System, apart from the few cases the ministry excludes.",
  },
  {
    q: "When are salaries due under WPS?",
    a: "Under Ministerial Resolution No. 340 of 2026, in force since 1 June 2026, wages for a month are due on the first day of the following month. A payment made after that date counts as a delay.",
  },
  {
    q: "What happens if salaries are paid late?",
    a: "MOHRE monitors payments electronically. It sends alerts from the second day after the due date and suspends new work permits on the fifth day. Fines, automatic labour disputes and further legal measures can follow from the eleventh day, depending on the size of the company and whether the delay is repeated.",
  },
  {
    q: "What is a SIF file?",
    a: "SIF stands for Salary Information File. It is the salary file a company sends to its bank or exchange house each pay period so that wages can be paid through WPS.",
  },
  {
    q: "Do you provide visa services?",
    a: "No. We are a document clearing services company and this service is for WPS only. We do not provide visas or visa services.",
  },
];

export const disclaimer =
  "We are an independent WPS service provider and are not a government authority or bank. Our services are subject to applicable UAE laws and requirements. We do not guarantee regulatory approval or acceptance of any WPS submission. We do not provide visas or visa services.";

/* ------------------------------------------------------------------
   Employer guide. Every rule below comes from MOHRE Ministerial
   Resolution No. 340 of 2026 (in force since 1 June 2026) or from the
   UAE Government portal. Re-check both before changing anything here.
------------------------------------------------------------------- */

export const guideReviewed = "12 December 2026";

export const guideSources = [
  {
    label: "Ministerial Resolution No. 340 of 2026 concerning the Wage Protection System (MOHRE)",
    href: "https://www.mohre.gov.ae/assets/download/1f19ab7b/Ministerial%20Resolution%20No.%200340%20of%202026.pdf.aspx",
  },
  {
    label: "Payment of salaries/wages (UAE Government portal)",
    href: "https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/payment-of-wages",
  },
];

export const guideTopics: { id: string; title: string; paragraphs: string[]; list?: string[] }[] = [
  {
    id: "what-is-wps",
    title: "What is the Wage Protection System (WPS)?",
    paragraphs: [
      "The Wage Protection System (WPS) is the electronic system that private-sector employers in the UAE use to pay salaries. It was developed by the Central Bank of the UAE, and the Ministry of Human Resources and Emiratisation (MOHRE) uses it to check that companies pay wages in full and on time.",
      "Salaries are sent through banks, exchange houses or other financial institutions that the Central Bank has authorised to provide the service. Each payment is recorded, which gives MOHRE a record of wage payments across the private sector.",
    ],
  },
  {
    id: "who-must-use-wps",
    title: "Who must use WPS?",
    paragraphs: [
      "All establishments registered with MOHRE must pay their workers' wages through WPS. The current rules are set by Ministerial Resolution No. 340 of 2026, which came into force on 1 June 2026.",
      "The resolution excludes a small number of cases, including:",
    ],
    list: [
      "Banks and financial institutions",
      "Places of worship",
      "Fishing boats and public taxis owned by individual UAE citizens",
      "Workers on approved unpaid leave, once MOHRE has been notified",
      "Workers holding mission work permits of up to three months",
    ],
  },
  {
    id: "wps-registration",
    title: "WPS registration: how a company starts",
    paragraphs: [
      "To pay salaries through WPS, a company needs an arrangement with a bank, exchange house or financial institution that the Central Bank has authorised to provide the service. Each pay period the company gives that provider its salary details, and the provider transfers the wages to the employees.",
      "A company may ask someone else to handle its wage payments, as long as MOHRE is given that party's details and a copy of the agreement. The company itself stays responsible for paying wages on time.",
    ],
  },
  {
    id: "sif-file",
    title: "What is a SIF file?",
    paragraphs: [
      "A Salary Information File (SIF) is the salary file a company sends to its bank or exchange house for each pay period. It holds a record for every employee being paid and a summary record with the company's totals.",
      "Each bank and exchange house publishes its own layout for the file, so the exact fields and the file name differ between providers. A file is commonly rejected when the number of employee records or the total amount does not match the summary record, or when an employee's details or account number are wrong.",
    ],
  },
];

export const wageRules = [
  {
    label: "Salary due date",
    text: "Wages for a month are due on the first day of the following month. A payment made after that date counts as a delay.",
  },
  {
    label: "Compliance threshold",
    text: "A company counts as compliant when it transfers at least 85% of the total wages due by the due date. Lawful deductions are taken into account, and workers keep the right to their full wages.",
  },
];

/** What MOHRE does when wages are late. The resolution counts each step in days following the due date. */
export const lateMeasures = [
  { when: "From the due date", measure: "Electronic monitoring until payment is proven.", appliesTo: "All establishments" },
  { when: "From the 2nd day after", measure: "Notifications and alerts telling the company to pay.", appliesTo: "Non-compliant establishments" },
  { when: "5th day after", measure: "New work permits are suspended, with a warning to pay.", appliesTo: "Non-compliant establishments" },
  {
    when: "11th day after",
    measure: "An administrative fine under Cabinet Resolution No. 21 of 2020, and the company is moved to the Third Category.",
    appliesTo: "Non-compliant establishments with a repeated violation within six months",
  },
  {
    when: "16th day after",
    measure: "A labour dispute is registered automatically for the affected workers, and work permits are suspended.",
    appliesTo: "Establishments with 25 or more workers and, in some sectors, groups under one owner with 25 or more unpaid workers",
  },
  {
    when: "21st day after",
    measure:
      "An order to pay (fewer than 50 workers) or collective dispute proceedings (50 or more), precautionary attachment, and a travel ban on the person in charge. Repeated violations by larger companies are referred to the Public Prosecution.",
    appliesTo: "Depends on the number of workers and on whether the violation is repeated",
  },
];
