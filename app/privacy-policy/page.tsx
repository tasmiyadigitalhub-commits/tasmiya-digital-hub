import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { ConsultationBanner } from "@/components/sections/ConsultationBanner";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Tasmiya Digital Hub collects, uses, and protects the information you share when you enquire about our SEO, social media, Pinterest, and website services.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Tasmiya Digital Hub",
    description:
      "How Tasmiya Digital Hub collects, uses, and protects the information you share when you enquire about our services.",
    url: "/privacy-policy",
  },
  twitter: {
    title: "Privacy Policy | Tasmiya Digital Hub",
    description:
      "How Tasmiya Digital Hub collects, uses, and protects the information you share when you enquire about our services.",
  },
};

const sections = [
  {
    heading: "Information We Collect",
    paragraphs: [
      "We only collect information you choose to share with us: your name, email address, WhatsApp number, business name, website address, and details about the services you are interested in. You share this information when you contact us by email, WhatsApp, or through the enquiry form on this website.",
      "This website does not process online payments and does not ask for bank details, card numbers, or passwords.",
    ],
  },
  {
    heading: "How We Use Your Information",
    paragraphs: [
      "We use the information you share only to respond to your enquiry, prepare your free audit, send a quote, and deliver the services you hire us for. We reply to enquiries within 24 hours.",
      "We never sell, rent, or trade your personal information to third parties.",
    ],
  },
  {
    heading: "Cookies & Analytics",
    paragraphs: [
      "This website may use basic, privacy-respecting analytics to understand which pages visitors find useful (for example, page views and traffic sources). This data is aggregated and is not used to identify you personally.",
    ],
  },
  {
    heading: "Third-Party Services",
    paragraphs: [
      "When you contact us through WhatsApp or email, those platforms process your message under their own privacy policies. Links on this website to external services (such as Pinterest) open those services under their own terms and privacy policies.",
    ],
  },
  {
    heading: "Data Retention & Your Rights",
    paragraphs: [
      "We keep enquiry information only as long as needed to respond and, if you become a client, to manage our working relationship. You may ask us at any time to show, correct, or delete the personal information we hold about you — just email us and we will act on your request.",
    ],
  },
  {
    heading: "Contact Us About Privacy",
    paragraphs: [
      `If you have any question about this Privacy Policy or your information, contact us at ${siteConfig.contact.email} or on WhatsApp at ${siteConfig.contact.whatsappNumberDisplay}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-base leading-relaxed text-[#D9CEF7] sm:text-lg">
              Plain-language promise: we only use the information you share to reply
              to you and do the work you hire us for. We never sell your data.
            </p>
            <p className="text-xs text-[#B9AADF]">Last updated: 30 November 2026</p>
          </div>
        </div>
      </section>

      {/* Policy Body */}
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
        title="Questions About Your Data? Just Ask."
        description="Email us or message on WhatsApp — a real person replies within 24 hours."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
