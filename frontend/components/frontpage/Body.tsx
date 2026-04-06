"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Shield,
  LayoutGrid,
  UserCheck,
  BarChart2,
  AlertTriangle,
  Heart,
  Users,
  Scale,
} from "lucide-react";

/* ── DATA ── */

const REALITIES = [
  {
    id: "movement",
    label: "Freedom of Movement",
    location: "Bay Region, South-Central Somalia",
    headline: "A Journey That Should Take Two Hours, Takes Two Days",
    body: "Families fleeing drought and violence face a gauntlet of checkpoints, unofficial tolls, and unmarked hazard zones. What is a two-hour route in normal conditions stretches into a multi-day ordeal. Elderly, pregnant women, and children bear the heaviest cost. Movement is not merely inconvenient — it is life-threatening.",
    figure: "47",
    figureLabel: "checkpoints recorded on a single major corridor in Bay Region",
  },
  {
    id: "access",
    label: "Humanitarian Access",
    location: "Hiraan Region, Central Somalia",
    headline: "Aid Reaches the Town. The Village Twelve Kilometres Away Gets Nothing.",
    body: "Humanitarian convoys reach district capitals. But in the villages beyond the tarmac where roads wash out, where armed groups control movement, where no organization has a field presence — families wait.",
    figure: "60%",
    figureLabel: "of Somalia's most vulnerable communities remain outside regular aid delivery",
  },
  {
    id: "trust",
    label: "Community & Security",
    location: "Galmudug State",
    headline: "The Soldier at the Gate Is Feared. He Should Be Trusted.",
    body: "When security forces lack training in civilian protection, every checkpoint becomes a source of fear rather than safety.",
    figure: "1 in 4",
    figureLabel: "Somalis report avoiding security personnel out of fear",
  },
];

const PILLARS = [
  {
    id: "security",
    Icon: Shield,
    name: "Community security & protection",
    desc: "Community-based protection systems, early warning & response, and safe spaces for vulnerable groups.",
    tags: ["EWER", "Protection monitoring", "Safety planning"],
    donor: "Protection Cluster & civilian protection priorities",
  },
  {
    id: "checkpoints",
    Icon: LayoutGrid,
    name: "Safe checkpoints & humanitarian passage",
    desc: "SOPs for checkpoint management, monitoring, and advocacy for safe corridors to protect civilian movement.",
    tags: ["Access advocacy", "IHL compliance", "Corridor monitoring"],
    donor: "Humanitarian access & IHL mandates",
  },
  {
    id: "ssc",
    Icon: UserCheck,
    name: "Security sector capacity",
    desc: "Training on de-escalation, human rights compliance, and civilian protection to build community trust.",
    tags: ["De-escalation", "Human rights", "Rules of engagement"],
    donor: "SSR, governance & rule of law",
  },
  {
    id: "data",
    Icon: BarChart2,
    name: "Protection data & threat analysis",
    desc: "Nationwide incident tracking, risk mapping, hotspot analysis, and early warning systems.",
    tags: ["Risk mapping", "Early warning", "MEAL"],
    donor: "MEAL & donor reporting",
  },
  {
    id: "mine",
    Icon: AlertTriangle,
    name: "Mine action & explosive risk",
    desc: "Explosive ordnance risk education, awareness campaigns, and victim assistance referrals.",
    tags: ["EORE", "Victim assistance", "Awareness"],
    donor: "Humanitarian mine action funding",
  },
  {
    id: "gbv",
    Icon: Heart,
    name: "GBV prevention & response",
    desc: "Survivor-centered referral pathways, prevention campaigns, and capacity building for service providers.",
    tags: ["Referral pathways", "Survivor-centered", "Sensitization"],
    donor: "Protection, gender & humanitarian donors",
  },
  {
    id: "youth",
    Icon: Users,
    name: "Youth engagement & peacebuilding",
    desc: "Peace tournaments, talent development, youth dialogue, and arts-based engagement.",
    tags: ["Sports for peace", "Mentorship", "Social cohesion"],
    donor: "Youth, prevention & resilience donors",
  },
  {
    id: "stab",
    Icon: Scale,
    name: "Stabilization & governance",
    desc: "Reconciliation, reintegration, civic education, and support to local governance structures.",
    tags: ["Reconciliation", "Reintegration", "Civic engagement"],
    donor: "Stabilization, resilience & governance",
  },
];

/* ── ANIMATION ── */

function FadeIn({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true);
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transition: "all 0.7s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      {children}
    </div>
  );
}

/* ── PILLAR CARD ── */

