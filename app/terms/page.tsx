import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { ConsultationBanner } from "@/components/sections/ConsultationBanner";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms for working with Tasmiya Digital Hub: transparent starting prices, written quotes after a free audit, honest timelines, and no ranking guarantees.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service | Tasmiya Digital Hub",
    description:
      "Terms for working with Tasmiya Digital Hub: transparent starting prices, written quotes after a free audit, honest timelines, and no ranking guarantees.",
    url: "/terms",
  },
  twitter: {
    title: "Terms of Service | Tasmiya Digital Hub",
    description:
      "Terms for working with Tasmiya Digital Hub: transparent starting prices, written quotes after a free audit, honest timelines, and no ranking guarantees.",
  },
};

const sections = [
  {
    heading: "Our Services",
    paragraphs: [
      "Tasmiya Digital Hub provides website design, SEO setup and ongoing SEO support, social media marketing, Pinterest marketing, and content creation for small businesses, startups, academies, and entrepreneurs in Pakistan and internationally. The exact deliverables for your project are listed in your written quote.",
    ],
  },
  {
    heading: "Pricing & Quotes",
    paragraphs: [
      "Starting prices published on this website (website packages from PKR 30,000; monthly marketing plans PKR 30,000–80,000) are transparent starting points, not final fixed prices for every project. Your exact final price is confirmed in writing after a free audit — before any work begins. There are no hidden costs: anything not included in your quote is listed as an exclusion.",
      "Overseas clients may be quoted in USD. This website does not process online payments or automated checkout; payment arrangements are agreed directly with you in writing.",
    ],
  },
  {
    heading: "Timelines & Delivery",
    paragraphs: [
      "Delivery estimates on this website (for example, 7–12 business days for a starter website) begin after we receive your content and approvals. We give honest timelines in your quote and update you if anything changes. SEO and Pinterest results build gradually over months — we will always tell you realistic expectations.",
    ],
  },
  {
    heading: "No Ranking or Sales Guarantees",
    paragraphs: [
      "We never guarantee a #1 Google ranking, specific traffic numbers, or specific sales, and we do not use manipulative link schemes or fake reviews. We guarantee the work listed in your quote: clean structure, honest reporting, and the agreed deliverables, delivered on the agreed timeline.",
    ],
  },
  {
    heading: "Client Responsibilities",
    paragraphs: [
      "You are responsible for providing accurate business information, content, and approvals on time, and for confirming you have the right to use any text, images, or logos you supply. Delays in content or approvals may move delivery dates.",
    ],
  },
  {
    heading: "Revisions & Changes",
    paragraphs: [
      "Each package includes a set number of structured revision rounds, listed on the pricing page and in your quote. Work beyond the agreed scope is quoted separately before it begins — never billed as a surprise.",
    ],
  },
  {
    heading: "Ownership",
    paragraphs: [
      "Once your project is paid in full, the website content and design created for your business belong to you. We may show completed work in our portfolio only with your permission, using real numbers only.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      `Questions about these Terms? Contact us at ${siteConfig.contact.email} or on WhatsApp at ${siteConfig.contact.whatsappNumberDisplay}. We reply within 24 hours.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      {/* Header Band */}
      <section className="bg-[#24143D] py-16 text-[#F8F7FC] sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-medium text-[#C6B1F5]">
              {siteConfig.shortName}
            </p>
            <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-white">
              Terms of Service
            </h1>
            <p className="text-base leading-relaxed text-[#D9CEF7] sm:text-lg">
              Clear scope, transparent starting prices, honest timelines — in writing,
              before any work begins.
            </p>
            <p className="text-xs text-[#B9AADF]">Last updated: 30 November 2026</p>
          </div>
        </div>
      </section>

      {/* Terms Body */}
      <section className="bg-[#F8F7FC] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-10 px-5 sm:px-8">
          {sections.map((section) => (
            <div key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-bold tracking-tight text-[#24143D]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="text-base leading-relaxed text-[#4A3F61]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <ConsultationBanner
        title="Ready to Start? Your Free Audit Comes First."
        description="No payment, no pressure — we review your website and channels, then confirm your exact price in writing."
        primaryLabel="Request a Free Audit"
        primaryHref="/contact"
        secondaryLabel="See Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
