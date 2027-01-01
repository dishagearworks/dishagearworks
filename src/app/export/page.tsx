import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { QuoteButton } from "@/components/QuoteButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/FadeIn";
import { CheckIcon } from "@/components/icons";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Combine Harvester Spare Parts, Exported from India",
  description:
    "DISHA GEARWORKS exports combine harvester spare parts from India — sprockets, pulleys, shafts, bearing housings and gearbox assemblies for importers, dealers and machine manufacturers worldwide. ISO 9001:2015 certified, FOB Mundra, made to sample or drawing.",
  alternates: { canonical: "/export" },
  openGraph: {
    title: "Combine Harvester Spare Parts, Exported from India | DISHA GEARWORKS",
    description:
      "Agricultural machinery components manufactured in Nabha, Punjab, India and exported worldwide — sprockets, pulleys, shafts, bearing housings and gearbox assemblies for importers, dealers and machine manufacturers.",
    url: `${siteConfig.url}/export`,
    type: "website",
    images: [siteConfig.ogImage],
  },
};

const exportMessage =
  "Hello DISHA GEARWORKS, I am an export buyer interested in combine harvester spare parts. I can send a drawing, sample or photo with quantity and country. Please share a quotation and lead time.";

// Export terms — confirmed with the business. No invented countries or claims;
// CIF offered on request (road delivery to Nepal is not listed as it is not offered).
const terms: { title: string; text: string }[] = [
  {
    title: "Minimum order",
    text: "1,000 pieces per part. Gearbox assemblies and first trial orders are quoted separately.",
  },
  {
    title: "Lead time",
    text: "About 30 days from advance payment and drawing approval, depending on the part. Confirmed in your quotation.",
  },
  {
    title: "Payment",
    text: "60% advance by bank transfer (T/T), and the remaining 40% before dispatch.",
  },
  {
    title: "Shipping",
    text: "FOB Mundra Port, Gujarat. CIF available on request.",
  },
  {
    title: "Packing",
    text: "Export packing suited to the part and destination.",
  },
  {
    title: "Documents",
    text: "Commercial invoice, packing list, transport document and certificate of origin.",
  },
  {
    title: "Registration",
    text: "Registered Indian exporter (IEC holder).",
  },
  {
    title: "Inspection",
    text: "Dimensional inspection report available on request.",
  },
];

const process = [
  {
    step: "01",
    title: "Send your requirement",
    text: "Send a drawing, sample or photo with quantity and country.",
  },
  {
    step: "02",
    title: "Receive a quotation",
    text: "Receive a quotation with price and lead time.",
  },
  {
    step: "03",
    title: "Approve & pay advance",
    text: "Approve the drawing or sample and pay the 60% advance.",
  },
  {
    step: "04",
    title: "Manufacture & dispatch",
    text: "We manufacture and inspect your order, and share photos. After the 40% balance is paid, we pack and dispatch.",
  },
];

export default function ExportPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/export#webpage`,
        url: `${siteConfig.url}/export`,
        name: "Combine Harvester Spare Parts, Exported from India | DISHA GEARWORKS",
        description:
          "Combine harvester spare parts manufactured in Punjab, India and exported worldwide — export enquiries welcome.",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#organization` },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        breadcrumb: { "@id": `${siteConfig.url}/export#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/export#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Export", item: `${siteConfig.url}/export` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageBanner
        title="Export & International Buyers"
        subtitle="Precision agricultural machinery components manufactured in Nabha, Punjab, India — exported to importers and dealers worldwide."
        crumbs={[{ label: "Export" }]}
      />

      {/* Intro */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <FadeIn direction="right">
            <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
              <span className="h-px w-6 bg-orange" /> International Buyers
            </span>
            <h2 className="font-heading text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Combine Harvester Spare Parts, Exported from India
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Manufacturing in Nabha, Punjab since{" "}
                <strong className="text-navy">1976</strong>. ISO 9001:2015
                certified. We supply sprockets, pulleys, shafts, bearing
                housings and gearbox assemblies to importers, dealers and
                machine manufacturers.
              </p>
              <p>
                Every component can be manufactured as per sample, technical
                drawing or custom requirement. To quote accurately, send a
                sample, technical drawing, CAD file or clear photo along with
                the material, quantity, key dimensions and the application, and
                we will respond with a quotation, suitable materials and a lead
                time.
              </p>
              <p>
                Read more about our work as a{" "}
                <Link
                  href="/combine-harvester-spare-parts-manufacturer"
                  className="font-medium text-orange-600 transition-colors hover:text-orange-700"
                >
                  combine harvester spare parts manufacturer
                </Link>{" "}
                and our{" "}
                <Link
                  href="/oem-contract-manufacturing"
                  className="font-medium text-orange-600 transition-colors hover:text-orange-700"
                >
                  OEM &amp; contract manufacturing
                </Link>{" "}
                support.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <QuoteButton href="/contact" size="lg">
                Request an Export Quote
              </QuoteButton>
              <WhatsAppButton size="lg" message={exportMessage}>
                Send Drawing on WhatsApp
              </WhatsAppButton>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <ul className="grid gap-3 rounded-2xl border border-navy/10 bg-steel-light/50 p-6 sm:p-8">
              {[
                "Manufacturer since 1976, 400+ repeat customers",
                "ISO 9001:2015 certified quality management system",
                "Sample, drawing and custom-size manufacturing",
                "Reverse engineering of old / discontinued parts",
                "In-house machining, MIG/ARC welding, assembly and casting",
                "Inspected before dispatch",
                "Export enquiries welcome — importers and dealers worldwide",
              ].map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-navy">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                  {h}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* Export terms */}
      <section className="bg-steel-light py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Export Terms"
            title="Clear terms for international orders"
            subtitle="Confirmed for each order in your quotation."
          />
          <StaggerContainer className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {terms.map((t) => (
              <StaggerItem key={t.title}>
                <div className="h-full rounded-2xl border border-navy/10 bg-white p-6 shadow-card">
                  <h3 className="flex items-start gap-2.5 font-heading text-base font-semibold text-navy">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                    {t.title}
                  </h3>
                  <p className="mt-2 pl-[26px] text-sm leading-relaxed text-slate-600">
                    {t.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* How to order */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="How to Order"
            title="From first enquiry to dispatch"
            subtitle="A clear, confirmed process for every export order."
          />
          <ol className="reveal-stagger mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step}>
                <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-card">
                  <span aria-hidden data-step={p.step} className="step-watermark font-heading text-4xl font-bold text-orange/20" />
                  <h3 className="mt-2 font-heading text-lg font-semibold text-navy">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {p.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        title="Sourcing from overseas?"
        titleHighlight="Let's talk export."
        subtitle="Send your sample, drawing or product photo and our team will respond with a quotation and lead time for your market."
      />
    </>
  );
}
