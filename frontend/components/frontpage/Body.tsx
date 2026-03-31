"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

/* ── DATA ── */

const REALITIES = [
  {
    id: "movement",
    label: "Freedom of Movement",
    location: "Bay Region, South-Central Somalia",
    headline: "A Journey That Should Take Two Hours, Takes Two Days",
    body: "Families fleeing drought and violence face a gauntlet of checkpoints, unofficial tolls, and unmarked hazard zones. What is a two-hour route in normal conditions stretches into a multi-day ordeal. Elderly, pregnant women, and children bear the heaviest cost. Movement is not merely inconvenient — it is life-threatening.",
    figure: "47",
    figureLabel:
      "checkpoints recorded on a single major corridor in Bay Region",
    accent: "Movement",
  },
  {
    id: "access",
    label: "Humanitarian Access",
    location: "Hiraan Region, Central Somalia",
    headline:
      "Aid Reaches the Town. The Village Twelve Kilometres Away Gets Nothing.",
    body: "Humanitarian convoys reach district capitals. But in the villages beyond the tarmac where roads wash out, where armed groups control movement, where no organization has a field presence — families wait.",
    figure: "60%",
    figureLabel:
      "of Somalia's most vulnerable communities remain outside regular aid delivery",
    accent: "Access",
  },
  {
    id: "trust",
    label: "Community & Security",
    location: "Galmudug State",
    headline:
      "The Soldier at the Gate Is Feared. He Should Be Trusted.",
    body: "When security forces lack training in civilian protection, every checkpoint becomes a source of fear rather than safety.",
    figure: "1 in 4",
    figureLabel:
      "Somalis report avoiding security personnel out of fear",
    accent: "Trust",
  },
];

const STATES = [
  { name: "Galmudug", note: "Community security & stabilization" },
  { name: "Hirshabelle", note: "Flooding & access challenges" },
  { name: "Jubaland", note: "Border insecurity & displacement" },
  { name: "South West", note: "Food insecurity & protection risks" },
  { name: "Puntland", note: "Mine action & resilience" },
  { name: "Somaliland", note: "Governance & service gaps" },
  { name: "Banadir (Mogadishu)", note: "Urban displacement & services" },
];

/* ── ANIMATION ── */

function FadeIn({ children }: any) {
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

/* ── COMPONENT ── */

export default function Body() {
  const [activeReality, setActiveReality] = useState(REALITIES[0].id);
  const current = REALITIES.find((r) => r.id === activeReality)!;

  return (
    <div className="w-full bg-white">

      {/* ── WHY WE EXIST ── */}
      <div  className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-16">

          <FadeIn>
            <div className="flex items-start gap-4 mb-10">
              <div className="w-1 h-14 bg-[#09145c]" />
              <div >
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
                className={`px-6 py-4 text-[11px] font-black uppercase ${
                  activeReality === r.id
                    ? "text-[#09145c] border-b-2 border-[#09145c]"
                    : "text-gray-400"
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

            <p className="text-gray-600 leading-relaxed mb-8">
              {current.body}
            </p>
          </div>

          <div className="border border-gray-200 bg-gray-50 p-6">
            <p className="text-[9px] uppercase text-gray-400 mb-2">
              Field Data
            </p>
            <p className="text-5xl font-black text-[#09145c] mb-2">
              {current.figure}
            </p>
            <p className="text-gray-600 text-sm">
              {current.figureLabel}
            </p>

            <Link
              href="/about"
              className="mt-6 inline-block text-[#09145c] font-bold text-sm"
            >
              How PAN Responds →
            </Link>
          </div>
        </div>
      </div>

      {/* ── EDITORIAL QUOTE ── */}
      <div className="bg-[#09145c] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xl leading-relaxed mb-6">
            The communities that need help most are precisely the ones that humanitarian
            systems are worst at reaching. Geography, insecurity, and broken trust conspire
            to keep the most vulnerable invisible. PAN exists to make them visible
            and to stay when others cannot.
          </p>
          <p id="where we work" className="text-xs uppercase opacity-70">
            Peace Anchor Network Field Operating Principle
          </p>
        </div>
      </div>

      {/* ── WHERE WE WORK ── */}
      <div  className="border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-10">
            <p className="text-[10px] font-black uppercase text-[#09145c]">
              Geographic Coverage
            </p>
            <h2 className="text-2xl font-extrabold text-[#09145c]">
              Where We Work
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">

            <Image
              src="/regions.png"
              alt="Somalia Map"
              width={600}
              height={600}
              className="object-contain"
            />

            <div className="flex flex-col gap-3">
              {STATES.map((s) => (
                <div
                  key={s.name}
                  className="border p-4 hover:bg-gray-50"
                >
                  <p className="font-bold text-[#09145c]">{s.name}</p>
                  <p className="text-gray-500 text-sm">{s.note}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}