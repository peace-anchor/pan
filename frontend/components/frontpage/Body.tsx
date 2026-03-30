"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";


const TICKER_ITEMS = [
  "3.8 million people internally displaced across Somalia",
  "Over 70% of conflict-affected communities lack reliable road access",
  "1 in 3 Somali children faces acute malnutrition",
  "Landmine contamination affects 13 of 18 regions in Somalia",
  "Only 26% of the population has access to basic health services",
  "Checkpoint incidents account for 40% of civilian protection violations",
  "Less than 15% of hard-to-reach communities receive consistent humanitarian aid",
  "Somalia ranks among the world's most protracted displacement crises — 30+ years",
];

const REALITIES = [
  {
    id: "movement",
    label: "Freedom of Movement",
    headline: "A Journey That Should Take Two Hours, Takes Two Days",
    location: "Bay Region, South-Central Somalia",
    body: "Families fleeing drought and violence face a gauntlet of checkpoints, unofficial tolls, and unmarked hazard zones. What is a two-hour route in normal conditions stretches into a multi-day ordeal. Elderly, pregnant women, and children bear the heaviest cost. Movement is not merely inconvenient — it is life-threatening.",
    figure: "47",
    figureLabel: "checkpoints recorded on a single major corridor in Bay Region",
    accent: "Movement",
  },
  {
    id: "access",
    label: "Humanitarian Access",
    headline: "Aid Reaches the Town. The Village Twelve Kilometres Away Gets Nothing.",
    location: "Hiraan Region, Central Somalia",
    body: "Humanitarian convoys reach district capitals. But in the villages beyond the tarmac where roads wash out, where armed groups control movement, where no organization has a field presence — families wait. They have waited for years. This is the gap PAN was built to close.",
    figure: "60%",
    figureLabel: "of Somalia's most vulnerable communities remain outside regular aid delivery",
    accent: "Access",
  },
  {
    id: "trust",
    label: "Community & Security",
    headline: "The Soldier at the Gate Is Feared. He Should Be Trusted.",
    location: "Galmudug State",
    body: "When security forces lack training in civilian protection, every checkpoint becomes a source of fear rather than safety. Communities disengage. Information stops flowing. Early warning systems collapse. Trust between the people and the institutions meant to protect them is not a soft concept — it is a precondition for everything else.",
    figure: "1 in 4",
    figureLabel: "Somalis report avoiding security personnel out of fear of mistreatment",
    accent: "Trust",
  },
];

const REGIONS = [
  { name: "Banaadir", zone: "South", priority: "High", note: "Urban displacement & protection" },
  { name: "Bay", zone: "South-Central", priority: "Critical", note: "Checkpoint & access barriers" },
  { name: "Bakool", zone: "South-Central", priority: "Critical", note: "Hard-to-reach communities" },
  { name: "Hiraan", zone: "Central", priority: "High", note: "IDP population & movement" },
  { name: "Galgaduud", zone: "Central", priority: "High", note: "Conflict & drought intersection" },
  { name: "Galmudug", zone: "Central", priority: "High", note: "Trust-building & security" },
  { name: "Mudug", zone: "Central", priority: "Medium", note: "Peacebuilding dialogues" },
  { name: "Nugaal", zone: "North-East", priority: "Medium", note: "Mine action & risk education" },
  { name: "Bari", zone: "North-East", priority: "Medium", note: "Humanitarian access" },
  { name: "Togdheer", zone: "North", priority: "Medium", note: "Community engagement" },
  { name: "Woqooyi Galbeed", zone: "North", priority: "Medium", note: "Capacity building" },
  { name: "Lower Shabelle", zone: "South", priority: "Critical", note: "Civilian protection" },
  { name: "Middle Shabelle", zone: "South", priority: "High", note: "Displacement & access" },
  { name: "Lower Juba", zone: "South", priority: "Critical", note: "Hard-to-reach & UXO" },
  { name: "Middle Juba", zone: "South", priority: "High", note: "Dialogue & mediation" },
];

const PRIORITY_STYLE: Record<string, string> = {
  Critical: "bg-red-50 border border-red-200 text-red-700",
  High: "bg-amber-50 border border-amber-200 text-amber-700",
  Medium: "bg-gray-100 border border-gray-200 text-gray-600",
};

