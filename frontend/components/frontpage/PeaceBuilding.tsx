"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const pillars = [
  {
    icon: "🕊️",
    title: "Dialogue Facilitation",
    body: "PAN convenes structured dialogues between conflicting parties, community elders, and security actors — creating safe spaces where grievances are heard and negotiated peacefully.",
  },
  {
    icon: "🤝",
    title: "Reconciliation Programs",
    body: "Traditional and modern reconciliation mechanisms are combined to heal intercommunal wounds, restore trust, and forge durable social contracts between divided groups.",
  },
  {
    icon: "📍",
    title: "Checkpoint & Access Reform",
    body: "PAN works directly at checkpoints to improve civilian treatment, reduce extortion, and facilitate safe humanitarian movement across frontlines and contested zones.",
  },
  {
    icon: "📊",
    title: "Field Evidence Generation",
    body: "Systematic data collection from hard-to-reach areas informs programming for PAN and its partners — ensuring decisions are grounded in real community realities.",
  },
  {
    icon: "🏘️",
    title: "Local Peace Structures",
    body: "Supporting and strengthening existing community-based peace architectures — including clan councils and women's networks — to sustain peace between interventions.",
  },
  {
    icon: "🚶",
    title: "Safe Movement Facilitation",
    body: "Coordinating humanitarian corridors and safe passage routes, enabling displaced people, health workers, and aid convoys to move securely across conflict-affected areas.",
  },
];

function useFade() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return { ref, v };
}
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, v } = useFade();
  return <div ref={ref} className={className} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(22px)", transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms` }}>{children}</div>;
}

export default function Peacebuilding() {
  return (
    <article className="bg-white overflow-hidden">

      {/* ── WHAT WE DO ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <FadeIn>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#00a650]" />
            <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Our Approach</span>
          </div>
          <h2 className="text-[#1a3d2b] text-2xl md:text-3xl lg:text-4xl font-bold leading-snug mb-6"
            style={{ fontFamily: "'Georgia', serif" }}>
            Peace Through Dialogue, Protection Through Presence
          </h2>
          <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
            Peace Anchor Network's peacebuilding programs go beyond statements and seminars. We are present in the most difficult operating environments — negotiating at checkpoints, sitting in clan dialogue circles, and documenting protection violations that the world rarely sees.
          </p>
          <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
            Our model integrates three inseparable dimensions: creating safe spaces for dialogue, facilitating physical access for aid and displaced persons, and generating field evidence that holds all parties to account.
          </p>
          <p className="text-gray-600 text-[15px] leading-relaxed">
            We operate with strict neutrality — accepted by communities, security actors, and armed groups alike — because our commitment is to people, not politics.
          </p>
        </FadeIn>

        {/* Stacked images */}
        <FadeIn delay={100} className="relative">
          <div className="relative w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-xl">
            <Image src="/police.jpg"
              alt="Field peacebuilders" fill className="object-cover object-center" sizes="(max-width:1024px) 100vw, 50vw" />
          </div>
          <div className="absolute -bottom-8 -left-4 w-44 h-44 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
            <Image src="/police.jpg"
              alt="Humanitarian workers" fill className="object-cover" sizes="180px" />
          </div>
          <div className="absolute top-6 -right-4 bg-[#fff200] text-[#1a3d2b] rounded-2xl px-4 py-3 shadow-lg text-center">
            <p className="text-2xl font-black leading-none">28+</p>
            <p className="text-xs font-bold mt-0.5">Years of<br />Experience</p>
          </div>
        </FadeIn>
      </div>

      {/* ── PILLARS GRID ── */}
      <div className="bg-[#f7faf8]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
          <FadeIn className="text-center mb-12">
            <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: "'Georgia', serif" }}>
              How We Build Peace
            </h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">Six integrated pillars that together form a comprehensive peacebuilding architecture.</p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <FadeIn key={p.title} delay={i * 70}>
                <div className="group bg-white rounded-3xl p-7 border border-gray-100 hover:border-[#00a650]/30 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  <div className="text-3xl mb-4">{p.icon}</div>
                  <h3 className="text-[#1a3d2b] font-bold text-lg mb-3" style={{ fontFamily: "'Georgia', serif" }}>{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{p.body}</p>
                  <div className="mt-5 h-1 w-8 rounded-full bg-[#00a650] group-hover:w-full transition-all duration-500" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* ── WIDE IMAGE QUOTE ── */}
      <div className="relative w-full h-64 md:h-80 overflow-hidden">
        <Image src="/police.jpg"
          alt="Aid workers in Somalia" fill className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-[#1a3d2b]/75 flex flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="text-white text-xl md:text-3xl font-bold max-w-2xl leading-snug" style={{ fontFamily: "'Georgia', serif" }}>
            "Peace is not built in conference rooms. It is built in communities."
          </p>
          <div className="flex items-center gap-2">
            <div className="h-px w-10 bg-[#fff200]" />
            <span className="text-[#fff200] text-xs font-bold tracking-widest uppercase">Peace Anchor Network Field Principle</span>
            <div className="h-px w-10 bg-[#fff200]" />
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="max-w-3xl mx-auto px-5 py-16 text-center">
        <FadeIn>
          <h3 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "'Georgia', serif" }}>
            Support Peacebuilding in Somalia
          </h3>
          <p className="text-gray-500 text-sm mb-8 max-w-lg mx-auto">
            Your partnership — financial or operational — directly funds dialogue sessions, checkpoint reform, and protection monitoring in Somalia's most fragile communities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/donate" className="inline-flex items-center gap-2 bg-[#00a650] hover:bg-[#008c44] text-white font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-200 shadow-md">
              Donate to This Program
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-[#1a3d2b] text-[#1a3d2b] hover:bg-[#1a3d2b] hover:text-white font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-200">
              Partner With Us
            </Link>
          </div>
        </FadeIn>
      </div>
    </article>
  );
}