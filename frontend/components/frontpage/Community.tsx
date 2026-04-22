"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const programs = [
  {
    emoji: "🌾",
    title: "Livelihood & Food Security",
    body: "Supporting community-led agricultural initiatives, vocational training, and income diversification to reduce economic vulnerabilities that fuel conflict.",
    color: "#1a7a4a",
    bg: "#d4f0e4",
  },
  {
    emoji: "💧",
    title: "WASH & Basic Services",
    body: "Restoring access to clean water, sanitation, and hygiene infrastructure in underserved areas — the foundation of healthy, functioning communities.",
    color: "#2d6a9f",
    bg: "#deeaf8",
  },
  {
    emoji: "🏥",
    title: "Health & Psychosocial Support",
    body: "Mobile health outreach, maternal care support, and trauma-informed psychosocial programs for communities affected by prolonged conflict.",
    color: "#c0392b",
    bg: "#fdeaea",
  },
  {
    emoji: "📚",
    title: "Education & Capacity Building",
    body: "Restoring learning environments, training community educators, and building local capacity to sustain service delivery independently.",
    color: "#c8a600",
    bg: "#fdf8dc",
  },
  {
    emoji: "🛡️",
    title: "Civilian Protection",
    body: "Community-based protection networks, safety monitoring, and rapid response mechanisms that keep vulnerable populations safe in volatile areas.",
    color: "#7b4ea6",
    bg: "#f0e8f8",
  },
  {
    emoji: "📡",
    title: "Information & Communication",
    body: "Reliable, verified information networks that counter rumour and misinformation — keeping communities informed and connected during crises.",
    color: "#00a650",
    bg: "#e8f7ef",
  },
];

const principles = [
  { label: "Co-design with communities", icon: "✦" },
  { label: "Long-term presence, not fly-in visits", icon: "✦" },
  { label: "Local staff & leadership", icon: "✦" },
  { label: "Exit strategies that leave capacity", icon: "✦" },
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

export default function Community() {
  return (
    <article className="bg-white overflow-hidden">

      {/* ── INTRO SECTION ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-[#00a650]" />
              <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Our Philosophy</span>
            </div>
            <h2 className="text-[#1a3d2b] text-2xl md:text-3xl lg:text-4xl font-bold leading-snug mb-6"
              style={{ fontFamily: "'Georgia', serif" }}>
              Resilience Built From Within, Not Imposed From Outside
            </h2>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
              PAN believes that the most durable resilience is the kind communities build for themselves. Our role is to provide the tools, resources, and technical expertise — but the vision, leadership, and ownership always belong to the communities we serve.
            </p>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
              In Somalia's complex and fragile environment, resilience is not just about surviving crises — it is about building the social capital, local institutions, and service systems that make communities less vulnerable to future shocks.
            </p>
            <p className="text-gray-600 text-[15px] leading-relaxed">
              From restoring water points to rebuilding schools, from trauma healing to vocational skills — PAN's resilience programs treat every dimension of community wellbeing as interconnected.
            </p>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {principles.map((p) => (
                <div key={p.label} className="flex items-center gap-2.5 bg-[#f0faf5] border border-[#c3e8d4] rounded-xl px-4 py-3">
                  <span className="text-[#00a650] font-black text-xs">{p.icon}</span>
                  <span className="text-[#1a3d2b] text-sm font-semibold">{p.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Photo mosaic */}
        <FadeIn delay={80} className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-4">
            <div className="relative h-52 rounded-2xl overflow-hidden shadow-md">
              <Image src="/police.jpg"
                alt="Community aid" fill className="object-cover" sizes="25vw" />
            </div>
            <div className="relative h-36 rounded-2xl overflow-hidden shadow-md">
              <Image src="/police.jpg"
                alt="Water access" fill className="object-cover" sizes="25vw" />
            </div>
          </div>
          <div className="flex flex-col gap-4 mt-8">
            <div className="relative h-36 rounded-2xl overflow-hidden shadow-md">
              <Image src="/police.jpg"
                alt="Education" fill className="object-cover" sizes="25vw" />
            </div>
            <div className="relative h-52 rounded-2xl overflow-hidden shadow-md">
              <Image src="/police.jpg"
                alt="Community gathering" fill className="object-cover" sizes="25vw" />
            </div>
          </div>
        </FadeIn>
      </div>

      {/* ── PROGRAMS ── */}
      <div className="bg-[#f7faf8]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
          <FadeIn className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#00a650]" />
              <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Program Areas</span>
              <div className="h-px w-10 bg-[#00a650]" />
            </div>
            <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold" style={{ fontFamily: "'Georgia', serif" }}>
              Six Pillars of Community Resilience
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((p, i) => (
              <FadeIn key={p.title} delay={i * 65}>
                <div className="group bg-white rounded-3xl p-7 border border-gray-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col"
                  onMouseEnter={(e) => (e.currentTarget.style.background = p.bg)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "")}>
                  <div className="text-4xl mb-5">{p.emoji}</div>
                  <h3 className="text-[#1a3d2b] font-bold text-lg mb-3" style={{ fontFamily: "'Georgia', serif" }}>{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{p.body}</p>
                  <div className="mt-5 h-1 w-8 rounded-full transition-all duration-500 group-hover:w-full" style={{ background: p.color }} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}