"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const coreValues = [
  {
    number: "01",
    title: "Neutrality & Impartiality",
    body: "Assistance solely on the basis of need, without discrimination by nationality, race, religion, or political affiliation.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    accent: "#00a650",
    lightBg: "#e8f7ef",
  },
  {
    number: "02",
    title: "Human Dignity",
    body: "Every person deserves dignity and respect — a principle underpinning all of PAN's interactions regardless of background.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    accent: "#c8780a",
    lightBg: "#fef3e2",
  },
  {
    number: "03",
    title: "Accountability & Transparency",
    body: "Open about activities, finances, and outcomes — rigorous accountability to beneficiaries, donors, and partners.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    accent: "#1a7a4a",
    lightBg: "#d4f0e4",
  },
  {
    number: "04",
    title: "Community Ownership",
    body: "Sustainable change requires communities to drive the process. Programs are co-designed with active participation.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    accent: "#2d6a9f",
    lightBg: "#deeaf8",
  },
  {
    number: "05",
    title: "Collaboration & Partnership",
    body: "Partnerships with communities, governments, UN agencies, NGOs, and development partners to maximize impact.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    accent: "#7b4ea6",
    lightBg: "#f0e8f8",
  },
  {
    number: "06",
    title: "Non-Violence",
    body: "Committed to peaceful approaches in all work — promoting dialogue, negotiation, and reconciliation above all.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    accent: "#c8a600",
    lightBg: "#fdf8dc",
  },
  {
    number: "07",
    title: "Do No Harm",
    body: "Thorough conflict analysis and impact assessments ensure activities never inadvertently harm the communities served.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01" />
      </svg>
    ),
    accent: "#c0392b",
    lightBg: "#fdeaea",
  },
];

function useFadeIn(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function FadeIn({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const { ref, visible } = useFadeIn();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

export default function Values() {
  const [activeValue, setActiveValue] = useState<number | null>(null);

  return (
    <section id="values" className="bg-white overflow-hidden">
      {/* ── INTRO ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 pt-16 pb-10">
        <FadeIn className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#00a650]" />
            <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">What We Stand For</span>
            <div className="h-px w-10 bg-[#00a650]" />
          </div>
          <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold mb-4"
            style={{ fontFamily: "'Georgia', serif" }}>
            Seven Principles. One Purpose.
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed">
            These values are embedded in how Peace Anchor Network hires, designs programs, engages
            communities, and measures success. They are the non-negotiable standards that define us.
          </p>
        </FadeIn>
      </div>

      {/* ── VALUES GRID ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((v, i) => (
            <FadeIn key={v.number} delay={i * 60}
              className={`${i === 6 ? "md:col-span-2 lg:col-span-1" : ""}`}>
              <div
                className="group relative flex flex-col h-full rounded-3xl border border-gray-100 p-7 cursor-pointer
                  hover:border-transparent hover:shadow-xl transition-all duration-300 overflow-hidden"
                style={{ background: activeValue === i ? v.lightBg : "white" }}
                onMouseEnter={() => setActiveValue(i)}
                onMouseLeave={() => setActiveValue(null)}
              >
                {/* Number watermark */}
                <span className="absolute -top-3 -right-1 text-8xl font-black opacity-[0.04] select-none pointer-events-none"
                  style={{ color: v.accent, fontFamily: "'Georgia', serif" }}>
                  {v.number}
                </span>

                {/* Icon + number row */}
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ background: v.lightBg, color: v.accent }}>
                    {v.icon}
                  </div>
                  <span className="text-xs font-black tracking-widest" style={{ color: v.accent }}>
                    {v.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-[#1a3d2b] font-bold text-lg mb-3 leading-snug"
                  style={{ fontFamily: "'Georgia', serif" }}>
                  {v.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{v.body}</p>

                {/* Bottom accent bar */}
                <div className="mt-6 h-1 rounded-full transition-all duration-500 group-hover:w-full w-8"
                  style={{ background: v.accent }} />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* ── COMMITMENT QUOTE ── */}
      <div className="relative overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/police.jpg"
            alt="Team in the field"
            fill className="object-cover object-center" sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#1a3d2b]/85" />
        </div>

        {/* Decorative rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-white/5 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 py-20 lg:py-28 text-center">
          <FadeIn>
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-px w-12 bg-[#fff200]" />
              <span className="text-[#fff200] text-xs font-black uppercase tracking-widest">
                Organizational Commitment
              </span>
              <div className="h-px w-12 bg-[#fff200]" />
            </div>

            {/* Opening quote mark */}
            <div className="text-[#00a650] text-8xl font-serif leading-none mb-2 opacity-40 select-none">"</div>

            <blockquote className="text-white text-lg md:text-xl lg:text-2xl font-light leading-relaxed italic mb-8 max-w-3xl mx-auto"
              style={{ fontFamily: "'Georgia', serif" }}>
              PAN is committed to delivering transparent, accountable, and professional programming
              that puts communities at the centre of every decision — grounded in ethical practice
              and the belief that sustainable peace can only be achieved through community ownership
              and inclusive participation.
            </blockquote>

            <cite className="not-italic">
              <span className="text-[#00a650] font-bold text-sm tracking-widest uppercase">
                Peace Anchor Network
              </span>
            </cite>
          </FadeIn>
        </div>
      </div>

      {/* ── IMAGE GALLERY ROW ── */}
      <div className="grid grid-cols-3 h-48 md:h-64">
        {[
          { src: "/police.jpg", alt: "Community engagement" },
          { src: "/police.jpg", alt: "Field operations" },
          { src: "/police.jpg", alt: "People of Somalia" },
        ].map((img) => (
          <div key={img.alt} className="relative overflow-hidden">
            <Image src={img.src} alt={img.alt} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="33vw" />
          </div>
        ))}
      </div>
    </section>
  );
}