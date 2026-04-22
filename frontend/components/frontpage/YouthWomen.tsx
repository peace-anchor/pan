"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const programs = [
  {
    tag: "Youth",
    emoji: "🎓",
    title: "Education & Skills Training",
    body: "Vocational training, digital literacy, and livelihood skills programs that equip young Somalis with the tools to build economic independence and resist radicalisation.",
    color: "#00a650",
    bg: "#e8f7ef",
  },
  {
    tag: "Women",
    emoji: "⚖️",
    title: "Women in Peacebuilding",
    body: "Structured inclusion of women in local peace committees, dialogue processes, and governance structures — because no sustainable peace is built without women at the table.",
    color: "#c8780a",
    bg: "#fef3e2",
  },
  {
    tag: "Youth",
    emoji: "🕊️",
    title: "Youth Peace Ambassadors",
    body: "Training young leaders as community peace ambassadors who facilitate peer dialogues, mediate local disputes, and model non-violent conflict resolution.",
    color: "#2d6a9f",
    bg: "#deeaf8",
  },
  {
    tag: "Women",
    emoji: "🏥",
    title: "Women's Health & Protection",
    body: "Safe spaces, psychosocial support, GBV response services, and maternal health programming that protects and restores dignity for women in crisis-affected areas.",
    color: "#c0392b",
    bg: "#fdeaea",
  },
  {
    tag: "Youth",
    emoji: "📢",
    title: "Youth Civic Engagement",
    body: "Platforms for young people to participate in community governance, advocate for their rights, and engage constructively with security and political actors.",
    color: "#7b4ea6",
    bg: "#f0e8f8",
  },
  {
    tag: "Women",
    emoji: "💼",
    title: "Women's Economic Empowerment",
    body: "Savings groups, micro-enterprise support, and market access programs that build women's economic agency and reduce dependency in post-conflict settings.",
    color: "#1a7a4a",
    bg: "#d4f0e4",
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

export default function YouthWomen() {
  const [filter, setFilter] = useState<"All" | "Youth" | "Women">("All");
  const filtered = filter === "All" ? programs : programs.filter((p) => p.tag === filter);

  return (
    <article className="bg-white overflow-hidden">

      {/* ── NARRATIVE ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* Images */}
        <FadeIn delay={80} className="relative order-2 lg:order-1">
          <div className="relative w-full h-80 rounded-3xl overflow-hidden shadow-xl">
            <Image src="/police.jpg"
              alt="Women in leadership" fill className="object-cover object-top" sizes="(max-width:1024px) 100vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a3d2b]/40 to-transparent" />
          </div>
          <div className="absolute -bottom-8 -right-4 w-44 h-44 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
            <Image src="/police.jpg"
              alt="Youth program" fill className="object-cover" sizes="180px" />
          </div>
          {/* Accent badge */}
          <div className="absolute top-6 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-gray-100">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#00a650]" />
              <span className="text-xs font-black text-[#00a650] uppercase tracking-wider">Active Programs</span>
            </div>
            <p className="text-2xl font-black text-[#1a3d2b]">24+</p>
            <p className="text-xs text-gray-500">Across Somalia</p>
          </div>
        </FadeIn>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-[#00a650]" />
              <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Why It Matters</span>
            </div>
            <h2 className="text-[#1a3d2b] text-2xl md:text-3xl lg:text-4xl font-bold leading-snug mb-6"
              style={{ fontFamily: "'Georgia', serif" }}>
              Those Most Affected by Conflict Must Lead Its Resolution
            </h2>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
              In Somalia, young people make up over 70% of the population — and women bear a disproportionate burden of conflict's consequences. Yet both groups are systematically excluded from the decisions that shape their futures.
            </p>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
              PAN rejects this exclusion. Our youth and women programs are not add-ons — they are central to our peacebuilding strategy, because we know that peace built without the active agency of women and youth is not sustainable.
            </p>
            <p className="text-gray-600 text-[15px] leading-relaxed">
              From training female peace mediators to funding youth-led dialogue, every program is designed to shift power towards those who have the most at stake in a peaceful Somalia.
            </p>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="flex flex-col gap-3 mt-8">
              {[
                "Women included in all peace committee structures",
                "Youth-led programming, not youth-targeted programming",
                "Safe spaces for women experiencing gender-based violence",
                "Long-term mentorship, not one-off workshops",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#e8f7ef] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-[#00a650]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-600 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* ── PROGRAMS ── */}
      <div className="bg-[#f7faf8]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
          <FadeIn className="text-center mb-10">
            <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold mb-5" style={{ fontFamily: "'Georgia', serif" }}>
              Our Programs
            </h2>
            {/* Filter tabs */}
            <div className="inline-flex bg-white border border-gray-200 rounded-full p-1 gap-1 shadow-sm">
              {(["All", "Youth", "Women"] as const).map((tab) => (
                <button key={tab} onClick={() => setFilter(tab)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 ${filter === tab
                    ? "bg-[#00a650] text-white shadow-sm"
                    : "text-gray-500 hover:text-[#1a3d2b]"}`}>
                  {tab}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <FadeIn key={p.title} delay={i * 65}>
                <div className="group bg-white rounded-3xl p-7 border border-gray-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col"
                  onMouseEnter={(e) => (e.currentTarget.style.background = p.bg)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "")}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-3xl">{p.emoji}</div>
                    <span className="text-xs font-black px-2.5 py-1 rounded-full" style={{ background: p.bg, color: p.color }}>{p.tag}</span>
                  </div>
                  <h3 className="text-[#1a3d2b] font-bold text-lg mb-3" style={{ fontFamily: "'Georgia', serif" }}>{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{p.body}</p>
                  <div className="mt-5 h-1 w-8 rounded-full transition-all duration-500 group-hover:w-full" style={{ background: p.color }} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* ── IMAGE PAIR ── */}
      <div className="grid grid-cols-2 h-56 md:h-72">
        <div className="relative overflow-hidden">
          <Image src="/police.jpg"
            alt="Women dialogue" fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="50vw" />
          <div className="absolute inset-0 bg-[#1a3d2b]/40 flex items-end p-6">
            <span className="text-white font-bold text-sm" style={{ fontFamily: "'Georgia', serif" }}>Women Leading Dialogue</span>
          </div>
        </div>
        <div className="relative overflow-hidden">
          <Image src="/police.jpg"
            alt="Youth program" fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="50vw" />
          <div className="absolute inset-0 bg-[#1a3d2b]/40 flex items-end p-6">
            <span className="text-white font-bold text-sm" style={{ fontFamily: "'Georgia', serif" }}>Youth Building Somalia</span>
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="max-w-3xl mx-auto px-5 py-16 text-center">
        <FadeIn>
          <h3 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "'Georgia', serif" }}>
            Invest in Somalia's Youth and Women
          </h3>
          <p className="text-gray-500 text-sm mb-8 max-w-lg mx-auto">
            Support transformative programs that put the future of Somalia in the hands of those who have the most to gain from peace.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/donate" className="inline-flex items-center gap-2 bg-[#00a650] hover:bg-[#008c44] text-white font-bold text-sm px-7 py-3.5 rounded-full transition-all shadow-md">
              Donate Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-[#1a3d2b] text-[#1a3d2b] hover:bg-[#1a3d2b] hover:text-white font-bold text-sm px-7 py-3.5 rounded-full transition-all">
              Partner With Us
            </Link>
          </div>
        </FadeIn>
      </div>
    </article>
  );
}