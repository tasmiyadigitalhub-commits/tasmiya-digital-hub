import { siteImages } from "./images";
import type { StaticImageData } from "next/image";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  idealFor: string;
  deliverables: string[];
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: "Concept Demo" | "Client Work";
  isDemo: boolean;
  sector: string;
  summary: string;
  image: StaticImageData;
  imageAlt: string;
  deliverables: string[];
  demoUrl: string;
  overview: string;
  goals: string[];
  solutionHighlights: string[];
}

export interface PricingPackage {
  id: string;
  name: string;
  priceLabel: string;
  subtitle: string;
  idealFor: string;
  pageLimit: string;
  revisions: string;
  deliveryEstimate: string;
  highlighted?: boolean;
  included: string[];
  exclusions: string[];
  note: string;
}

export interface TestimonialPlaceholder {
  id: string;
  placeholderLabel: string;
  sectorLabel: string;
  quote: string;
  projectType: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogInternalLink {
  label: string;
  href: string;
  context: string;
}

export interface BlogArticle {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  title: string;
  excerpt: string;
  category: string;
  publishedLabel: string;
  readTime: string;
  image: StaticImageData;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  internalLinks: BlogInternalLink[];
  takeaway: string;
}

export const servicesList: ServiceItem[] = [
  {
    id: "business-website-design",
    number: "01",
    title: "Professional Business Website Design",
    shortTitle: "Business Website Design",
    summary:
      "Custom, structured multi-page websites built to present your business clearly and convert visitors into genuine enquiries.",
    description:
      "We design and build clean, trustworthy websites tailored to small businesses, service providers, and growing companies. Every page is structured around clear navigation, readable typography, and direct enquiry paths.",
    idealFor: "Small businesses, local companies, consultancies, and international service brands",
    deliverables: [
      "Custom responsive layout tailored to your brand identity",
      "Core pages including Home, About, Services, and Contact",
      "Accessible forms, clear call-to-action flows, and mobile navigation",
      "Clean semantic HTML structure ready for search indexing",
    ],
    featured: true,
  },
  {
    id: "landing-page-design",
    number: "02",
    title: "Landing Page Design",
    shortTitle: "Landing Page Design",
    summary:
      "Focused single-offer pages engineered for ad campaigns, service launches, and academy admissions.",
    description:
      "When you are running social ads or promoting a specific service, sending traffic to a cluttered homepage wastes budget. We design dedicated landing pages with one clear message, structured proof sections, and friction-free enquiry forms.",
    idealFor: "Ad campaigns, new product or cohort launches, and lead generation offers",
    deliverables: [
      "Conversion-focused section hierarchy and clear headline messaging",
      "Mobile-first responsive layout optimized for social ad traffic",
      "WhatsApp and enquiry form integration points",
      "Fast-loading media and lightweight asset setup",
    ],
  },
  {
    id: "on-page-seo-setup",
    number: "03",
    title: "On-page SEO Setup",
    shortTitle: "On-page SEO Setup",
    summary:
      "Clean page titles, meta descriptions, heading structures, and internal links so search engines understand what you offer.",
    description:
      "Good search visibility starts with clear structure on every page. We configure unique titles, search-friendly descriptions, logical H1–H3 heading hierarchies, descriptive image alt text, and internal link pathways.",
    idealFor: "New business websites and existing sites with low search clarity",
    deliverables: [
      "Unique title tags and meta descriptions per page",
      "Clean H1–H3 semantic heading structure and keyword alignment",
      "Image alt text review and SEO-friendly URL slugs",
      "Internal linking blueprint across service and content pages",
    ],
  },
  {
    id: "technical-seo-foundations",
    number: "04",
    title: "Technical SEO Foundations",
    shortTitle: "Technical SEO Foundations",
    summary:
      "Crawlable architecture, XML sitemaps, structured data, and canonical hygiene built directly into your codebase.",
    description:
      "We make sure search engines can crawl, index, and interpret your website without technical roadblocks. From XML sitemaps and robots configuration to clean canonical URLs and Schema.org structured data, the foundation is set right from launch.",
    idealFor: "Startups, academies, and growing businesses preparing for long-term organic search",
    deliverables: [
      "XML sitemap and robots.txt configuration",
      "Canonical tags and OpenGraph / social sharing metadata",
      "Schema.org JSON-LD structured data for organization and key pages",
      "404 error handling and clean redirect planning",
    ],
  },
  {
    id: "speed-mobile-optimization",
    number: "05",
    title: "Website Speed and Mobile Optimization",
    shortTitle: "Speed & Mobile Optimization",
    summary:
      "Responsive layouts and lightweight assets tuned for real mobile connections across Pakistan and global markets.",
    description:
      "Most first-time visitors open business websites on mobile phones over varying network speeds. We optimize image sizing, eliminate layout shift, refine touch target sizing, and keep interface code lean so pages load smoothly.",
    idealFor: "Existing slow websites and mobile-heavy consumer or education audiences",
    deliverables: [
      "Responsive verification across mobile, tablet, and desktop breakpoints",
      "Next-gen image compression and responsive sizing setup",
      "Touch-friendly buttons, spacing, and readable mobile typography",
      "Elimination of heavy blocking scripts and visual layout shifts",
    ],
  },
  {
    id: "social-media-digital-marketing",
    number: "06",
    title: "Social Media Content and Digital Marketing Support",
    shortTitle: "Social & Digital Marketing",
    summary:
      "Consistent visual direction, campaign landing alignment, and practical content calendars that support business growth.",
    description:
      "Your website and social channels should speak the same language. We help businesses plan cohesive social content structures, campaign messaging, and digital touchpoints that guide interested audiences back to a reliable website.",
    idealFor: "Entrepreneurs, local brands, and academies building consistent online visibility",
    deliverables: [
      "Content pillar planning aligned with core business services",
      "Campaign copy and landing page message consistency",
      "Consistent visual brand direction across web and social posts",
      "Practical monthly publishing workflow recommendations",
    ],
  },
  {
    id: "pinterest-marketing",
    number: "07",
    title: "Pinterest Marketing — Our Specialty",
    shortTitle: "Pinterest Marketing",
    summary:
      "Turn pins into website traffic and sales. Our founder grew her own Pinterest account, Fresh Delicious (@freshanddelicious), to 1.2M+ monthly views using the same Pinterest SEO we now offer as a service.",
    description:
      "Pinterest is a visual search engine, not just another social app. We set up keyword-rich boards, design fresh vertical pins (1000×1500), and use Pinterest SEO so your content keeps bringing traffic for months. Every pin links back to your website or product, with analytics reviewed monthly.",
    idealFor: "Ecommerce stores, bloggers, food & lifestyle brands, and small businesses",
    deliverables: [
      "Pinterest Business account setup & website claim",
      "Keyword research for boards, pins, and profile",
      "Fresh pin design (vertical 2:3, 1000×1500) with benefit text",
      "3–5 pin designs per blog post or product",
      "Monthly analytics: impressions, saves & outbound clicks",
    ],
    featured: true,
  },
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    number: "01",
    title: "Clear Structure Over Clutter",
    description:
      "We avoid bloated templates and confusing layouts. Every section earns its place by helping your visitor understand what you do and how to reach you.",
  },
  {
    number: "02",
    title: "Search & Mobile Ready From Day One",
    description:
      "Semantic HTML, unique metadata, fast image delivery, and clean mobile navigation are built into the core website rather than treated as costly extras.",
  },
  {
    number: "03",
    title: "Honest Scope & Direct Communication",
    description:
      "As a growing agency, we work closely with business owners without layers of account managers, giving you transparent timelines and clear deliverables.",
  },
  {
    number: "04",
    title: "Built for Local & International Reach",
    description:
      "Whether your customers are in Lahore, Karachi, Islamabad, or overseas in the UK, UAE, or North America, your site communicates with clarity and professionalism.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Business Goals",
    description:
      "We start with a focused conversation about your business, audience, services, and what a successful enquiry looks like for you.",
  },
  {
    number: "02",
    title: "Site Map & Content Structure",
    description:
      "We organize pages, headings, and user journeys so both human visitors and search engines can navigate your site effortlessly.",
  },
  {
    number: "03",
    title: "Design, Build & SEO Setup",
    description:
      "We craft the visual interface, develop clean responsive components, and configure on-page and technical SEO essentials.",
  },
  {
    number: "04",
    title: "Review, Launch & Handover",
    description:
      "We test across screen sizes, refine details based on your feedback, and hand over a maintainable website ready for real enquiries.",
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "edupilot",
    title: "EduPilot",
    category: "Concept Demo",
    isDemo: true,
    sector: "Education & Training Academy",
    summary:
      "A clearly labelled Concept Demo academy website built to show how modern training institutes can organize courses, admissions info, and mobile student enquiries.",
    image: siteImages.edupilotShowcase.src,
    imageAlt: siteImages.edupilotShowcase.alt,
    deliverables: [
      "Interactive Concept Demo Course Directory",
      "Syllabus & Cohort Format Architecture",
      "Mobile-First Student Enquiry Flow",
      "Education-Focused On-Page SEO Structure",
    ],
    demoUrl: "/portfolio/edupilot",
    overview:
      "EduPilot is an internal Concept Demo created by Tasmiya Digital Hub. It illustrates how coaching centers, online academies, and vocational institutes in Pakistan and abroad can present programs clearly without overwhelming prospective students.",
    goals: [
      "Replace cluttered brochure PDFs with a structured, filterable course layout.",
      "Make fee enquiry and admission questions accessible on mobile phones.",
      "Establish a clean heading and URL structure for individual course pages.",
    ],
    solutionHighlights: [
      "Modular course overview cards showing duration, format, and curriculum tracks.",
      "Dedicated admissions and FAQ flow to reduce repetitive WhatsApp support questions.",
      "High-contrast typography and calm purple/soft-white visual balance for long reading comfort.",
    ],
  },
  {
    slug: "local-service-architecture-concept",
    title: "Service Business Web Blueprint",
    category: "Concept Demo",
    isDemo: true,
    sector: "Local & B2B Services",
    summary:
      "A Concept Demo multi-page service architecture showing how clinics, consultants, or home-service providers can pair technical SEO with direct WhatsApp consultation requests.",
    image: siteImages.mobileOptimization.src,
    imageAlt: siteImages.mobileOptimization.alt,
    deliverables: [
      "Responsive Multi-Breakpoint Layout Demo",
      "Local Search Service Page Structure",
      "Direct Enquiry & WhatsApp Routing",
    ],
    demoUrl: "/portfolio/local-service-architecture-concept",
    overview:
      "This Concept Demo demonstrates our repeatable blueprint for service-oriented businesses that rely on phone calls, WhatsApp enquiries, and local search trust.",
    goals: [
      "Present service areas and scopes clearly in the first screen.",
      "Eliminate slow carousels in favor of scannable service scopes.",
    ],
    solutionHighlights: [
      "Clean above-the-fold positioning statement paired with direct action paths.",
      "Structured service breakdown designed for both desktop and budget Android devices.",
    ],
  },
  {
    slug: "search-content-hub-concept",
    title: "Editorial Search Hub Concept",
    category: "Concept Demo",
    isDemo: true,
    sector: "Startups & Knowledge Brands",
    summary:
      "A Concept Demo content and landing architecture demonstrating clean blog hierarchy, internal linking, and lead-capture integration.",
    image: siteImages.seoWorkspace.src,
    imageAlt: siteImages.seoWorkspace.alt,
    deliverables: [
      "On-Page SEO Heading Blueprint",
      "Article & Topic Cluster Templates",
      "Technical Metadata & Schema Setup",
    ],
    demoUrl: "/portfolio/search-content-hub-concept",
    overview:
      "Built as a Concept Demo for startups and B2B founders aiming to educate buyers through structured articles while keeping consultation paths visible.",
    goals: [
      "Keep long-form reading clean with comfortable 65–75ch line lengths.",
      "Connect educational posts naturally to relevant service consultations.",
    ],
    solutionHighlights: [
      "Logical H1–H3 semantic hierarchy and clean URL structure.",
      "Zero visual clutter so visitors stay focused on the content.",
    ],
  },
];

