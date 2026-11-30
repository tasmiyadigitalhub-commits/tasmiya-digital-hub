/**
 * Central Business Configuration for TASMIYA DIGITAL HUB.
 *
 * Edit the values below to update brand details, official WhatsApp contact,
 * and site navigation across the entire website.
 */

export const siteConfig = {
  brandName: "TASMIYA DIGITAL HUB",
  shortName: "Tasmiya Digital Hub",
  tagline: "Your Business Deserves a Better Digital Presence.",
  siteUrl: "https://tasmiya-digital-hub.vercel.app",
  defaultTitle:
    "Digital Marketing Agency in Pakistan | Tasmiya Digital Hub",
  defaultDescription:
    "Affordable SEO, social media & Pinterest marketing for small businesses worldwide — from Pakistan. Transparent starting prices, honest timelines, and monthly reports you can actually understand. Start with a free audit.",
  regionsServed: "Pakistan & International",
  audienceSummary:
    "Small businesses, startups, entrepreneurs, local businesses, academies, and international business owners.",

  contact: {
    email: "tasmiyadigitalhub@gmail.com",
    whatsappNumberDisplay: "+92 306 5469314",
    whatsappNumberRaw: "923065469314",
    whatsappDefaultMessage:
      "Hello Tasmiya Digital Hub, I am interested in your services.",
    locationDisplay: "Serving Clients in Pakistan & Worldwide (Remote Agency)",
    workingHours: "Remote Consultations by Appointment (Pakistan & Global Time Zones)",
    formBackendNotice:
      "Frontend Validation Only: This enquiry form validates your inputs in the browser, but submissions are not sent or delivered until a working backend email or database service is connected. Please use the WhatsApp button for immediate contact.",
  },

  /**
   * Primary Top-Bar Navigation (visible Home link + 5 core sections)
   */
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
  ],

  allPages: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;

export function getWhatsAppHref(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumberRaw.replace(/\D/g, "");
  const message = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${digits}?text=${message}`;
}
