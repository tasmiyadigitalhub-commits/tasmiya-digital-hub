"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";

const WHATSAPP_NUMBER = "923065469314";

const checklist = [
  {
    title: "Mobile-friendly",
    desc: "Looks and works perfectly on phones — most customers visit from a phone first.",
  },
  {
    title: "Fast loading",
    desc: "Opens in under 3 seconds. Slow sites lose customers before they even see your services.",
  },
  {
    title: "Clear services",
    desc: "Visitors understand what you offer within seconds of landing on the page.",
  },
  {
    title: "Prices or a price range",
    desc: "So visitors know what to expect — and serious customers contact you, not just browsers.",
  },
  {
    title: "Contact / WhatsApp button",
    desc: "One tap to call, WhatsApp, or enquire — no searching for a phone number.",
  },
  {
    title: "Google Business Profile link",
    desc: "So customers find you on Google Maps and see your opening hours and directions.",
  },
  {
    title: "Reviews",
    desc: "Real customer reviews that build trust before anyone contacts you.",
  },
  {
    title: "Menu / services photos",
    desc: "Real photos of your food, work, or products — not stock images.",
  },
  {
    title: "Online ordering / booking",
    desc: "Customers can order or book without calling — even when you are busy.",
  },
  {
    title: "SEO basics",
    desc: "Clear titles and headings Google understands, so customers can actually find you.",
  },
];

export default function FreeChecklist() {
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const cleanEmail = email.trim();
  const cleanWhatsapp = whatsapp.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

  const whatsappLink = useMemo(() => {
    const lines = [
      "Assalam-o-Alaikum! I want the FREE Website Checklist from Tasmiya Digital Hub.",
      `My email: ${cleanEmail}`,
      ...(cleanWhatsapp ? [`My WhatsApp: ${cleanWhatsapp}`] : []),
      "Please send me the checklist — 10 things every small business website needs.",
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [cleanEmail, cleanWhatsapp]);

  const emailLink = useMemo(() => {
    const subject = "Free Website Checklist request";
    const body = [
      "Assalam-o-Alaikum! I want the FREE Website Checklist from Tasmiya Digital Hub.",
      "",
      `My email: ${cleanEmail}`,
      ...(cleanWhatsapp ? [`My WhatsApp: ${cleanWhatsapp}`] : []),
      "",
      "Please send me the checklist — 10 things every small business website needs.",
    ].join("\n");
    return `mailto:tasmiyadigitalhub@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [cleanEmail, cleanWhatsapp]);

  return (
    <section id="free-checklist" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#663EC4]">
            Free Website Checklist
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#24143D] sm:text-4xl">
            10 Things Every Small Business Website Needs
          </h2>
          <p className="text-base leading-relaxed text-[#4A3F61]">
            Check your own website against this list — or get the full checklist
            sent to you free, so you can fix what is missing one step at a time.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <ol className="space-y-3">
            {checklist.map((item, i) => (
              <li
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-[#24143D]/10 bg-[#F8F7FC] p-4"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8266D8] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="flex items-center gap-2 font-semibold text-[#24143D]">
                    <Check className="h-4 w-4 shrink-0 text-[#663EC4]" aria-hidden="true" />
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-[#4A3F61]">
                    {item.desc}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <div className="h-fit rounded-3xl bg-[#24143D] p-6 text-white sm:p-8">
            <h3 className="text-xl font-bold tracking-tight">
              Get the Full Checklist Free
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Enter your email and we will send you the printable checklist, so
              you can tick off each point as you fix it.
            </p>

            <label className="mt-6 block text-sm font-medium text-[#C6B1F5]">
              Your email address
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              placeholder="you@yourbusiness.com"
              className="mt-2 w-full rounded-2xl border border-white/15 bg-[#2F1B4E] px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#9875E8]"
            />
            <p className="mt-1.5 text-xs text-white/55">
              We send your checklist to this email.
            </p>
            <label className="mt-5 block text-sm font-medium text-[#C6B1F5]">
              WhatsApp number <span className="font-normal text-white/55">(optional)</span>
            </label>
            <input
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              type="tel"
              autoComplete="tel"
              placeholder="+92 3XX XXXXXXX"
              className="mt-2 w-full rounded-2xl border border-white/15 bg-[#2F1B4E] px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#9875E8]"
            />

            {emailValid ? (
              <>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block rounded-full bg-white px-6 py-3 text-center font-semibold text-[#24143D] transition hover:bg-[#D9CEF7]"
                >
                  Send Me the Checklist on WhatsApp
                </a>
                <a
                  href={emailLink}
                  className="mt-3 block rounded-full border border-white/30 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10"
                >
                  Prefer Email? Request the Checklist by Email
                </a>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  className="mt-6 w-full cursor-not-allowed rounded-full bg-[#8266D8] px-6 py-3 font-semibold text-white opacity-40"
                >
                  Send Me the Checklist
                </button>
                <p className="mt-2 text-center text-xs text-white/55">
                  Add a valid email address to request the checklist.
                </p>
              </>
            )}

            <p className="mt-4 text-xs text-white/55">
              Tapping a button above opens WhatsApp or your email app with your
              request ready to send — nothing is sent until you tap send.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