export const pricingPackages: PricingPackage[] = [
  {
    id: "starter-website",
    name: "Starter Website",
    priceLabel: "Starting from PKR 30,000",
    subtitle:
      "For solo founders, local shops, and early-stage businesses establishing credibility online.",
    idealFor: "Entrepreneurs, local businesses, and single-offer launches",
    pageLimit: "1–3 core pages (e.g. Home, Services/Offer, Contact)",
    revisions: "Up to 2 structured revision rounds",
    deliveryEstimate: "Estimated 7–12 business days after content readiness",
    included: [
      "Clean responsive 1–3 page website tailored to your brand",
      "Mobile and tablet layout optimization",
      "Essential on-page SEO (page titles, meta descriptions, heading hierarchy)",
      "Enquiry form frontend & direct WhatsApp consultation button",
      "Optimized images and descriptive alt text configuration",
    ],
    exclusions: [
      "Domain registration and web hosting fees",
      "Custom backend database, user login, or online payment gateway",
      "Long-form copywriting beyond provided business overview",
      "Paid advertising budget or ongoing monthly retainers",
    ],
    note: "Starting price shown for transparency — your final price is confirmed after a free audit, before any work begins. No hidden costs.",
  },
  {
    id: "business-website",
    name: "Business Website",
    priceLabel: "Starting from PKR 50,000",
    subtitle:
      "A complete multi-page digital presence built to showcase services, build trust, and capture enquiries.",
    idealFor:
      "Growing businesses, academies, clinics, and international service companies",
    pageLimit: "5–8 custom pages (e.g. Home, About, Services, Portfolio, Blog, Contact)",
    revisions: "Up to 3 structured revision rounds",
    deliveryEstimate: "Estimated 2–4 weeks after content readiness",
    highlighted: true,
    included: [
      "Full 5–8 page architecture with consistent navigation and footer",
      "Custom visual system aligned with your brand colors and typography",
      "On-page SEO + Technical SEO foundations (sitemap, robots, schema, OpenGraph)",
      "Website speed tuning and cross-device QA verification",
      "Editable content structure for straightforward future updates",
    ],
    exclusions: [
      "Domain registration, hosting, and paid third-party SaaS subscriptions",
      "Multi-vendor e-commerce checkout or complex custom web applications",
      "Backend CRM integration unless scoped separately in your quote",
      "Ongoing monthly social media management",
    ],
    note: "Our recommended foundation for businesses serving local and international clients. Final price confirmed after a free audit.",
  },
  {
    id: "seo-setup",
    name: "SEO Setup",
    priceLabel: "Starting from PKR 30,000",
    subtitle:
      "Structured on-page and technical search foundations for new or existing business websites.",
    idealFor: "Businesses with an existing website seeking clean search structure",
    pageLimit: "Up to 10 existing pages audited & optimized",
    revisions: "1 post-implementation review & refinement round",
    deliveryEstimate: "Estimated 5–10 business days",
    included: [
      "Audit and refinement of titles, meta descriptions, URLs, and headings",
      "Technical SEO check (indexing readiness, sitemap, canonical tags, 404 hygiene)",
      "Schema.org structured data recommendations and implementation",
      "Image alt text and mobile speed bottleneck review",
      "Internal linking plan connecting blog and service pages",
    ],
    exclusions: [
      "Guaranteed #1 search ranking promises or manipulative link schemes",
      "Ongoing monthly blog writing or off-page PR campaigns",
      "Full website visual redesign (covered under website packages)",
      "Paid search / Google Ads campaign management",
    ],
    note: "Available as a standalone engagement or paired with any website build. Final price confirmed after a free audit.",
  },
];

