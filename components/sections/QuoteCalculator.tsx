"use client";

import { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "923065469314";

type WebsiteType = {
  id: string;
  label: string;
  desc: string;
  price: number;
};

const websiteTypes: WebsiteType[] = [
  { id: "landing", label: "Landing Page", desc: "One focused page for an offer or campaign", price: 30000 },
  { id: "business5", label: "Business Website (up to 5 pages)", desc: "Home, About, Services, Portfolio, Contact", price: 50000 },
  { id: "business10", label: "Business Website (up to 10 pages)", desc: "More pages, blog and detailed service sections", price: 80000 },
];

const addOns = [
  { id: "seo", label: "On-page + Technical SEO Setup", price: 15000, monthly: false },
  { id: "speed", label: "Speed & Mobile Optimization", price: 10000, monthly: false },
  { id: "pinterest", label: "Pinterest Marketing (per month)", price: 30000, monthly: true },
  { id: "social", label: "Social Media Content (per month)", price: 30000, monthly: true },
];

function formatPKR(value: number) {
  return "PKR " + value.toLocaleString("en-PK");
}

export default function QuoteCalculator() {
  const [websiteType, setWebsiteType] = useState("business5");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["seo"]);
  const [businessName, setBusinessName] = useState("");

  const oneTime = useMemo(() => {
    const base = websiteTypes.find((t) => t.id === websiteType)?.price ?? 0;
    const extras = addOns
      .filter((a) => selectedAddOns.includes(a.id) && !a.monthly)
      .reduce((sum, a) => sum + a.price, 0);
    return base + extras;
  }, [websiteType, selectedAddOns]);

  const monthly = useMemo(
    () =>
      addOns
        .filter((a) => selectedAddOns.includes(a.id) && a.monthly)
        .reduce((sum, a) => sum + a.price, 0),
    [selectedAddOns]
  );

  const toggleAddOn = (id: string) =>
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const whatsappLink = useMemo(() => {
    const typeLabel = websiteTypes.find((t) => t.id === websiteType)?.label ?? "";
    const extras = addOns
      .filter((a) => selectedAddOns.includes(a.id))
      .map((a) => a.label)
      .join(", ");
    const lines = [
      "Assalam-o-Alaikum! I used the Quote Calculator on your website.",
      businessName ? `Business: ${businessName}` : "",
      `Website: ${typeLabel}`,
      extras ? `Add-ons: ${extras}` : "",
      `Estimated one-time: ${formatPKR(oneTime)}`,
      monthly > 0 ? `Estimated monthly: ${formatPKR(monthly)}` : "",
      "Please confirm my exact quote.",
    ].filter(Boolean);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [websiteType, selectedAddOns, businessName, oneTime, monthly]);

  return (
    <section id="quote-calculator" className="bg-[#F8F7FC] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#663EC4]">
          Instant Quote Calculator
        </p>
        <h2 className="mt-3 text-3xl font-bold text-[#24143D] md:text-4xl">
          Build Your Website Package — See the Price Instantly
        </h2>
        <p className="mt-4 max-w-2xl text-[#4A3F61]">
          No waiting, no &ldquo;contact us for pricing&rdquo;. Pick what you need and get a
          transparent starting estimate in seconds. Final quote is confirmed free of charge
          before any work begins.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-[#24143D]">1. Choose your website</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {websiteTypes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setWebsiteType(t.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      websiteType === t.id
                        ? "border-[#663EC4] bg-[#663EC4] text-white shadow-lg"
                        : "border-[#24143D]/10 bg-white text-[#24143D] hover:border-[#663EC4]/50"
                    }`}
                  >
                    <span className="block font-semibold">{t.label}</span>
                    <span
                      className={`mt-1 block text-sm ${
                        websiteType === t.id ? "text-white/80" : "text-[#4A3F61]"
                      }`}
                    >
                      {t.desc}
                    </span>
                    <span className="mt-3 block font-bold">{formatPKR(t.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-[#24143D]">2. Add services</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {addOns.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => toggleAddOn(a.id)}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                      selectedAddOns.includes(a.id)
                        ? "border-[#663EC4] bg-[#D9CEF7]/40 text-[#24143D]"
                        : "border-[#24143D]/10 bg-white text-[#24143D] hover:border-[#663EC4]/50"
                    }`}
                  >
                    <span>
                      <span className="block font-medium">{a.label}</span>
                      <span className="text-sm text-[#4A3F61]">{formatPKR(a.price)}</span>
                    </span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-sm font-bold ${
                        selectedAddOns.includes(a.id)
                          ? "bg-[#663EC4] text-white"
                          : "bg-[#24143D]/10 text-[#4A3F61]"
                      }`}
                    >
                      {selectedAddOns.includes(a.id) ? "✓" : "+"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-[#24143D]">3. Your business name (optional)</h3>
              <input
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Khan Dental Clinic, Lahore"
                className="mt-3 w-full rounded-2xl border border-[#24143D]/10 bg-white px-4 py-3 text-[#24143D] outline-none focus:border-[#663EC4]"
              />
            </div>
          </div>

          <aside className="h-fit rounded-3xl bg-[#24143D] p-6 text-white shadow-xl lg:sticky lg:top-24">
            <p className="text-sm uppercase tracking-[0.2em] text-[#C6B1F5]">Your estimate</p>
            <p className="mt-4 text-4xl font-bold">{formatPKR(oneTime)}</p>
            <p className="text-sm text-white/70">one-time (website + one-time add-ons)</p>
            {monthly > 0 && (
              <>
                <p className="mt-5 text-2xl font-bold">{formatPKR(monthly)}</p>
                <p className="text-sm text-white/70">per month (marketing services)</p>
              </>
            )}
            <ul className="mt-6 space-y-2 text-sm text-white/80">
              <li>✓ Free audit before we start</li>
              <li>✓ Exact final price confirmed in writing</li>
              <li>✓ No hidden costs, ever</li>
              <li>✓ Overseas clients quoted in USD</li>
            </ul>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block rounded-full bg-[#8266D8] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#9875E8]"
            >
              Get My Exact Quote on WhatsApp
            </a>
            <p className="mt-3 text-center text-xs text-white/60">
              Starting estimates based on our published packages.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
