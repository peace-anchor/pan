"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ArrowUpRight } from "lucide-react";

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
  {
    name: "Galmudug",
    note: "Community security & stabilization",
    summary: {
      overview: "Galmudug State is a key operational hub for community security initiatives and stabilization efforts. The region faces significant governance challenges and requires targeted capacity-building for local security structures.",
      challenges: [
        "Weak institutional capacity in security sector",
        "Community distrust of security forces",
        "Limited coordination between local authorities and armed groups",
        "High rates of communal conflict",
      ],
      panActivities: [
        "Security sector capacity strengthening",
        "Community-security dialogue forums",
        "Trust-building initiatives with local leaders",
        "Stabilization and reconciliation programs",
      ],
      population: "~1.2 million",
      focus_areas: ["Security", "Stabilization", "Governance"],
    },
  },
  {
    name: "Hirshabelle",
    note: "Flooding & access challenges",
    summary: {
      overview: "Hirshabelle faces recurring humanitarian access challenges exacerbated by seasonal flooding. The region's vulnerable populations require dedicated focus on humanitarian passage and civilian protection during displacement crises.",
      challenges: [
        "Seasonal flooding blocks humanitarian access routes",
        "Displaced populations lack basic services",
        "Weak checkpoint accountability",
        "Limited early warning systems for disaster preparedness",
      ],
      panActivities: [
        "Humanitarian access negotiations",
        "Safe checkpoint monitoring and management",
        "Early Warning & Early Response (EWER) systems",
        "Community-based protection for displaced persons",
      ],
      population: "~1.5 million",
      focus_areas: ["Humanitarian Access", "Protection", "Resilience"],
    },
  },
  {
    name: "Jubaland",
    note: "Border insecurity & displacement",
    summary: {
      overview: "Jubaland's border regions face persistent insecurity with high displacement rates. PAN focuses on civilian protection, safe passage monitoring, and community-driven security solutions in this volatile context.",
      challenges: [
        "Cross-border militant activity and smuggling",
        "High displacement rates due to insecurity",
        "Informal checkpoint networks charging illegal tolls",
        "Limited humanitarian access to remote areas",
      ],
      panActivities: [
        "Community-based protection systems",
        "Checkpoint monitoring and advocacy for safe corridors",
        "Trust-building in border communities",
        "Mine action and explosive risk education",
      ],
      population: "~1.1 million",
      focus_areas: ["Protection", "Access", "Mine Action"],
    },
  },
  {
    name: "South West",
    note: "Food insecurity & protection risks",
    summary: {
      overview: "South West State experiences acute food insecurity and elevated protection risks, particularly for vulnerable populations. Community-centered approaches to safety and livelihood resilience are critical.",
      challenges: [
        "Severe food insecurity affecting 2+ million people",
        "GBV and trafficking risks for displaced women and children",
        "Limited livelihood opportunities",
        "Weak rule of law and justice systems",
      ],
      panActivities: [
        "GBV prevention and survivor-centered referral pathways",
        "Community safety planning and early warning systems",
        "Youth engagement and economic opportunity programs",
        "Community capacity building for conflict resolution",
      ],
      population: "~2.0 million",
      focus_areas: ["Protection", "GBV Prevention", "Youth Engagement"],
    },
  },
  {
    name: "Puntland",
    note: "Mine action & resilience",
    summary: {
      overview: "Puntland's history of conflict has left a significant legacy of mines and explosive ordnance. PAN's mine action programming and resilience initiatives address both immediate risks and long-term stability.",
      challenges: [
        "High concentration of unexploded ordnance (UXO)",
        "Limited mine risk awareness among communities",
        "Casualties from landmine incidents",
        "Weak early warning infrastructure",
      ],
      panActivities: [
        "Explosive Ordnance Risk Education (EORE) campaigns",
        "Victim assistance and referral programs",
        "Community resilience and safety training",
        "Early warning systems for security threats",
      ],
      population: "~1.8 million",
      focus_areas: ["Mine Action", "Protection", "Resilience"],
    },
  },
  {
    name: "Somaliland",
    note: "Governance & service gaps",
    summary: {
      overview: "Though more stable than other regions, Somaliland faces governance gaps and service delivery challenges. PAN focuses on strengthening local governance structures and civic participation.",
      challenges: [
        "Limited civic participation in governance",
        "Service delivery gaps in remote areas",
        "Youth unemployment and disengagement",
        "Weak accountability mechanisms",
      ],
      panActivities: [
        "Civic education and community participation programs",
        "Support to local governance structures",
        "Youth engagement and skills development",
        "Dialogue platforms for inclusive governance",
      ],
      population: "~3.5 million",
      focus_areas: ["Governance", "Youth Engagement", "Peacebuilding"],
    },
  },
  {
    name: "Banadir (Mogadishu)",
    note: "Urban displacement & services",
    summary: {
      overview: "As Somalia's capital, Mogadishu faces unique challenges of urban congestion, rapid displacement, and service delivery gaps. PAN addresses urban protection and community safety in this dynamic context.",
      challenges: [
        "Rapid urban influx of internally displaced persons",
        "Limited service capacity in informal settlements",
        "Urban violence and gang activity",
        "Weak community governance structures",
      ],
      panActivities: [
        "Community safety planning in informal settlements",
        "Women and youth engagement programs",
        "Trust-building with urban authorities",
        "Humanitarian access and service delivery coordination",
      ],
      population: "~2.5 million",
      focus_areas: ["Urban Protection", "Access", "Community Engagement"],
    },
  },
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

