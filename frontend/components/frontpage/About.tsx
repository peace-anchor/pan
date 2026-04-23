"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const approaches = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Community-Centered",
    body: "Programs designed with active community participation, ensuring relevance and local ownership at every stage.",
    color: "#00a650",
    bg: "#e8f7ef",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Conflict-Sensitive",
    body: "All interventions are assessed for potential conflict impacts. PAN ensures activities do no harm.",
    color: "#1a7a4a",
    bg: "#d4f0e4",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Data-Driven",
    body: "Field data collection and analysis inform programming decisions and resource allocation.",
    color: "#c8a600",
    bg: "#fdf8dc",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "Adaptive",
    body: "Methods are continuously adapted to dynamic, high-risk environments for safe, effective delivery.",
    color: "#2d6a9f",
    bg: "#deeaf8",
  },
];

const values = [
  { label: "Neutrality", icon: "⚖️" },
  { label: "Accountability", icon: "📋" },
  { label: "Do No Harm", icon: "🕊️" },
  { label: "Inclusivity", icon: "🤝" },
];

// Simple fade-in-up hook
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useFadeIn();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-white overflow-hidden">

      {/* ── WHO WE ARE ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Images */}
        <FadeIn className="relative">
          {/* Main image */}
          <div className="relative w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-xl">
            <Image
              src="/community.jpg"
              alt="Community meeting"
              fill
              className="object-cover object-center"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a3d2b]/40 to-transparent" />
          </div>

          {/* Overlapping second image */}
          <div className="absolute -bottom-8 -right-4 md:right-0 w-44 h-44 md:w-52 md:h-52 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src="/police.jpg"
              alt="Field operations"
              fill
              className="object-cover object-center"
              sizes="220px"
            />
          </div>

          {/* Stats chip */}
          <div className="absolute top-6 -right-4 md:right-0 bg-[#00a650] text-white rounded-2xl px-5 py-4 shadow-lg text-center">
            <p className="text-3xl font-black leading-none">18+</p>
            <p className="text-xs font-semibold opacity-90 mt-0.5 leading-tight">Regions<br/>Reached</p>
          </div>
        </FadeIn>

        {/* Text */}
        <div className="pt-10 lg:pt-0">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-0.5 w-10 bg-[#00a650]" />
              <span className="text-[#00a650] text-xs font-bold uppercase tracking-widest">Our Story</span>
            </div>
            <h3
              className="text-[#1a3d2b] text-2xl md:text-3xl font-bold leading-snug mb-5"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Nationally Rooted, Field-Proven, Community-Led
            </h3>
          </FadeIn>

          <FadeIn delay={100}>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
              Peace Anchor Network (PAN) is a nationally rooted NGO operating across Somalia with a
              mandate to promote peace, protect civilians, and enhance humanitarian access, particularly
              in hard-to-reach and underserved areas.
            </p>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
              At the core of PAN's approach is the integration of dialogue-driven peacebuilding with
              field-based interventions: facilitating safe movement, improving checkpoint systems, and
              addressing structural barriers that hinder access to essential services.
            </p>
            <p className="text-gray-600 text-[15px] leading-relaxed">
              PAN generates field evidence that informs programming for partners, while community
              engagement ensures local ownership at every stage. Guided by neutrality, accountability,
              and Do No Harm, PAN delivers sustainable, inclusive interventions contributing to
              long-term peace in Somalia.
            </p>
          </FadeIn>

          {/* Values pills */}
          <FadeIn delay={200}>
            <div className="flex flex-wrap gap-2 mt-7">
              {values.map((v) => (
                <span
                  key={v.label}
                  className="flex items-center gap-1.5 bg-[#f0faf5] border border-[#c3e8d4] text-[#1a7a4a] text-xs font-semibold px-3 py-1.5 rounded-full"
                >
                  <span>{v.icon}</span> {v.label}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── VISION & MISSION ── */}
      <div className="bg-[#1a3d2b] relative overflow-hidden" >
        {/* Decorative circles */}
        <div className="absolute -left-20 -top-20 w-72 h-72 rounded-full bg-[#00a650]/15 pointer-events-none" />
        <div className="absolute -right-16 bottom-0 w-60 h-60 rounded-full bg-[#fff200]/8 pointer-events-none" />
        <div className="absolute right-1/3 top-1/2 w-32 h-32 rounded-full bg-[#00a650]/10 pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

          {/* Vision */}
          <FadeIn>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-10 h-full hover:bg-white/8 transition-colors duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#fff200] flex items-center justify-center mb-6 shadow-md">
                <svg className="w-6 h-6 text-[#1a3d2b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[#fff200] text-xs font-black uppercase tracking-widest">Our Vision</span>
                <div className="flex-1 h-px bg-white/15" />
              </div>
              <h4
                className="text-white text-xl lg:text-2xl font-bold leading-snug mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                A Peaceful, Secure, and Accessible Somalia
              </h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Where civilians are protected, communities and security actors trust one another,
                and all people can move freely without fear.
              </p>
            </div>
          </FadeIn>

          {/* Mission */}
          <FadeIn delay={120}>
            <div className="bg-[#00a650]/20 border border-[#00a650]/30 rounded-3xl p-8 lg:p-10 h-full hover:bg-[#00a650]/25 transition-colors duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#00a650] flex items-center justify-center mb-6 shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                </svg>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Our Mission</span>
                <div className="flex-1 h-px bg-white/15" />
              </div>
              <h4
                className="text-white text-xl lg:text-2xl font-bold leading-snug mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Sustainable Peace & Civilian Protection
              </h4>
              <p className="text-white/70 text-sm leading-relaxed">
                To promote sustainable peace, strengthen civilian protection, and enhance safe
                humanitarian access by delivering services in hard-to-reach areas and building
                trust between communities and security actors.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── IMPLEMENTATION APPROACH ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24">

        <FadeIn className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-[#00a650]" />
            <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">How We Work</span>
            <div className="h-px w-12 bg-[#00a650]" />
          </div>
          <h3
            className="text-[#1a3d2b] text-2xl md:text-3xl lg:text-4xl font-bold"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Our Implementation Approach
          </h3>
          <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">
            Four pillars that guide every program, every intervention, every community we serve.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {approaches.map((item, i) => (
            <FadeIn key={item.title} delay={i * 80}>
              <div className="group flex flex-col p-7 rounded-3xl border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300 h-full"
                style={{ "--hover-bg": item.bg } as React.CSSProperties}
                onMouseEnter={(e) => (e.currentTarget.style.background = item.bg)}
                onMouseLeave={(e) => (e.currentTarget.style.background = "")}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: item.bg, color: item.color }}
                >
                  {item.icon}
                </div>
                <h5
                  className="text-[#1a3d2b] font-bold text-lg mb-3"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {item.title}
                </h5>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{item.body}</p>
                <div
                  className="mt-5 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-full"
                  style={{ background: item.color }}
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}