function PillarCard({ pillar }: { pillar: (typeof PILLARS)[0] }) {
  const [hovered, setHovered] = useState(false);
  const Icon = pillar.Icon;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transition: "background 0.25s ease, box-shadow 0.25s ease" }}
      className={`flex flex-col p-6 h-full cursor-default ${
        hovered ? "bg-[#09145c] shadow-lg" : "bg-white"
      }`}
    >
      {/* Icon */}
      <div
        style={{ transition: "background 0.25s ease" }}
        className={`w-9 h-9 rounded-md flex items-center justify-center mb-4 flex-shrink-0 ${
          hovered ? "bg-white/10" : "bg-[#eef0f9]"
        }`}
      >
        <Icon
          size={18}
          strokeWidth={1.8}
          className={hovered ? "text-white" : "text-[#09145c]"}
          style={{ transition: "color 0.25s ease" }}
        />
      </div>

      {/* Name */}
      <p
        style={{ transition: "color 0.25s ease" }}
        className={`text-[15px] font-extrabold mb-2 leading-snug ${
          hovered ? "text-white" : "text-gray-900"
        }`}
      >
        {pillar.name}
      </p>

      {/* Description */}
      <p
        style={{ transition: "color 0.25s ease" }}
        className={`text-[13px] leading-relaxed mb-4 flex-1 ${
          hovered ? "text-white/70" : "text-gray-500"
        }`}
      >
        {pillar.desc}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {pillar.tags.map((tag) => (
          <span
            key={tag}
            style={{ transition: "background 0.25s ease, color 0.25s ease" }}
            className={`text-[12px] font-semibold px-2.5 py-1 rounded-full ${
              hovered
                ? "bg-white/10 text-white"
                : "bg-[#eef0f9] text-[#09145c]"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Donor alignment */}
      <p
        style={{ transition: "border-color 0.25s ease, color 0.25s ease" }}
        className={`text-[12px] border-t pt-3 leading-relaxed ${
          hovered
            ? "border-white/20 text-white/60"
            : "border-gray-100 text-gray-400"
        }`}
      >
        <span
          style={{ transition: "color 0.25s ease" }}
          className={`font-semibold ${
            hovered ? "text-white/90" : "text-gray-700"
          }`}
        >
          Donor alignment:{" "}
        </span>
        {pillar.donor}
      </p>
    </div>
  );
}

/* ── COMPONENT ── */

export default function Body() {
  const [activeReality, setActiveReality] = useState(REALITIES[0].id);
  const current = REALITIES.find((r) => r.id === activeReality)!;

  return (
    <div className="w-full bg-white">
      {/* ── WHY WE EXIST ── */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-16">
          <FadeIn>
            <div className="flex items-start gap-4 mb-10">
              <div className="w-1 h-14 bg-[#09145c]" />
              <div>
                <p className="text-[10px] font-black tracking-[0.42em] uppercase text-[#09145c]">
                  Why We Exist
                </p>
                <h2 className="text-[#09145c] text-2xl font-extrabold">
                  The gaps no one else is closing
                </h2>
              </div>
            </div>
          </FadeIn>

          {/* TABS */}
          <div className="flex border-t border-gray-200">
            {REALITIES.map((r) => (
              <button
                key={r.id}
                onClick={() => setActiveReality(r.id)}
                className={`px-6 py-4 text-[11px] font-black uppercase transition-colors ${
                  activeReality === r.id
                    ? "text-[#09145c] border-b-2 border-[#09145c]"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-12 grid lg:grid-cols-2 gap-10">
          <div>
            <p className="text-gray-400 text-xs uppercase mb-4">
              {current.location}
            </p>
            <h3 className="text-[#09145c] text-xl font-extrabold mb-6">
              {current.headline}
            </h3>
            <p className="text-gray-600 leading-relaxed mb-8">{current.body}</p>
          </div>

          <div className="border border-gray-200 bg-gray-50 p-6">
            <p className="text-[9px] uppercase text-gray-400 mb-2">Field Data</p>
            <p className="text-5xl font-black text-[#09145c] mb-2">
              {current.figure}
            </p>
            <p className="text-gray-600 text-sm">{current.figureLabel}</p>
          </div>
        </div>
      </div>

      {/* ── EDITORIAL QUOTE ── */}
      <div className="bg-[#09145c] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xl leading-relaxed mb-6">
            The communities that need help most are precisely the ones that
            humanitarian systems are worst at reaching. Geography, insecurity,
            and broken trust conspire to keep the most vulnerable invisible. PAN
            exists to make them visible and to stay when others cannot.
          </p>
          <p className="text-xs uppercase opacity-70">
            Peace Anchor Network Field Operating Principle
          </p>
        </div>
      </div>

      {/* ── STRATEGIC FRAMEWORK ── */}
      <div id="what-we-do" className="border-b border-gray-200 py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <FadeIn>
            <div className="flex items-start gap-4 mb-10">
              <div className="w-1 h-14 bg-[#09145c]" />
              <div>
                <p className="text-[10px] font-black tracking-[0.42em] uppercase text-[#09145c]">
                  Programmatic Focus
                </p>
                <h2 className="text-[#09145c] text-2xl font-extrabold">
                  Strategic framework
                </h2>
              </div>
            </div>
          </FadeIn>

          <div  className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
            {PILLARS.map((pillar) => (
              <FadeIn key={pillar.id}>
                <PillarCard pillar={pillar} />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* ── WHERE WE WORK ── */}
      <div  id="where-we-work" className="border-b border-gray-200 py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <p className="text-[10px] font-black uppercase text-[#09145c]">
              Geographic Coverage
            </p>
            <h2 className="text-2xl font-extrabold text-[#09145c]">
              Where We Work
            </h2>
          </div>

          <div className="flex justify-center">
            <Image
              src="/regions.png"
              alt="Somalia Map"
              width={600}
              height={600}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}