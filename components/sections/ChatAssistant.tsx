"use client";

import { useMemo, useRef, useState } from "react";

const WHATSAPP_NUMBER = "923065469314";

type Message = { from: "bot" | "user"; text: string };

const quickQuestions = [
  { q: "What services do you offer?", a: "We build business websites and landing pages, set up on-page and technical SEO, optimize speed & mobile, and run social media content and Pinterest marketing — our specialty. Our founder grew her own Pinterest to 1.2M+ monthly views." },
  { q: "What are your prices?", a: "Transparent starting prices: website packages from PKR 30,000 and monthly marketing plans PKR 30,000–80,000. Try the Quote Calculator on this page for an instant estimate — your exact price is confirmed free before work begins. Overseas clients are quoted in USD." },
  { q: "How long does a website take?", a: "A landing page typically takes about a week; a full business website around 2–3 weeks depending on pages and content. You get a clear timeline before we start." },
  { q: "Do you work outside Pakistan?", a: "Yes — we work remotely with clients in Pakistan and internationally, across time zones, with WhatsApp and email updates." },
  { q: "Can I get a free audit?", a: "Absolutely. Use the Free Audit tool on this page — enter your website and we will send a report with 3 clear problems and how to fix them, within 24 hours, free." },
];

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "bot",
      text: "Assalam-o-Alaikum! I'm the Tasmiya Digital Hub assistant. Ask me about services, prices or timelines — or tap a question below.",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const whatsappLink = useMemo(
    () =>
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Assalam-o-Alaikum! I was chatting on your website and want to discuss my project."
      )}`,
    []
  );

  const push = (msg: Message) => {
    setMessages((prev) => [...prev, msg]);
    window.setTimeout(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }, 50);
  };

  const answerFor = (text: string): string => {
    const t = text.toLowerCase();
    const found = quickQuestions.find((item) =>
      item.q.toLowerCase().split(" ").some((w) => w.length > 4 && t.includes(w))
    );
    if (found) return found.a;
    if (t.includes("price") || t.includes("cost") || t.includes("charge"))
      return quickQuestions[1].a;
    if (t.includes("audit")) return quickQuestions[4].a;
    if (t.includes("pinterest"))
      return "Pinterest marketing is our specialty — our founder's own account, Fresh Delicious (@freshanddelicious), reached 1.2M+ monthly views organically. We can build the same system for your business.";
    if (t.includes("seo"))
      return "Our SEO setup covers page titles, meta descriptions, heading structure, sitemaps, speed and mobile usability — real fundamentals, never fake ranking guarantees.";
    return "Great question! For a detailed answer, message us on WhatsApp — we reply within 24 hours. Or try one of the quick questions below.";
  };

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    push({ from: "user", text: trimmed });
    setInput("");
    window.setTimeout(() => push({ from: "bot", text: answerFor(trimmed) }), 400);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 md:bottom-6 md:right-6">
      {open && (
        <div className="mb-3 flex h-[28rem] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-[#24143D]/15">
          <div className="flex items-center justify-between bg-[#24143D] px-5 py-4 text-white">
            <div>
              <p className="font-bold">Tasmiya Digital Hub</p>
              <p className="text-xs text-white/70">Typically replies within 24 hours</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full bg-white/10 px-3 py-1 text-sm"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F8F7FC] p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.from === "bot"
                    ? "bg-white text-[#24143D] shadow-sm"
                    : "ml-auto bg-[#663EC4] text-white"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 border-t border-[#24143D]/10 bg-white p-3">
            {quickQuestions.map((item) => (
              <button
                key={item.q}
                type="button"
                onClick={() => send(item.q)}
                className="rounded-full bg-[#D9CEF7]/50 px-3 py-1.5 text-xs font-medium text-[#24143D] transition hover:bg-[#D9CEF7]"
              >
                {item.q}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-[#24143D]/10 bg-white p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") send(input);
              }}
              placeholder="Type your question…"
              className="flex-1 rounded-full border border-[#24143D]/10 px-4 py-2 text-sm text-[#24143D] outline-none focus:border-[#663EC4]"
            />
            <button
              type="button"
              onClick={() => send(input)}
              className="rounded-full bg-[#663EC4] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#8266D8]"
            >
              Send
            </button>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-[#24143D] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#2F1B4E]"
          >
            Continue on WhatsApp →
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="ml-auto flex items-center gap-2 rounded-full bg-[#663EC4] px-5 py-3 font-semibold text-white shadow-xl transition hover:bg-[#8266D8]"
        aria-label="Open chat assistant"
      >
        💬 Chat with us
      </button>
    </div>
  );
}
