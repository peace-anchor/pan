"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const regions = [
  {
    name: "Somaliland",
    districts: ["Awdal", "Woqooyi Galbeed", "Togdheer", "Sanaag", "Sool"],
    color: "#2d9e5f",
    bg: "#e8f7ef",
    programs: ["Peacebuilding", "Dialogue Facilitation", "Checkpoint Reform"],
    status: "Active",
  },
  {
    name: "Puntland",
    districts: ["Bari", "Nugal", "North Mudug", "Sool", "Sanaag", "Ayn"],
    color: "#2d6a9f",
    bg: "#deeaf8",
    programs: ["Civilian Protection", "Community Resilience", "Youth Programs"],
    status: "Active",
  },
  {
    name: "Galmudug",
    districts: ["Mudug", "Galgaduud"],
    color: "#7b4ea6",
    bg: "#f0e8f8",
    programs: ["Conflict Resolution", "Inter-Clan Mediation", "Livelihood"],
    status: "Active",
  },
  {
    name: "Hirshabelle",
    districts: ["Hiran", "Middle Shabelle"],
    color: "#c0392b",
    bg: "#fdeaea",
    programs: ["Humanitarian Access", "Women Protection", "WASH"],
    status: "Active",
  },
  {
    name: "South West",
    districts: ["Bay", "Bakool", "Lower Shabelle"],
    color: "#c8780a",
    bg: "#fef3e2",
    programs: ["Food Security", "Peacebuilding", "Civic Education"],
    status: "Active",
  },
  {
    name: "Jubaland",
    districts: ["Gedo", "Middle Juba", "Lower Juba"],
    color: "#a0522d",
    bg: "#f5ebe0",
    programs: ["Conflict Resolution", "Safe Movement", "Youth Empowerment"],
    status: "Active",
  },
  {
    name: "Banaadir",
    districts: ["Mogadishu"],
    color: "#1a3d2b",
    bg: "#d4f0e4",
    programs: ["Urban Peacebuilding", "Community Dialogue", "Advocacy"],
    status: "Active",
  },
];

const impactStats = [
  { value: "18+", label: "Regions & Districts" },
  { value: "200K+", label: "People Reached" },
  { value: "7", label: "Federal States Covered" },
  { value: "100%", label: "Nationwide Coverage" },
];

function useFade() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, v };
}

function FadeIn({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const { ref, v } = useFade();
  return (
    <div ref={ref} className={className} style={{
      opacity: v ? 1 : 0,
      transform: v ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

export default function WhereWeWork() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const active = regions.find((r) => r.name === activeRegion);

  return (
    <main className="bg-white overflow-hidden" id="where-we-work">
      {/* ── INTRO TEXT ── */}
      <div className="max-w-4xl mx-auto px-5 lg:px-8 pt-16 pb-12 text-center">
        <FadeIn>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#00a650]" />
            <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Our Footprint</span>
            <div className="h-px w-10 bg-[#00a650]" />
          </div>
          <h2 className="text-[#1a3d2b] text-2xl md:text-3xl lg:text-4xl font-bold mb-5"
            style={{ fontFamily: "'Georgia', serif" }}>
            From Somaliland to Jubaland - We Are There
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-2xl mx-auto">
            PAN's geographic mandate covers the entire Federal Republic of Somalia. We prioritise
            hard-to-reach, conflict-affected areas where civilian protection gaps are greatest and
            humanitarian access is most constrained. Click any region below to learn more.
          </p>
        </FadeIn>
      </div>

      {/* ── REGION CARDS (interactive) ── */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {regions.map((region, i) => (
            <FadeIn key={region.name} delay={i * 55}>
              <div
                className="group relative flex flex-col rounded-3xl border border-gray-100 p-6 cursor-pointer
                  hover:border-transparent hover:shadow-xl transition-all duration-300 overflow-hidden"
                style={{ background: activeRegion === region.name ? region.bg : "white" }}
                onClick={() => setActiveRegion(activeRegion === region.name ? null : region.name)}
              >
                {/* Colour stripe top */}
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: region.color }} />

                {/* Status badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: region.bg, color: region.color }}>
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: region.color }} />
                    {region.status}
                  </span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${activeRegion === region.name ? "rotate-180" : ""}`}
                    style={{ color: region.color }}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                <h3 className="text-[#1a3d2b] font-bold text-xl mb-2" style={{ fontFamily: "'Georgia', serif" }}>
                  {region.name}
                </h3>

                {/* Districts */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {region.districts.map((d) => (
                    <span key={d} className="text-xs text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full">
                      {d}
                    </span>
                  ))}
                </div>

                {/* Expandable programs */}
                <div className={`overflow-hidden transition-all duration-300 ${activeRegion === region.name ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="border-t pt-4 mt-1" style={{ borderColor: `${region.color}30` }}>
                    <p className="text-xs font-black uppercase tracking-widest mb-2.5" style={{ color: region.color }}>
                      Active Programs
                    </p>
                    <ul className="flex flex-col gap-1.5">
                      {region.programs.map((p) => (
                        <li key={p} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: region.color }} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom accent bar */}
                <div className="mt-4 h-1 w-8 rounded-full transition-all duration-500 group-hover:w-full"
                  style={{ background: region.color }} />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* ── MAP + APPROACH SPLIT ── */}
      <div className="bg-[#f7faf8]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Map image again — larger, contextual */}
          <FadeIn className="relative flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-[#00a650]/8 rounded-full blur-2xl" />
              <Image
                src="/regions.png"
                alt="Somalia federal states map"
                width={500}
                height={600}
                className="relative z-10 w-full max-w-xs md:max-w-sm drop-shadow-xl"
              />
            </div>
          </FadeIn>

          {/* Operational approach */}
          <div>
            <FadeIn>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-[#00a650]" />
                <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">How We Operate</span>
              </div>
              <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold mb-6" style={{ fontFamily: "'Georgia', serif" }}>
                Presence Where It Matters Most
              </h2>
            </FadeIn>

            <div className="flex flex-col gap-5">
              {[
                {
                  icon: "📍",
                  title: "Hard-to-Reach Priority",
                  body: "PAN deliberately works where others cannot or will not — in frontline zones, contested areas, and communities cut off from mainstream aid."
                },
                {
                  icon: "🌐",
                  title: "Multi-State Presence",
                  body: "With staff and partners embedded across all federal states, PAN maintains continuous operational presence rather than project-by-project deployments."
                },
                {
                  icon: "🤝",
                  title: "Accepted by All Parties",
                  body: "PAN's strict neutrality and community-first approach means we are accepted and trusted by communities, security actors, and non-state armed groups alike."
                },
                {
                  icon: "📊",
                  title: "Field Evidence Back to Partners",
                  body: "We systematically document conditions in hard-to-reach areas, generating the field intelligence that shapes programming for ourselves and our UN and NGO partners."
                },
              ].map((item, i) => (
                <FadeIn key={item.title} delay={i * 70}>
                  <div className="flex gap-4 p-5 bg-white rounded-2xl border border-gray-100 hover:shadow-md hover:border-[#00a650]/20 transition-all duration-200">
                    <span className="text-2xl flex-shrink-0">{item.icon}</span>
                    <div>
                      <h4 className="text-[#1a3d2b] font-bold text-base mb-1" style={{ fontFamily: "'Georgia', serif" }}>{item.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}