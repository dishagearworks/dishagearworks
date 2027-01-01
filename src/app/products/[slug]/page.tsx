import type { Metadata } from "next";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { SmartImage } from "@/components/PlaceholderImage";
import { ProductGallery } from "@/components/ProductGallery";
import { QuoteButton } from "@/components/QuoteButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SampleDrawingCTA } from "@/components/SampleDrawingCTA";
import { JsonLd } from "@/components/JsonLd";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/FadeIn";
import { CheckIcon } from "@/components/icons";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
} from "@/config/products";
import { siteConfig } from "@/config/site";
import { productWhatsappMessage } from "@/lib/whatsapp";

// Statically prerender one page per product at build time.
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Params = { params: { slug: string } };

export function generateMetadata({ params }: Params): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return { title: "Product not found" };
  }
  const canonical = `/products/${product.slug}`;
  const image = product.image || siteConfig.ogImage;
  return {
    // metaTitle already includes the brand — mark absolute so the layout
    // template doesn't append "| DISHA GEARWORKS" a second time.
    title: { absolute: product.metaTitle },
    description: product.metaDescription,
    keywords: [...product.keywords],
    alternates: { canonical },
    openGraph: {
      title: product.metaTitle,
      description: product.metaDescription,
      url: `${siteConfig.url}${canonical}`,
      type: "website",
      images: [{ url: image, alt: product.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.metaTitle,
      description: product.metaDescription,
      images: [image],
    },
  };
}

const sectionHeadingClass =
  "font-heading text-2xl font-bold leading-tight text-navy sm:text-3xl";
const eyebrowClass =
  "mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-600";

/** Responsive spec table (shared by the main and any secondary spec block). */
function SpecTable({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.label} className={i % 2 ? "bg-steel-light/40" : "bg-white"}>
              <th
                scope="row"
                className="w-2/5 px-5 py-3.5 align-top font-heading font-semibold text-navy"
              >
                {row.label}
              </th>
              <td className="px-5 py-3.5 align-top text-slate-600">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProductDetailPage({ params }: Params) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product.slug);
  const canonical = `${siteConfig.url}/products/${product.slug}`;
  const imageUrl = `${siteConfig.url}${product.image || siteConfig.ogImage}`;
  const waNumber = siteConfig.whatsapp.productNumber;
  const waMessage = productWhatsappMessage(product.title);
  const quoteHref = `/contact?product=${encodeURIComponent(product.title)}`;

  // "Up" link to the relevant category/landing hub for internal linking.
  const gearboxSlugs = [
    "4-speed-gdr-gearbox-assembly",
    "5-speed-gdr-gearbox-assembly",
    "reduction-body-assembly",
  ];
  const categoryHub = gearboxSlugs.includes(product.slug)
    ? {
        href: "/combine-harvester-gearbox-assembly-manufacturer",
        label: "combine harvester gearbox assembly manufacturer",
      }
    : product.slug === "custom-cnc-components"
      ? { href: "/oem-contract-manufacturing", label: "OEM & contract manufacturing" }
      : {
          href: "/combine-harvester-spare-parts-manufacturer",
          label: "combine harvester spare parts manufacturer",
        };

  // Structured data for product pages. We intentionally do NOT use Product
  // schema: this is a B2B page with no fixed price, reviews or ratings, so a
  // Product node would always trigger Google's "offers/review/aggregateRating"
  // warning. WebPage + BreadcrumbList + FAQPage are valid without that data,
  // and the global Organization (#organization) is emitted in the root layout.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: product.metaTitle,
        description: product.metaDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#organization` },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        primaryImageOfPage: imageUrl,
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Products", item: `${siteConfig.url}/products` },
          { "@type": "ListItem", position: 3, name: product.title, item: canonical },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: product.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageBanner
        title={product.heading}
        subtitle={product.description}
        crumbs={[
          { label: "Products", href: "/products" },
          { label: product.title },
        ]}
      />

      {/* ── Overview: image + description + CTAs ───────────────────────── */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="overview-heading">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <div className="lg:sticky lg:top-28">
            {product.images && product.images.length > 0 ? (
              <ProductGallery
                title={product.title}
                contain={product.imageContain}
                views={[
                  { src: product.image, alt: product.imageAlt },
                  ...product.images,
                ]}
              />
            ) : (
              <div className="overflow-hidden rounded-3xl border border-navy/10 shadow-card">
                <SmartImage
                  src={product.image}
                  alt={product.imageAlt}
                  label={product.title}
                  ratio="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  contain={product.imageContain}
                />
              </div>
            )}
            {product.imageNote && (
              <p className="mt-3 text-xs text-slate-500">{product.imageNote}</p>
            )}
          </div>

          <div>
            <span className={eyebrowClass}>
              <span className="h-px w-6 bg-orange" /> Overview
            </span>
            <h2 id="overview-heading" className={sectionHeadingClass}>
              {product.title}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {product.fullDescription.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-4">
              <QuoteButton href={quoteHref} size="lg">
                Request a Quote
              </QuoteButton>
              <WhatsAppButton size="lg" message={waMessage} number={waNumber}>
                Send on WhatsApp
              </WhatsAppButton>
            </div>

            {/* Trust signals — reassure dealers, OEMs and importers at the CTA */}
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {[
                `Manufacturer since ${siteConfig.since}`,
                `${siteConfig.repeatClients} repeat clients`,
                "Inspected before dispatch",
                "Made as per sample or drawing",
              ].map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-navy"
                >
                  <CheckIcon className="h-3.5 w-3.5 shrink-0 text-orange" />
                  {t}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm text-slate-500">
              Need this part to a custom drawing or sample?{" "}
              <Link
                href="/capabilities"
                className="font-medium text-orange-600 transition-colors hover:text-orange-700"
              >
                See our manufacturing capabilities
              </Link>
              .
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Explore our{" "}
              <Link
                href={categoryHub.href}
                className="font-medium text-orange-600 transition-colors hover:text-orange-700"
              >
                {categoryHub.label}
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>

      {/* ── Technical Specifications (responsive table) ────────────────── */}
      <section className="bg-steel-light py-16 sm:py-20" aria-labelledby="specs-heading">
        <div className="container-x">
          <span className={eyebrowClass}>
            <span className="h-px w-6 bg-orange" /> Technical Specifications
          </span>
          <h2 id="specs-heading" className={sectionHeadingClass}>
            Specifications
          </h2>
          {product.specsHeading && (
            <h3 className="mt-8 font-heading text-lg font-semibold text-navy">
              {product.specsHeading}
            </h3>
          )}
          <FadeIn
            className={`${
              product.specsHeading ? "mt-4" : "mt-8"
            } overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card`}
          >
            <SpecTable rows={product.specs} />
          </FadeIn>

          {product.secondarySpecs?.map((block) => (
            <Fragment key={block.heading}>
              <h3 className="mt-10 font-heading text-lg font-semibold text-navy">
                {block.heading}
              </h3>
              {block.intro && (
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                  {block.intro}
                </p>
              )}
              <FadeIn className="mt-4 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card">
                <SpecTable rows={block.specs} />
              </FadeIn>
            </Fragment>
          ))}
        </div>
      </section>

      {/* ── References (e.g. bearing numbers a housing is designed for) ─── */}
      {product.references && (
        <section className="bg-white py-16 sm:py-20" aria-labelledby="references-heading">
          <div className="container-x">
            <span className={eyebrowClass}>
              <span className="h-px w-6 bg-orange" />{" "}
              {product.references.eyebrow ?? "References"}
            </span>
            <h2 id="references-heading" className={sectionHeadingClass}>
              {product.references.heading}
            </h2>
            {product.references.intro && (
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
                {product.references.intro}
              </p>
            )}
            {product.references.items && product.references.items.length > 0 && (
              <FadeIn className="mt-8 rounded-2xl border border-navy/10 bg-steel-light/40 p-5 sm:p-7">
                <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                  {product.references.items.map((n) => (
                    <li
                      key={n}
                      className="rounded-md bg-white px-2 py-2 text-center font-mono text-sm text-navy shadow-card"
                    >
                      {n}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            )}

            {(product.references.sendItems || product.references.note) && (
              <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
                <div>
                  {product.references.sendItems && (
                    <>
                      <h3 className="font-heading text-lg font-semibold text-navy">
                        When you enquire, please send
                      </h3>
                      <ul className="mt-4 grid gap-3">
                        {product.references.sendItems.map((s) => (
                          <li key={s} className="flex items-start gap-2.5 text-sm text-navy">
                            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {product.references.note && (
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {product.references.note}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-4 lg:justify-end">
                  <QuoteButton href={quoteHref} size="lg">
                    Request a Quote
                  </QuoteButton>
                  <WhatsAppButton size="lg" message={waMessage} number={waNumber}>
                    Send on WhatsApp
                  </WhatsAppButton>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Key Features + Applications ────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div aria-labelledby="features-heading">
            <span className={eyebrowClass}>
              <span className="h-px w-6 bg-orange" /> Key Features
            </span>
            <h2 id="features-heading" className={sectionHeadingClass}>
              Built for the field
            </h2>
            <ul className="mt-6 grid gap-3">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-navy">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div aria-labelledby="applications-heading">
            <span className={eyebrowClass}>
              <span className="h-px w-6 bg-orange" /> Applications
            </span>
            <h2 id="applications-heading" className={sectionHeadingClass}>
              Where it is used
            </h2>
            <ul className="mt-6 grid gap-3">
              {product.applications.map((a) => (
                <li key={a} className="flex items-start gap-2.5 text-sm text-navy">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Materials & Manufacturing + Custom Manufacturing ───────────── */}
      <section className="bg-steel-light py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div aria-labelledby="materials-heading">
            <span className={eyebrowClass}>
              <span className="h-px w-6 bg-orange" /> Materials &amp; Manufacturing
            </span>
            <h2 id="materials-heading" className={sectionHeadingClass}>
              Materials &amp; quality
            </h2>
            <ul className="mt-6 grid gap-3">
              {product.materials.map((m) => (
                <li key={m} className="flex items-start gap-2.5 text-sm text-navy">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <div aria-labelledby="custom-heading">
            <span className={eyebrowClass}>
              <span className="h-px w-6 bg-orange" /> Custom Manufacturing
            </span>
            <h2 id="custom-heading" className={sectionHeadingClass}>
              Made as per your requirement
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              {product.customManufacturing}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <WhatsAppButton size="md" message={waMessage} number={waNumber}>
                Send on WhatsApp
              </WhatsAppButton>
              <QuoteButton href={quoteHref} size="md" variant="outlineDark">
                Request a Quote
              </QuoteButton>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quality Checks (optional) ──────────────────────────────────── */}
      {product.qualityChecks && product.qualityChecks.length > 0 && (
        <section className="bg-white py-16 sm:py-20" aria-labelledby="quality-heading">
          <div className="container-x">
            <span className={eyebrowClass}>
              <span className="h-px w-6 bg-orange" /> Quality Checks
            </span>
            <h2 id="quality-heading" className={sectionHeadingClass}>
              Quality checks
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:gap-6">
              {product.qualityChecks.map((c) => (
                <div
                  key={c.label}
                  className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-steel-light/40 p-5 sm:p-6"
                >
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
                  <div>
                    <h3 className="font-heading text-base font-semibold text-navy">
                      {c.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {c.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQs ───────────────────────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="faq-heading">
        <div className="container-x">
          <span className={eyebrowClass}>
            <span className="h-px w-6 bg-orange" /> FAQs
          </span>
          <h2 id="faq-heading" className={sectionHeadingClass}>
            Frequently asked questions
          </h2>
          <StaggerContainer className="mt-8 grid gap-4 lg:max-w-4xl">
            {product.faqs.map((f) => (
              <StaggerItem key={f.q}>
                <div className="rounded-xl border border-navy/10 bg-steel-light/40 p-5 sm:p-6">
                  <h3 className="font-heading text-base font-semibold text-navy">
                    {f.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {f.a}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Sample / Drawing conversion section (product number) ────────── */}
      <SampleDrawingCTA productName={product.title} whatsappNumber={waNumber} />

      {/* ── Related products — internal linking ────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Related Products"
            title="Explore more components"
            subtitle="Precision spare parts and assemblies engineered for combine harvesters and agricultural machinery."
          />
          <StaggerContainer className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <StaggerItem key={p.slug} className="h-full">
                <ProductCard product={p} index={i} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection
        title="Need a custom component?"
        titleHighlight=""
        subtitle="Send us your drawings, samples or specifications and we'll manufacture to your exact requirements."
      />
    </>
  );
}