export interface MonthlyPlan {
  id: string;
  name: string;
  priceLabel: string;
  subtitle: string;
  highlighted?: boolean;
  included: string[];
}

export const monthlyPlans: MonthlyPlan[] = [
  {
    id: "monthly-starter",
    name: "Starter",
    priceLabel: "PKR 30,000 / month",
    subtitle: "One channel, done properly. For businesses starting their online growth.",
    included: [
      "Choose one: SEO, Social Media or Pinterest",
      "Keyword & competitor research",
      "Monthly content calendar",
      "On-page basics fixed (titles, meta, headings)",
      "Simple monthly report",
    ],
  },
  {
    id: "monthly-growth",
    name: "Growth",
    priceLabel: "PKR 50,000 / month",
    subtitle:
      "Two channels working together — the combination that brings the fastest early traffic.",
    highlighted: true,
    included: [
      "SEO + Pinterest, or SEO + Social Media",
      "2 SEO blog posts per month",
      "3–5 fresh pins per blog post",
      "Search Console monitoring & fixes",
      "Monthly report + improvement plan",
    ],
  },
  {
    id: "monthly-scale",
    name: "Scale",
    priceLabel: "PKR 80,000 / month",
    subtitle: "The full system for businesses ready to grow on every channel at once.",
    included: [
      "SEO + Social Media + Pinterest + Content",
      "4 SEO blog posts per month",
      "Full content repurposing (blog → social → pins)",
      "Quarterly strategy review",
      "Priority support & monthly report",
    ],
  },
];

