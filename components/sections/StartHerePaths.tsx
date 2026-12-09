import Link from "next/link";
import { ArrowRight } from "lucide-react";

const paths = [
  {
    title: "I need a website",
    desc: "A clean, modern homepage that shows your services, prices, and a clear way for customers to contact or order from you.",
    service: "Business Website Design",
    href: "/services#business-website-design",
  },
  {
    title: "I need more customers",
    desc: "Get found on Google and turn Pinterest views into website traffic — the same SEO and Pinterest system our founder uses herself.",
    service: "SEO + Pinterest Marketing",
    href: "/services#on-page-seo-setup",
  },
  {
    title: "I need social media content",
    desc: "Regular posts, captions, and designs for Instagram and Facebook that keep your business visible — without you doing it all yourself.",
    service: "Social Media Content",
    href: "/services#social-media-digital-marketing",
  },
];

export default function StartHerePaths() {
  return (
    <section className="border-b border-[#24143D]/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#663EC4]">Start Here</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#24143D] sm:text-4xl">
            Not Sure Where to Begin? Pick Your Goal
          </h2>
          <p className="text-base leading-relaxed text-[#4A3F61]">
            Every small business needs something different. Choose the one that
            sounds like you, and see exactly how we can help.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {paths.map((path) => (
            <Link
              key={path.title}
              href={path.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#24143D]/10 bg-[#F8F7FC] p-7 transition-colors duration-150 hover:border-[#9875E8]/60 hover:bg-white"
            >
              <div className="space-y-3">
                <h3 className="text-xl font-bold tracking-tight text-[#24143D]">
                  {path.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A3F61] sm:text-base">
                  {path.desc}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#24143D]/10 pt-4">
                <span className="text-xs font-semibold text-[#663EC4]">
                  {path.service}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#24143D] transition-colors duration-150 group-hover:text-[#663EC4]">
                  <span>See how</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
