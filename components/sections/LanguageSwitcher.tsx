"use client";

import { useEffect, useState } from "react";

const languages = [
  { code: "en", label: "English" },
  { code: "ur", label: "اردو (Urdu)" },
  { code: "ar", label: "العربية (Arabic)" },
  { code: "hi", label: "हिन्दी (Hindi)" },
  { code: "es", label: "Español (Spanish)" },
  { code: "fr", label: "Français (French)" },
  { code: "de", label: "Deutsch (German)" },
  { code: "tr", label: "Türkçe (Turkish)" },
  { code: "zh-CN", label: "中文 (Chinese)" },
  { code: "pt", label: "Português (Portuguese)" },
];

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: new (
          options: Record<string, unknown>,
          elementId: string
        ) => unknown;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("English");

  useEffect(() => {
    if (document.getElementById("google-translate-script")) return;
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: languages.map((l) => l.code).join(","),
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };
    const script = document.createElement("script");
    script.id = "google-translate-script";
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const changeLanguage = (code: string, label: string) => {
    setCurrent(label.split(" (")[0]);
    setOpen(false);
    const select = document.querySelector<HTMLSelectElement>(
      "#google_translate_element select"
    );
    if (select) {
      select.value = code;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };

  return (
    <div className="fixed bottom-24 right-4 z-50 md:bottom-6 md:right-24">
      <div id="google_translate_element" className="hidden" />
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 rounded-full bg-[#24143D] px-4 py-2.5 text-sm font-semibold text-white shadow-xl ring-1 ring-white/20 transition hover:bg-[#2F1B4E]"
          aria-label="Change language"
        >
          🌐 {current} ▾
        </button>
        {open && (
          <div className="absolute bottom-full right-0 mb-2 w-52 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-[#24143D]/10">
            <p className="border-b border-[#24143D]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#663EC4]">
              10 Languages
            </p>
            <ul className="max-h-72 overflow-y-auto py-1">
              {languages.map((lang) => (
                <li key={lang.code}>
                  <button
                    type="button"
                    onClick={() => changeLanguage(lang.code, lang.label)}
                    className="w-full px-4 py-2 text-left text-sm text-[#24143D] transition hover:bg-[#F8F7FC]"
                  >
                    {lang.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