export const pinterestProof = {
  accountName: "Fresh Delicious",
  handle: "@freshanddelicious",
  url: "https://www.pinterest.com/freshanddelicious/",
  monthlyViews: "1.2M+",
  boardName: "Healthy Salad Recipes",
  boardPins: "281 pins",
  note: "Real founder project — grown organically with keyword-based boards and fresh pins. We never invent client results; as real client projects complete, they will be shown here with permission and real numbers.",
};

export const testimonialPlaceholders: TestimonialPlaceholder[] = [
  {
    id: "sample-1",
    placeholderLabel: "Sample Client Review Placeholder",
    sectorLabel: "Local Business Owner · Placeholder Entry",
    quote:
      "This space is reserved for a genuine client review once a verified project is completed and approved for publication.",
    projectType: "Business Website Design",
  },
  {
    id: "sample-2",
    placeholderLabel: "Sample Client Review Placeholder",
    sectorLabel: "Academy Director · Placeholder Entry",
    quote:
      "We never publish fabricated testimonials. Verified feedback from real academy and startup clients will replace these sample placeholders.",
    projectType: "Landing Page & SEO Setup",
  },
  {
    id: "sample-3",
    placeholderLabel: "Sample Client Review Placeholder",
    sectorLabel: "International Client · Placeholder Entry",
    quote:
      "Sample testimonial layout showing how client project type, context, and verified feedback appear cleanly alongside our work.",
    projectType: "Speed & Mobile Optimization",
  },
];

