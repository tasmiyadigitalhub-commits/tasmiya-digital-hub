"use client";

import { useEffect, useRef, useState } from "react";

type Stat = {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
};

const stats: Stat[] = [
  { value: 1.2, suffix: "M+", label: "Monthly Pinterest views (founder's own account)", decimals: 1 },
  { value: 67, suffix: "", label: "Outbound clicks to Amazon in the last 30 days" },
  { value: 7, suffix: "", label: "Services — websites, SEO, social & Pinterest" },
  { value: 24, suffix: "h", label: "Reply time on every enquiry" },
];

function useCountUp(target: number, active: boolean, decimals = 0) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!active) return;
    const duration = 1600;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(parseFloat((target * eased).toFixed(decimals)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, decimals]);
  return current;
}

function StatCard({ stat, active }: { stat: Stat; active: boolean }) {
  const value = useCountUp(stat.value, active, stat.decimals ?? 0);
  return (
    <div className="rounded-3xl bg-white/5 p-6 text-center ring-1 ring-white/10">
      <p className="text-4xl font-bold text-white md:text-5xl">
        {stat.decimals ? value.toFixed(stat.decimals) : Math.round(value)}
        <span className="text-[#9875E8]">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-sm text-white/70">{stat.label}</p>
    </div>
  );
}

export default function LiveStatsCounter() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-[#24143D] py-16">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-[#C6B1F5]">
          Real Numbers — Not Promises
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} active={active} />
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-white/50">
          Pinterest figures from the founder&apos;s own Fresh Delicious account
          (@freshanddelicious), verified December 2026.
        </p>
      </div>
    </section>
  );
}