/* ── REGION MODAL ── */

function RegionModal({ state, onClose }: any) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-[#09145c] text-white p-6 flex justify-between items-start border-b border-[#09145c]/20">
          <div>
            <p className="text-xs uppercase tracking-widest opacity-75 mb-2">
              Region Profile
            </p>
            <h3 className="text-3xl font-black">{state.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Overview */}
          <div>
            <p className="text-gray-600 leading-relaxed text-lg">
              {state.summary.overview}
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4 bg-gray-50 p-6 rounded-lg">
            <div>
              <p className="text-xs uppercase text-gray-500 font-bold mb-2">
                Population
              </p>
              <p className="text-2xl font-black text-[#09145c]">
                {state.summary.population}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-gray-500 font-bold mb-2">
                Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {state.summary.focus_areas.map((area: string) => (
                  <span
                    key={area}
                    className="text-xs bg-[#09145c] text-white px-2 py-1 rounded"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Challenges */}
          <div>
            <h4 className="text-lg font-black text-[#09145c] mb-4">
              Key Challenges
            </h4>
            <ul className="space-y-3">
              {state.summary.challenges.map((challenge: string, idx: number) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-[#09145c] font-bold flex-shrink-0">
                    •
                  </span>
                  <span className="text-gray-700">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* PAN Activities */}
          <div>
            <h4 className="text-lg font-black text-[#09145c] mb-4">
              PAN's Response
            </h4>
            <ul className="space-y-3">
              {state.summary.panActivities.map((activity: string, idx: number) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-[#09145c] font-bold flex-shrink-0">
                    ✓
                  </span>
                  <span className="text-gray-700">{activity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── COMPONENT ── */

export default function Body() {
  const [activeReality, setActiveReality] = useState(REALITIES[0].id);
  const [selectedState, setSelectedState] = useState<typeof STATES[0] | null>(
    null
  );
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
              className="mt-6 inline-block text-[#09145c] font-bold text-sm hover:underline transition"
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
      <div className="border-b border-gray-200 py-16">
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
                <button
                  key={s.name}
                  onClick={() => setSelectedState(s)}
                  className="border border-gray-200 p-4 hover:bg-[#09145c]/5 hover:border-[#09145c] transition-all cursor-pointer text-left group"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <p className="font-bold text-[#09145c] text-lg">
                        {s.name}
                      </p>
                      <p className="text-xs text-gray-600 mt-2 leading-relaxed line-clamp-2">
                        {s.summary.overview}
                      </p>
                    </div>
                    
                    {/* Arrow indicator */}
                    <ArrowUpRight 
                      size={20} 
                      className="text-[#09145c] opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1 duration-300 flex-shrink-0" 
                      strokeWidth={2.5}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── REGION MODAL ── */}
      {selectedState && (
        <RegionModal state={selectedState} onClose={() => setSelectedState(null)} />
      )}
    </div>
  );
}