export const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: "Who does Tasmiya Digital Hub work with?",
    answer:
      "We work with small businesses, startups, entrepreneurs, local businesses, academies, and international business owners who want a clean, reliable website and honest digital marketing support.",
  },
  {
    id: "faq-2",
    question: "How does pricing work? Are the starting prices final?",
    answer:
      "We publish transparent starting prices (website packages from PKR 30,000; monthly marketing plans PKR 30,000–80,000) so you know the range before we talk. Every business has different page counts and needs, so your exact final price is confirmed after a free audit — before any work begins, with no hidden costs. Overseas clients can be quoted in USD.",
  },
  {
    id: "faq-3",
    question: "Is EduPilot a real live client project?",
    answer:
      "No. EduPilot is clearly labelled as a Concept Demo academy website project built by Tasmiya Digital Hub to demonstrate our design, structure, and mobile UX approach for educational institutes.",
  },
  {
    id: "faq-4",
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes. While we serve businesses across Pakistan, our remote workflow is structured to collaborate smoothly with international business owners across different time zones.",
  },
  {
    id: "faq-5",
    question: "What is included in your SEO setup?",
    answer:
      "We focus on real, verifiable fundamentals: unique page titles and meta descriptions, logical H1–H3 heading hierarchy, clean URLs, image alt text, XML sitemaps, mobile usability, and Schema.org structured data—never unrealistic ranking guarantees.",
  },
  {
    id: "faq-6",
    question: "Can the website content and contact details be edited easily later?",
    answer:
      "Yes. We organize business details, services, pricing packages, and blog articles in clean modular configuration files so updates are straightforward as your business grows.",
  },
];

