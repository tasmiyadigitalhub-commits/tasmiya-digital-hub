"use client";

import { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "923065469314";

const checks = [
  { title: "Google Visibility", desc: "Can customers actually find you on Google?" },
  { title: "Mobile Experience", desc: "Does your site work perfectly on phones?" },
  { title: "Speed", desc: "Slow sites lose customers in 3 seconds." },
  { title: "SEO Basics", desc: "Titles, headings and structure Google understands." },
  { title: "Contact Path", desc: "Can visitors call, WhatsApp or enquire in one tap?" },
  { title: "Trust Signals", desc: "Reviews, clear services and honest pricing." },
];

export default function FreeAuditTool() {
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [businessType, setBusinessType] = useState("Local business");
  const [started, setStarted] = useState(false);
  const [doneCount, setDoneCount] = useState(0);

  const cleanUrl = url.trim();
  const cleanEmail = email.trim();
  const cleanWhatsapp = whatsapp.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

  const startAudit = () => {
    if (!cleanUrl || !emailValid) return;
    setStarted(true);
    setDoneCount(0);
    checks.forEach((_, i) => {
      window.setTimeout(() => setDoneCount(i + 1), 450 * (i + 1));
    });
  };

  const finished = started && doneCount >= checks.length;

  const whatsappLink = useMemo(() => {
    const lines = [
      "Assalam-o-Alaikum! I want my FREE website audit from Tasmiya Digital Hub.",
      `My website: ${cleanUrl}`,
      `My email: ${cleanEmail}`,
      ...(cleanWhatsapp ? [`My WhatsApp: ${cleanWhatsapp}`] : []),
      `Business type: ${businessType}`,
      "Please send my audit report (3 clear problems + fixes).",
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [cleanUrl, cleanEmail, cleanWhatsapp, businessType]);

  const emailLink = useMemo(() => {
    const subject = `Free website audit request — ${cleanUrl}`;
    const body = [
      "Assalam-o-Alaikum! I want my FREE website audit from Tasmiya Digital Hub.",
      "",
      `My website: ${cleanUrl}`,
      `My email: ${cleanEmail}`,
      ...(cleanWhatsapp ? [`My WhatsApp: ${cleanWhatsapp}`] : []),
      `Business type: ${businessType}`,
      "",
      "Please send my audit report (3 clear problems + fixes).",
    ].join("\n");
    return `mailto:tasmiyadigitalhub@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [cleanUrl, cleanEmail, cleanWhatsapp, businessType]);

  return (
    <section id="free-audit" className="bg-[#24143D] py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C6B1F5]">
          Free Website Audit
        </p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Is Your Website Losing You Customers?
        </h2>
        <p className="mt-4 max-w-2xl text-white/75">
          Enter your website and email and we will manually check the 6 things that decide whether
          visitors become customers. You get a clear report with 3 real problems and exactly
          how to fix them — completely free, no obligation.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-3xl bg-[#2F1B4E] p-6">
            <label className="text-sm font-medium text-[#C6B1F5]">Your website address</label>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="www.yourbusiness.com"
              className="mt-2 w-full rounded-2xl border border-white/15 bg-[#24143D] px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#9875E8]"
            />
            <label className="mt-5 block text-sm font-medium text-[#C6B1F5]">
              Your email address
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              placeholder="you@yourbusiness.com"
              className="mt-2 w-full rounded-2xl border border-white/15 bg-[#24143D] px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#9875E8]"
            />
            <p className="mt-1.5 text-xs text-white/55">
              We send your audit report to this email.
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
              className="mt-2 w-full rounded-2xl border border-white/15 bg-[#24143D] px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#9875E8]"
            />
            <label className="mt-5 block text-sm font-medium text-[#C6B1F5]">
              Business type
            </label>
            <select
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/15 bg-[#24143D] px-4 py-3 text-white outline-none focus:border-[#9875E8]"
            >
              <option>Local business</option>
              <option>Clinic / Dental</option>
              <option>Restaurant / Café / Bakery</option>
              <option>Salon / Barber</option>
              <option>Cleaning service</option>
              <option>Academy / Institute</option>
              <option>Online store</option>
              <option>Other</option>
            </select>
            <button
              type="button"
              onClick={startAudit}
              disabled={!cleanUrl || !emailValid}
              className="mt-6 w-full rounded-full bg-[#8266D8] px-6 py-3 font-semibold text-white transition hover:bg-[#9875E8] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Start My Free Audit
            </button>
            {(!cleanUrl || !emailValid) && (
              <p className="mt-2 text-center text-xs text-white/55">
                Add your website address and a valid email to start.
              </p>
            )}
            {finished && (
              <>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block rounded-full bg-white px-6 py-3 text-center font-semibold text-[#24143D] transition hover:bg-[#D9CEF7]"
                >
                  Send Me My Audit Report on WhatsApp
                </a>
                <a
                  href={emailLink}
                  className="mt-3 block rounded-full border border-white/30 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10"
                >
                  Prefer Email? Send My Audit Request by Email
                </a>
              </>
            )}
            <p className="mt-4 text-xs text-white/55">
              Every audit is checked by a real person — never an automated fake score. Report
              within 24 hours. Tapping a button above opens WhatsApp or your email app with
              your request ready to send — nothing is sent until you tap send.
            </p>
          </div>

          <ul className="space-y-3">
            {checks.map((check, i) => {
              const state = !started ? "idle" : i < doneCount ? "done" : i === doneCount ? "checking" : "waiting";
              return (
                <li
                  key={check.title}
                  className={`flex items-start gap-4 rounded-2xl border p-4 transition ${
                    state === "done"
                      ? "border-[#9875E8]/60 bg-[#2F1B4E]"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      state === "done"
                        ? "bg-[#8266D8] text-white"
                        : state === "checking"
                          ? "bg-[#9875E8]/30 text-white"
                          : "bg-white/10 text-white/50"
                    }`}
                  >
                    {state === "done" ? "✓" : state === "checking" ? "…" : i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold">{check.title}</span>
                    <span className="text-sm text-white/65">{check.desc}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
