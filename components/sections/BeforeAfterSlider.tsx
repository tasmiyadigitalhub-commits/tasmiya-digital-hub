"use client";

import { useRef, useState } from "react";

export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(55);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  return (
    <section id="before-after" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#663EC4]">
          The Transformation
        </p>
        <h2 className="mt-3 text-3xl font-bold text-[#24143D] md:text-4xl">
          Drag the Slider — See the Difference
        </h2>
        <p className="mt-4 max-w-2xl text-[#4A3F61]">
          Most small-business websites look like the left side: cluttered, slow and hard to
          contact. We rebuild them into the right side: clear, fast and made to bring enquiries.
        </p>

        <div
          ref={containerRef}
          className="relative mt-10 select-none overflow-hidden rounded-3xl border border-[#24143D]/10 shadow-xl"
          onPointerDown={(e) => updateFromClientX(e.clientX)}
          onPointerMove={(e) => {
            if (e.buttons === 1) updateFromClientX(e.clientX);
          }}
          style={{ touchAction: "pan-y" }}
        >
          {/* AFTER (bottom layer, full width) */}
          <div className="bg-[#24143D] px-6 py-10 text-white md:px-10">
            <div className="flex items-center justify-between">
              <span className="font-bold tracking-wide">YOUR BUSINESS</span>
              <span className="rounded-full bg-[#8266D8] px-4 py-1 text-sm font-semibold">
                Book Now
              </span>
            </div>
            <h3 className="mt-8 max-w-md text-2xl font-bold md:text-3xl">
              Clear services. Real prices. One-tap contact.
            </h3>
            <p className="mt-3 max-w-md text-white/75">
              Fast on mobile, found on Google, and built so visitors actually enquire.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm">★ 4.9 rated</span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm">Open today</span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm">WhatsApp us</span>
            </div>
            <span className="mt-8 inline-block rounded-full bg-[#C6B1F5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#24143D]">
              After — by Tasmiya Digital Hub
            </span>
          </div>

          {/* BEFORE (top layer, clipped) */}
          <div
            className="absolute inset-0 bg-[#E8E4F2] px-6 py-10 text-[#4A3F61] md:px-10"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg italic">welcome to our website!!</span>
              <span className="text-xs underline">click here • home • page2 • old news</span>
            </div>
            <h3 className="mt-8 max-w-md font-serif text-2xl">
              We do many things for many people since long time
            </h3>
            <p className="mt-3 max-w-md text-sm">
              No prices. No opening hours. Phone number hidden at the bottom. Loads slowly on
              mobile. Google cannot find it.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="border border-[#4A3F61]/30 px-2 py-1">est. 2019</span>
              <span className="border border-[#4A3F61]/30 px-2 py-1">under construction</span>
              <span className="border border-[#4A3F61]/30 px-2 py-1">best quality!!!</span>
            </div>
            <span className="mt-8 inline-block bg-[#4A3F61] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Before — typical old website
            </span>
          </div>

          {/* Divider */}
          <div
            className="absolute inset-y-0 w-1 bg-white shadow-[0_0_0_1px_rgba(36,20,61,0.25)]"
            style={{ left: `calc(${position}% - 2px)` }}
          >
            <span className="absolute top-1/2 flex h-11 w-11 -translate-x-[calc(50%-2px)] -translate-y-1/2 items-center justify-center rounded-full bg-white font-bold text-[#24143D] shadow-lg">
              ↔
            </span>
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-[#4A3F61]">
          Drag left and right. This is the rebuild your customers will feel.
        </p>
      </div>
    </section>
  );
}