export const blogArticles: BlogArticle[] = [
  {
    slug: "why-small-businesses-need-a-fast-website",
    seoTitle: "Why Small Businesses Need a Fast Website Before Running Ads",
    metaDescription:
      "Learn why mobile page speed, clear messaging, and accessible enquiry forms improve ad performance for small businesses before spending on paid campaigns.",
    title: "Why Small Businesses Need a Fast, Clear Website Before Running Ads",
    excerpt:
      "Sending paid social traffic to a slow or confusing website drains marketing budget. Here is how speed and structure protect every click.",
    category: "Web Strategy",
    publishedLabel: "Editorial Guide",
    readTime: "4 min read",
    image: siteImages.mobileOptimization.src,
    imageAlt: siteImages.mobileOptimization.alt,
    sections: [
      {
        heading: "First Impressions Happen in Seconds on Mobile",
        paragraphs: [
          "When a prospective customer taps an advertisement or searches your business name, they usually open your site on a smartphone. If text shifts around, buttons are hard to tap, or large unoptimized images delay loading, visitors leave before reading your offer.",
          "A fast, calm, well-structured website signals reliability immediately—especially for new customers who have never met your team in person.",
        ],
      },
      {
        heading: "What Makes a Website Convert Visitors Into Enquiries",
        paragraphs: [
          "Effective business websites avoid trying to say everything at once. Instead, they guide visitors through a logical sequence:",
        ],
        bullets: [
          "A clear headline stating who you help and what you deliver.",
          "Concise service summaries written in everyday language.",
          "Transparent next steps—such as an enquiry form or direct WhatsApp consultation.",
        ],
      },
      {
        heading: "Preparing Your Site Before Spending on Ads",
        paragraphs: [
          "Before launching paid campaigns on social platforms or search engines, test your website on an average mobile connection. Verify that headings are scannable, contact buttons work cleanly, and your landing page matches the exact promise of your ad.",
        ],
      },
    ],
    internalLinks: [
      {
        label: "Website Speed and Mobile Optimization Service",
        href: "/services#speed-mobile-optimization",
        context: "See how we tune mobile layouts and asset delivery.",
      },
      {
        label: "Landing Page Design Scope",
        href: "/services#landing-page-design",
        context: "Explore dedicated campaign landing pages.",
      },
      {
        label: "Starter Website Package",
        href: "/pricing",
        context: "Compare starter scopes and request a custom quote.",
      },
    ],
    takeaway:
      "Fix clarity, mobile speed, and enquiry flow first—every marketing rupee or dollar performs better when your website is ready to receive traffic.",
  },
  {
    slug: "on-page-seo-checklist-for-new-websites",
    seoTitle: "On-Page SEO Checklist for New Business Websites",
    metaDescription:
      "A practical 5-point on-page SEO checklist covering unique titles, meta descriptions, H1-H3 headings, alt text, and internal links for new websites.",
    title: "Practical On-Page SEO Foundations Every New Business Website Should Have",
    excerpt:
      "You do not need gimmicks to make your website understandable to search engines. Focus on these five foundational on-page habits.",
    category: "SEO Foundations",
    publishedLabel: "Editorial Guide",
    readTime: "5 min read",
    image: siteImages.seoWorkspace.src,
    imageAlt: siteImages.seoWorkspace.alt,
    sections: [
      {
        heading: "1. Unique Page Titles and Meta Descriptions",
        paragraphs: [
          "Every page on your website serves a distinct purpose—your Services page should not share the same title tag as your About page. Keep titles descriptive and concise, and write meta descriptions that explain clearly why someone should click.",
        ],
      },
      {
        heading: "2. Logical Semantic Heading Hierarchy",
        paragraphs: [
          "Use one clear H1 heading per page describing the main topic, followed by H2 headings for major sections and H3 headings for sub-points. Avoid choosing heading levels purely for visual font size.",
        ],
      },
      {
        heading: "3. Clean URLs, Alt Text, and Internal Links",
        paragraphs: [
          "Search engines and screen readers both rely on clean technical structure. Use readable URLs like /services or /portfolio/edupilot, write accurate alt descriptions for images, and link naturally between related service pages and helpful articles.",
        ],
        bullets: [
          "Keep URL slugs lowercase, short, and hyphenated.",
          "Describe what an image shows rather than stuffing keywords into alt text.",
          "Ensure your XML sitemap and robots configuration match your live pages.",
        ],
      },
    ],
    internalLinks: [
      {
        label: "On-page SEO Setup Service",
        href: "/services#on-page-seo-setup",
        context: "Review what is included in our on-page configuration.",
      },
      {
        label: "Technical SEO Foundations",
        href: "/services#technical-seo-foundations",
        context: "Learn how sitemaps, schema, and canonical hygiene fit in.",
      },
      {
        label: "SEO Setup Package Details",
        href: "/pricing",
        context: "View page limits, revisions, and exclusions.",
      },
    ],
    takeaway:
      "Strong on-page SEO is mostly clean structure, accurate writing, and respect for how both people and search crawlers read a page.",
  },
  {
    slug: "how-academies-can-structure-course-pages",
    seoTitle: "How Academies Can Structure Course Pages for Enquiries",
    metaDescription:
      "See how training academies can organize syllabi, schedules, and admission enquiry flows using lessons from our EduPilot Concept Demo.",
    title: "How Training Academies Can Structure Course Pages That Convert Enquiries",
    excerpt:
      "Lessons from our EduPilot Concept Demo on organizing syllabi, schedules, and admission enquiries for students and parents.",
    category: "Case Notes",
    publishedLabel: "Editorial Guide",
    readTime: "4 min read",
    image: siteImages.edupilotShowcase.src,
    imageAlt: siteImages.edupilotShowcase.alt,
    sections: [
      {
        heading: "Why Many Academy Websites Lose Prospective Students",
        paragraphs: [
          "Educational institutes often publish static flyer images or buried PDF brochures on social media. Prospective students are left asking basic questions: Who is the course for? How long does it run? Is it online or on-campus? How do I register?",
        ],
      },
      {
        heading: "Structuring an Academy Page Like EduPilot",
        paragraphs: [
          "When designing our EduPilot Concept Demo, we focused on answering student questions in the exact order they arise:",
        ],
        bullets: [
          "Clear track overview: Beginner, intermediate, or career-focused modules.",
          "Format & duration visibility: Weekly schedule and learning mode up front.",
          "Low-friction enquiry path: One-click consultation or admission enquiry form.",
        ],
      },
      {
        heading: "Building Trust With Clear Information",
        paragraphs: [
          "Parents and adult learners compare institutes carefully. A well-organized, mobile-friendly website shows that your academy values clarity and student support before classes even begin.",
        ],
      },
    ],
    internalLinks: [
      {
        label: "Explore the EduPilot Concept Demo",
        href: "/portfolio/edupilot",
        context: "Inspect the interactive course directory and case study.",
      },
      {
        label: "Professional Business Website Design",
        href: "/services#business-website-design",
        context: "See how multi-page academy websites are scoped.",
      },
      {
        label: "Request a Free Consultation",
        href: "/contact?service=business-website-design",
        context: "Discuss an institute or training website.",
      },
    ],
    takeaway:
      "Organize course information so students never have to hunt for schedules, outcomes, or how to contact your admissions desk.",
  },
  {
    slug: "mobile-first-web-design-pakistan-and-global",
    seoTitle: "Mobile-First Web Design for Pakistan & Global Businesses",
    metaDescription:
      "Practical mobile-first UX principles for companies serving clients across Pakistan and international markets with fast, accessible design.",
    title: "Mobile-First Web Design for Businesses Serving Pakistan and International Markets",
    excerpt:
      "How thoughtful typography, lightweight assets, and accessible navigation help local and global visitors trust your brand equally.",
    category: "Design & UX",
    publishedLabel: "Editorial Guide",
    readTime: "5 min read",
    image: siteImages.agencyStudio.src,
    imageAlt: siteImages.agencyStudio.alt,
    sections: [
      {
        heading: "Bridging Local Practicality and Global Polish",
        paragraphs: [
          "Businesses operating out of Pakistan while serving international clients face a specific design challenge: the website must feel effortless on everyday mobile networks locally while meeting the visual and accessibility expectations of overseas buyers.",
        ],
      },
      {
        heading: "Key Principles We Apply Across Every Build",
        paragraphs: [
          "At Tasmiya Digital Hub, we pair clean visual restraint with technical discipline:",
        ],
        bullets: [
          "High-contrast typography for comfortable reading indoors and outdoors.",
          "Generous button touch targets (44px+) so mobile navigation never feels cramped.",
          "Consistent messaging that works seamlessly across time zones and currencies.",
        ],
      },
    ],
    internalLinks: [
      {
        label: "About Tasmiya Digital Hub",
        href: "/about",
        context: "Learn how we collaborate with local and global founders.",
      },
      {
        label: "View All Concept Demo Showcases",
        href: "/portfolio",
        context: "Browse responsive blueprints built for service and education brands.",
      },
      {
        label: "Business Website Package",
        href: "/pricing",
        context: "Check deliverables, page limits, and delivery timelines.",
      },
    ],
    takeaway:
      "Clean, fast, accessible design travels well across borders—earning trust both at home and internationally.",
  },
  {
    slug: "how-much-does-a-small-business-website-cost",
    seoTitle: "How Much Does a Small Business Website Cost in 2026?",
    metaDescription:
      "A clear 2026 guide to small business website costs: what affects the price, typical ranges in PKR, hidden costs to watch for, and how to get an exact quote.",
    title: "How Much Does a Small Business Website Cost in 2026?",
    excerpt:
      "Website quotes vary wildly. Here is what actually drives the price, what a small business should expect to pay, and how to avoid surprise costs.",
    category: "Web Strategy",
    publishedLabel: "Editorial Guide",
    readTime: "5 min read",
    image: siteImages.heroStudio.src,
    imageAlt: siteImages.heroStudio.alt,
    sections: [
      {
        heading: "Why Website Quotes Vary So Much",
        paragraphs: [
          "Ask three agencies what a website costs and you may get three very different numbers. That is not always dishonesty — a website is not one fixed product. The price depends on how many pages you need, how custom the design is, and what the site has to do for your business.",
          "A one-page site that simply lists your services and contact details costs far less than a multi-page website with a blog, online booking, or a product catalogue. The first question to ask any developer is not \"how much?\" but \"what exactly is included?\"",
        ],
      },
      {
        heading: "The Main Factors That Affect Website Cost",
        paragraphs: [
          "Most quotes are built from the same ingredients. Understanding them helps you compare offers fairly:",
        ],
        bullets: [
          "Number of pages: a 1–3 page starter site costs less than a full 5–8 page business website with About, Services, Portfolio, Blog, and Contact pages.",
          "Design: a clean, structured layout tailored to your brand costs less than heavy animations or fully custom illustrations.",
          "Features: enquiry forms and WhatsApp buttons are standard; online payments, user logins, and booking systems add cost.",
          "SEO setup: page titles, meta descriptions, headings, sitemaps, and mobile speed tuning should be included from day one — not sold later as an extra.",
          "Content: if you provide your own text and photos, the build is faster and cheaper than asking the agency to write everything.",
        ],
      },
      {
        heading: "What a Small Business Website Costs With Us",
        paragraphs: [
          "At Tasmiya Digital Hub we publish transparent starting prices so you know the range before we talk. A Starter Website (1–3 core pages, mobile-optimized, with essential on-page SEO and a WhatsApp enquiry button) starts from PKR 30,000. A complete Business Website (5–8 pages with on-page and technical SEO foundations, speed tuning, and cross-device testing) starts from PKR 50,000. An SEO Setup for an existing website — fixing titles, headings, sitemap, and internal links across up to 10 pages — starts from PKR 30,000.",
          "Every project is different, so your exact final price is confirmed after a free audit, before any work begins. There are no hidden costs added later.",
        ],
      },
      {
        heading: "Hidden Costs to Watch For",
        paragraphs: [
          "Whichever agency you choose, budget for a few running costs that sit outside the build price:",
        ],
        bullets: [
          "Domain name: your web address (for example yourbusiness.com) is renewed yearly and usually costs a small annual fee.",
          "Hosting: the service that keeps your website online. Modern hosting for a small business site is inexpensive.",
          "Ongoing marketing: a website alone does not bring customers. SEO, social media, or Pinterest marketing plans typically run monthly — ours range from PKR 30,000 to PKR 80,000 per month depending on how many channels you use.",
        ],
      },
      {
        heading: "Why the Cheapest Website Often Costs More Later",
        paragraphs: [
          "A very cheap website usually skips the things that make a site work: mobile layout, search-friendly structure, and fast loading. Fixing those later — or rebuilding from scratch — costs more than building properly the first time. A website that customers cannot open on their phones, or that Google cannot understand, does not bring enquiries no matter how little it cost.",
        ],
      },
      {
        heading: "How to Get an Exact Quote",
        paragraphs: [
          "The fastest way to know your real price is a short conversation about your pages, features, and goals. We start every project with a free audit of your current online presence, then confirm one clear price before work begins — so you can decide with full information and no pressure.",
        ],
      },
    ],
    internalLinks: [
      {
        label: "See Our Website Packages and Starting Prices",
        href: "/pricing",
        context: "Compare Starter, Business, and SEO Setup scopes side by side.",
      },
      {
        label: "Professional Business Website Design",
        href: "/services#business-website-design",
        context: "See exactly what is included in a business website build.",
      },
      {
        label: "Request a Free Audit and Exact Quote",
        href: "/contact",
        context: "Tell us about your business and get one clear price.",
      },
    ],
    takeaway:
      "Budget for pages, features, and proper SEO setup — not just a homepage. A transparent starting price, confirmed after a free audit, protects you from surprise costs.",
  },
  {
    slug: "why-bakeries-and-cafes-need-a-website-with-online-ordering",
    seoTitle: "Why Your Bakery or Cafe Needs a Website With Online Ordering",
    metaDescription:
      "Customers search Google before they visit. Learn why bakeries and cafes need a website with a clear menu, prices, and online ordering or pre-orders.",
    title: "Why Your Bakery or Cafe Needs a Website With Online Ordering",
    excerpt:
      "Your customers check menus, prices, and opening hours on their phones before they ever walk in. Here is how a simple website turns searches into orders.",
    category: "Web Strategy",
    publishedLabel: "Editorial Guide",
    readTime: "5 min read",
    image: siteImages.mobileOptimization.src,
    imageAlt: siteImages.mobileOptimization.alt,
    sections: [
      {
        heading: "Customers Search Before They Visit",
        paragraphs: [
          "When someone wants a birthday cake, a weekend brunch, or a quick coffee, their first step is usually a phone search: \"bakery near me\", \"cafe menu\", \"cake order online\". If your bakery or cafe has no website — or only a social media page with outdated photos — those customers find a competitor instead.",
          "A website is the one place online that you fully control: your menu, your prices, your opening hours, and your ordering options, all in one clear page that Google can find and customers can trust.",
        ],
      },
      {
        heading: "A Clear Menu With Prices Builds Trust",
        paragraphs: [
          "The most common reason visitors leave a food business page is missing information. People want to know what you serve and what it costs before they visit or order. A simple, readable menu page — updated when prices change — answers those questions instantly and saves your staff from answering the same questions on the phone all day.",
        ],
        bullets: [
          "Show your full menu with prices, not just photos of a printed board.",
          "Mark bestsellers, seasonal items, and dietary options (gluten-free, eggless, sugar-free) clearly.",
          "Keep opening hours and your exact location correct — mismatched hours are a top reason customers turn away.",
        ],
      },
      {
        heading: "Online Ordering and Pre-Orders Capture Sales You Would Miss",
        paragraphs: [
          "Many bakery sales are planned: birthday cakes, office orders, weekend pastry boxes. If ordering requires a phone call during busy hours, some customers simply give up. A website with an order or pre-order form lets customers place orders any time — including late at night when they are planning tomorrow's event.",
          "You do not need a complex e-commerce system to start. Many small bakeries and cafes begin with a simple order form or a WhatsApp order button connected to the menu, then add full online payment later as orders grow.",
        ],
      },
      {
        heading: "Google Finds Websites, Not Just Social Pages",
        paragraphs: [
          "Social media pages are useful, but they are hard for Google to rank for searches like \"best bakery in [your city]\" or \"order cake online near me\". A website with proper page titles, headings, and your location details gives Google exactly what it needs to show your business in local search results — where hungry customers are actively looking to buy.",
        ],
      },
      {
        heading: "What a Good Bakery or Cafe Website Includes",
        paragraphs: [
          "You do not need anything complicated. A practical small food-business website usually has:",
        ],
        bullets: [
          "A homepage with your best photos, location, and opening hours above the fold.",
          "A menu page with clear prices that is easy to read on mobile phones.",
          "An order or pre-order form, or a WhatsApp button for quick orders.",
          "A gallery of cakes and dishes that loads fast on mobile connections.",
          "Basic SEO setup so Google understands your menu, location, and services.",
        ],
      },
      {
        heading: "Start Simple, Grow When Orders Grow",
        paragraphs: [
          "A starter website with a menu, prices, and a WhatsApp order button can be live quickly and costs far less than most owners expect. Once online orders become a regular part of your sales, you can add online payments, delivery options, and seasonal landing pages for Eid, wedding season, or other busy periods.",
        ],
      },
    ],
    internalLinks: [
      {
        label: "Professional Business Website Design",
        href: "/services#business-website-design",
        context: "See how we build menu and enquiry pages for local businesses.",
      },
      {
        label: "Landing Page Design for Seasonal Offers",
        href: "/services#landing-page-design",
        context: "Promote Eid boxes, wedding cakes, or weekend specials with a focused page.",
      },
      {
        label: "See Website Packages and Starting Prices",
        href: "/pricing",
        context: "Starter websites begin from PKR 30,000 with transparent scope.",
      },
      {
        label: "Request a Free Audit of Your Current Presence",
        href: "/contact",
        context: "We will check how customers currently find your bakery or cafe.",
      },
    ],
    takeaway:
      "A clear menu with prices, correct hours, and a simple way to order turns Google searches into real orders — and it can start with a simple, affordable website.",
  },
];
