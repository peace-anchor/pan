"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const stages = [
  {
    step: "01",
    title: "Conflict Analysis",
    body: "Rigorous mapping of conflict dynamics, actors, triggers, and local capacities for peace — ensuring interventions are built on evidence, not assumptions.",
    icon: "🔍",
  },
  {
    step: "02",
    title: "Stakeholder Engagement",
    body: "Identifying and engaging all parties to the conflict — community leaders, clan elders, women's groups, youth, security actors, and diaspora — to build a broad peace coalition.",
    icon: "🤝",
  },
  {
    step: "03",
    title: "Facilitated Dialogue",
    body: "Structured, neutral, and culturally grounded dialogue sessions where all parties can voice grievances, explore shared interests, and negotiate solutions.",
    icon: "💬",
  },
  {
    step: "04",
    title: "Agreement & Commitment",
    body: "Documenting and witnessing peace agreements, ceasefires, and reconciliation declarations — with accountability mechanisms built in from the start.",
    icon: "📜",
  },
  {
    step: "05",
    title: "Follow-Through & Monitoring",
    body: "Post-agreement monitoring, continued presence, and adaptive support to ensure commitments hold and emerging tensions are addressed before they escalate.",
    icon: "📡",
  },
];

const mechanisms = [
  {
    icon: "🏛️",
    title: "Traditional Reconciliation (Xeer)",
    body: "Integrating Somalia's indigenous conflict resolution traditions — including xeer customary law — with contemporary mediation practice for culturally grounded solutions.",
    color: "#1a7a4a",
    bg: "#d4f0e4",
  },
  {
    icon: "🌐",
    title: "Inter-Clan Mediation",
    body: "Neutral mediation between clans and sub-clans in land disputes, resource conflicts, and historical grievances — with equal representation and voice for all parties.",
    color: "#2d6a9f",
    bg: "#deeaf8",
  },
  {
    icon: "🛡️",
    title: "Security Sector Dialogue",
    body: "Building structured trust between communities and security actors through joint dialogue, rights training, and complaint mechanisms that protect civilian dignity.",
    color: "#7b4ea6",
    bg: "#f0e8f8",
  },
  {
    icon: "📍",
    title: "Local Peace Committees",
    body: "Establishing and strengthening permanent, representative local peace committees that provide ongoing conflict management capacity within communities.",
    color: "#00a650",
    bg: "#e8f7ef",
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

export default function Conflict() {
  return (
    <article className="bg-white overflow-hidden">
      {/* ── PHILOSOPHY ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-[#00a650]" />
              <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Our Philosophy</span>
            </div>
            <h2 className="text-[#1a3d2b] text-2xl md:text-3xl lg:text-4xl font-bold leading-snug mb-6"
              style={{ fontFamily: "'Georgia', serif" }}>
              Conflict Ends When People Feel Heard, Not Just Managed
            </h2>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
              PAN's conflict resolution work is grounded in the conviction that lasting resolution cannot be imposed — it must emerge from within communities themselves. External mediators can facilitate, but only communities can resolve.
            </p>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
              Somalia's conflicts are complex, layered, and deeply historical. PAN approaches each one with rigorous analysis, deep local knowledge, and the cultural fluency to navigate clan dynamics, religious dimensions, and political interests simultaneously.
            </p>
            <p className="text-gray-600 text-[15px] leading-relaxed">
              Our mediators are trusted across factional lines — because they operate with complete neutrality, are accountable to no political agenda, and have built relationships with communities over years of consistent presence.
            </p>
          </FadeIn>
        </div>

        {/* Photos */}
        <FadeIn delay={100} className="relative">
          <div className="relative w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-xl">
            <Image src="/police.jpg"
              alt="Mediation session" fill className="object-cover object-center" sizes="(max-width:1024px) 100vw, 50vw" />
          </div>
          <div className="absolute -bottom-8 -left-4 w-44 h-44 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
            <Image src="/police.jpg"
              alt="Field mediators" fill className="object-cover" sizes="180px" />
          </div>
          <div className="absolute top-6 -right-4 bg-white rounded-2xl px-5 py-4 shadow-xl border border-gray-100 text-center">
            <p className="text-3xl font-black text-[#00a650]" style={{ fontFamily: "'Georgia', serif" }}>95%</p>
            <p className="text-xs font-semibold text-gray-500 mt-0.5 leading-tight">Agreement<br/>Hold Rate</p>
          </div>
        </FadeIn>
      </div>

      {/* ── PROCESS STEPS ── */}
      <div className="bg-[#f7faf8]">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
          <FadeIn className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#00a650]" />
              <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Our Process</span>
              <div className="h-px w-10 bg-[#00a650]" />
            </div>
            <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold" style={{ fontFamily: "'Georgia', serif" }}>
              A Proven Five-Stage Methodology
            </h2>
          </FadeIn>

          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-[#00a650] via-[#00a650]/40 to-transparent hidden md:block" />

            <div className="flex flex-col gap-6">
              {stages.map((s, i) => (
                <FadeIn key={s.step} delay={i * 80}>
                  <div className="flex gap-6 md:gap-8 items-start group">
                    {/* Step bubble */}
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white border-2 border-[#00a650]/30 flex flex-col items-center justify-center shadow-sm group-hover:bg-[#00a650] group-hover:border-[#00a650] transition-all duration-300 z-10">
                      <span className="text-xl">{s.icon}</span>
                      <span className="text-[8px] font-black text-[#00a650] group-hover:text-white tracking-wider transition-colors">{s.step}</span>
                    </div>
                    {/* Content */}
                    <div className="bg-white rounded-2xl px-6 py-5 border border-gray-100 flex-1 shadow-sm group-hover:shadow-md group-hover:border-[#00a650]/20 transition-all duration-300">
                      <h3 className="text-[#1a3d2b] font-bold text-lg mb-2" style={{ fontFamily: "'Georgia', serif" }}>{s.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{s.body}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── MECHANISMS ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
        <FadeIn className="text-center mb-12">
          <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold" style={{ fontFamily: "'Georgia', serif" }}>
            Resolution Mechanisms
          </h2>
          <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">
            Tailored tools that blend traditional wisdom with modern mediation practice.
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {mechanisms.map((m, i) => (
            <FadeIn key={m.title} delay={i * 70}>
              <div className="group flex gap-5 p-7 rounded-3xl border border-gray-100 hover:shadow-xl hover:border-transparent transition-all duration-300"
                onMouseEnter={(e) => (e.currentTarget.style.background = m.bg)}
                onMouseLeave={(e) => (e.currentTarget.style.background = "")}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: m.bg }}>
                  {m.icon}
                </div>
                <div>
                  <h3 className="text-[#1a3d2b] font-bold text-lg mb-2" style={{ fontFamily: "'Georgia', serif" }}>{m.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{m.body}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* ── QUOTE IMAGE ── */}
      <div className="relative w-full h-64 md:h-80 overflow-hidden">
        <Image src="/police.jpg"
          alt="Somalia horizon" fill className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-[#1a3d2b]/78 flex flex-col items-center justify-center px-6 text-center gap-5">
          <p className="text-white text-xl md:text-3xl font-bold max-w-2xl" style={{ fontFamily: "'Georgia', serif" }}>
            "We don't choose sides. We choose peace — and we stay until it holds."
          </p>
          <div className="flex items-center gap-2">
            <div className="h-px w-10 bg-[#fff200]" />
            <span className="text-[#fff200] text-xs font-bold tracking-widest uppercase">PAN Mediator Principle</span>
            <div className="h-px w-10 bg-[#fff200]" />
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="max-w-3xl mx-auto px-5 py-16 text-center">
        <FadeIn>
          <h3 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "'Georgia', serif" }}>
            Support Conflict Resolution in Somalia
          </h3>
          <p className="text-gray-500 text-sm mb-8 max-w-lg mx-auto">
            Fund the mediators, peace committees, and dialogue processes keeping Somalia's communities from the edge of violence.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/donate" className="inline-flex items-center gap-2 bg-[#00a650] hover:bg-[#008c44] text-white font-bold text-sm px-7 py-3.5 rounded-full transition-all shadow-md">
              Donate to This Program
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