const MAP_DOTS = [
  { cx: 175, cy: 90, p: "Critical" }, { cx: 140, cy: 140, p: "Critical" },
  { cx: 155, cy: 195, p: "High" }, { cx: 185, cy: 165, p: "High" },
  { cx: 200, cy: 220, p: "Medium" }, { cx: 165, cy: 255, p: "Critical" },
  { cx: 135, cy: 290, p: "Critical" }, { cx: 215, cy: 120, p: "High" },
  { cx: 240, cy: 90, p: "Medium" }, { cx: 250, cy: 140, p: "Medium" },
  { cx: 120, cy: 230, p: "High" }, { cx: 155, cy: 320, p: "High" },
  { cx: 190, cy: 300, p: "High" }, { cx: 145, cy: 60, p: "Medium" },
  { cx: 100, cy: 175, p: "Medium" },
];

const DOT_COLORS: Record<string, string> = {
  Critical: "#ef4444",
  High: "#f59e0b",
  Medium: "#6b7280",
};

function SituationTicker() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % TICKER_ITEMS.length);
        setVisible(true);
      }, 380);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-stretch">
          <div className="bg-[#09145c] px-5 py-3.5 flex items-center gap-2 flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            <span className="text-white text-[9px] font-black tracking-[0.3em] uppercase whitespace-nowrap">
              Somalia Context
            </span>
          </div>
          <div className="flex-1 overflow-hidden flex items-center px-6 py-3.5">
            <p
              className="text-[#09145c] text-[12px] font-semibold transition-all duration-300"
              style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(-6px)" }}
            >
              {TICKER_ITEMS[index]}
            </p>
          </div>
          <div className="hidden sm:flex items-center px-5 py-3.5 border-l border-gray-100 flex-shrink-0 gap-1.5">
            {TICKER_ITEMS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setIndex(i); setVisible(true); }}
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${i === index ? "bg-[#09145c]" : "bg-gray-200 hover:bg-gray-400"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      {children}
    </div>
  );
}

export default function Body() {
  const [activeReality, setActiveReality] = useState(REALITIES[0].id);
  const [activeZone, setActiveZone] = useState("All");

  const current = REALITIES.find((r) => r.id === activeReality)!;
  const zones = ["All", ...Array.from(new Set(REGIONS.map((r) => r.zone)))];
  const filteredRegions = activeZone === "All" ? REGIONS : REGIONS.filter((r) => r.zone === activeZone);

  return (
    <div className="w-full bg-white">

      {/* ── ACT 1: TICKER ── */}
      <SituationTicker />

      {/* ── ACT 2: GROUND REALITIES ── */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-16">
          <FadeIn>
            <div className="flex items-start gap-4 mb-10">
              <div className="w-1 h-14 bg-[#09145c] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-black tracking-[0.42em] uppercase text-[#09145c] mb-1">Why We Exist</p>
                <h2
                  className="text-[#09145c] text-2xl md:text-[1.9rem] font-extrabold leading-tight max-w-xl"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  The gaps no one else is closing
                </h2>
              </div>
            </div>
          </FadeIn>

          {/* Tab nav */}
          <div className="flex border-t border-gray-200 overflow-x-auto scrollbar-hide">
            {REALITIES.map((r) => (
              <button
                key={r.id}
                onClick={() => setActiveReality(r.id)}
                className={`flex-shrink-0 px-6 py-4 text-[11px] font-black uppercase tracking-[0.16em] border-b-[3px] transition-all duration-200 whitespace-nowrap ${
                  activeReality === r.id
                    ? "border-[#09145c] text-[#09145c] bg-[#09145c]/[0.025]"
                    : "border-transparent text-gray-400 hover:text-[#09145c] hover:border-gray-200"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Panel */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-[1fr_380px]">

            {/* Story */}
            <div className="py-12 lg:pr-14 lg:border-r border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.22em]">{current.location}</span>
              </div>

              <h3
                className="text-[#09145c] text-2xl sm:text-[1.65rem] font-extrabold leading-[1.2] mb-7"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                {current.headline}
              </h3>

              <p
                className="text-gray-600 text-[15px] leading-[1.95] mb-8"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                {current.body}
              </p>

              <div className="flex items-center gap-3">
                {REALITIES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setActiveReality(r.id)}
                    className={`h-1 transition-all duration-200 ${activeReality === r.id ? "w-8 bg-[#09145c]" : "w-4 bg-gray-200 hover:bg-gray-400"}`}
                  />
                ))}
              </div>
            </div>

            {/* Stat + CTA */}
            <div className="py-12 lg:pl-14 flex flex-col justify-between gap-8">
              <div className="border border-gray-200 bg-gray-50 p-7">
                <p className="text-[9px] font-black tracking-[0.3em] uppercase text-gray-400 mb-3">Field Data</p>
                <p
                  className="text-[#09145c] font-black leading-none mb-3"
                  style={{
                    fontFamily: "'Source Serif 4', Georgia, serif",
                    fontSize: "clamp(3rem, 7vw, 5rem)",
                  }}
                >
                  {current.figure}
                </p>
                <p className="text-gray-600 text-[13px] leading-[1.7] border-t border-gray-200 pt-3">
                  {current.figureLabel}
                </p>
              </div>

              <div>
                <div className="mb-5">
                  <span
                    className="text-[#09145c]/8 font-black leading-none select-none"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "5rem" }}
                  >
                    {current.accent}
                  </span>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-[#09145c] text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] px-5 py-2.5 hover:bg-[#09145c] hover:text-white transition-colors duration-150"
                >
                  How PAN Responds
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── ACT 3: EDITORIAL PULL QUOTE ── */}
      <div className="bg-[#09145c] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg,white 0,white 1px,transparent 1px,transparent 72px)," +
              "repeating-linear-gradient(0deg,white 0,white 1px,transparent 1px,transparent 72px)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
          <div className="grid lg:grid-cols-[60px_1fr] gap-8 items-start">
            <div
              className="text-white/10 font-black leading-none select-none hidden lg:block"
              style={{ fontSize: "9rem", fontFamily: "'Source Serif 4', Georgia, serif", lineHeight: "0.8" }}
            >
              "
            </div>
            <div>
              <p
                className="text-white text-xl sm:text-2xl lg:text-[1.65rem] font-semibold leading-[1.65] mb-6 max-w-3xl"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                The communities that need help most are precisely the ones that humanitarian
                systems are worst at reaching. Geography, insecurity, and broken trust conspire
                to keep the most vulnerable invisible. PAN exists to make them visible
                and to stay when others cannot.
              </p>
              <div className="flex items-center gap-3">
                <div id="where we work" className="w-8 h-[1.5px] bg-white/30" />
                <span className="text-white/45 text-[10px] font-black tracking-[0.28em] uppercase">
                  Peace Anchor Network Field Operating Principle
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── ACT 4: WHERE WE WORK ── */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">

          <FadeIn>
            <div className="grid lg:grid-cols-[1fr_auto] gap-6 items-end mb-10">
              <div className="flex items-start gap-4">
                <div className="w-1 h-14 bg-[#09145c] flex-shrink-0" />
                <div>
                  <p className="text-[10px] font-black tracking-[0.42em] uppercase text-[#09145c] mb-1">Geographic Coverage</p>
                  <h2
                    className="text-[#09145c] text-2xl md:text-[1.9rem] font-extrabold leading-tight"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    Where We Work
                  </h2>
                  <p className="text-gray-500 text-[13px] mt-2">
                    PAN maintains operational presence across{" "}
                    <strong className="text-[#09145c]">15+ regions</strong>, with priority given to areas facing active conflict or classified as hard-to-reach.
                  </p>
                </div>
              </div>
              {/* Legend */}
              <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
                {["Critical", "High", "Medium"].map((p) => (
                  <span key={p} className={`text-[8px] font-black tracking-[0.18em] uppercase px-2 py-0.5 ${PRIORITY_STYLE[p]}`}>
                    {p}
                  </span>
                ))}
                <span className="text-[10px] text-gray-400 ml-1">Priority</span>
              </div>
            </div>
          </FadeIn>

          {/* Zone filter chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {zones.map((z) => (
              <button
                key={z}
                onClick={() => setActiveZone(z)}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] border transition-all duration-150 ${
                  activeZone === z
                    ? "bg-[#09145c] text-white border-[#09145c]"
                    : "bg-white text-gray-500 border-gray-200 hover:border-[#09145c]/40 hover:text-[#09145c]"
                }`}
              >
                {z}
              </button>
            ))}
          </div>

          {/* Map + region list */}
          <div className="grid lg:grid-cols-[1fr_340px] gap-8">

            {/* Stylised map frame */}
            <div className="border border-gray-200 bg-gray-50 relative overflow-hidden" style={{ minHeight: "380px" }}>
              <div
                className="absolute inset-0 opacity-[0.5]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg,#e5e7eb 0,#e5e7eb 1px,transparent 1px,transparent 40px)," +
                    "repeating-linear-gradient(0deg,#e5e7eb 0,#e5e7eb 1px,transparent 1px,transparent 40px)",
                }}
              />
              <svg viewBox="0 0 340 420" className="absolute inset-0 w-full h-full" fill="none">
                {/* Somalia silhouette */}
                <path
                  d="M120,40 L160,30 L200,35 L230,50 L250,80 L265,120 L270,160 L275,200 L278,240 L270,280 L260,310 L240,340 L210,360 L180,370 L155,365 L130,350 L110,330 L95,300 L85,270 L80,240 L82,210 L78,180 L75,150 L80,120 L90,90 L105,65 Z"
                  fill="#09145c" fillOpacity="0.06" stroke="#09145c" strokeOpacity="0.18" strokeWidth="1.5"
                />
                <path
                  d="M270,160 L295,150 L320,130 L310,155 L290,170 L275,175 Z"
                  fill="#09145c" fillOpacity="0.06" stroke="#09145c" strokeOpacity="0.18" strokeWidth="1.5"
                />
                {MAP_DOTS.map((dot, i) => (
                  <g key={i}>
                    <circle cx={dot.cx} cy={dot.cy} r={8} fill={DOT_COLORS[dot.p]} fillOpacity="0.12" />
                    <circle cx={dot.cx} cy={dot.cy} r={4} fill={DOT_COLORS[dot.p]} fillOpacity="0.65" />
                  </g>
                ))}
                <text x="178" y="210" textAnchor="middle" fill="#09145c" fillOpacity="0.1"
                  fontSize="20" fontWeight="900" fontFamily="Georgia,serif" letterSpacing="4">
                  SOMALIA
                </text>
              </svg>
              <div className="absolute bottom-4 left-4 bg-white border border-gray-200 px-3 py-2">
                <p className="text-[9px] font-black tracking-[0.22em] uppercase text-[#09145c]">PAN Operational Zones</p>
                <p className="text-[9px] text-gray-400 mt-0.5">Representative coverage map</p>
              </div>
            </div>

            {/* Region chips */}
            <div className="flex flex-col gap-2 max-h-[380px] overflow-y-auto pr-1">
              {filteredRegions.map((r) => (
                <div
                  key={r.name}
                  className="border border-gray-200 bg-white px-4 py-3 hover:border-[#09145c]/30 hover:bg-gray-50 transition-colors duration-150 flex items-start justify-between gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <p className="text-[#09145c] text-[12px] font-black uppercase tracking-[0.08em]">{r.name}</p>
                      <span className="text-[10px] text-gray-400">· {r.zone}</span>
                    </div>
                    <p className="text-gray-500 text-[11px]">{r.note}</p>
                  </div>
                  <span className={`text-[8px] font-black tracking-[0.15em] uppercase px-2 py-0.5 flex-shrink-0 mt-0.5 ${PRIORITY_STYLE[r.priority]}`}>
                    {r.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 border-t border-gray-100 pt-6">
            <svg className="w-4 h-4 text-[#09145c]/40 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-400 text-[11px] leading-relaxed">
              Priority classification reflects protection risk levels, access constraints, and displacement concentration.
              PAN continuously revises its operational footprint in response to evolving field conditions.
            </p>
          </div>
        </div>
      </div>

      {/* ── ACT 5: STAY INFORMED CTA ── */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <FadeIn>
              <div className="flex items-start gap-4">
                <div className="w-1 h-14 bg-[#09145c] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-black tracking-[0.42em] uppercase text-[#09145c] mb-1">Stay Informed</p>
                  <h3
                    className="text-[#09145c] text-xl md:text-2xl font-extrabold leading-tight mb-3"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    Follow the situation on the ground
                  </h3>
                  <p className="text-gray-500 text-[13px] leading-relaxed max-w-md">
                    PAN publishes field updates, situation reports, and programme dispatches
                    directly from Somalia. No filter. No delay. Just ground truth.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/news"
                  className="flex-1 flex items-center justify-between bg-[#09145c] text-white px-5 py-4 group hover:bg-[#0d1e85] transition-colors duration-150"
                >
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.14em]">Field Updates</p>
                    <p className="text-white/50 text-[10px] mt-0.5">Latest from our teams</p>
                  </div>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="flex-1 flex items-center justify-between border border-[#09145c] text-[#09145c] px-5 py-4 group hover:bg-[#09145c] hover:text-white transition-colors duration-150"
                >
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.14em]">Partner With Us</p>
                    <p className="text-[#09145c]/50 text-[10px] mt-0.5 group-hover:text-white/50">Work alongside PAN</p>
                  </div>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

    </div>
  );
}