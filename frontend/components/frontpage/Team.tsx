"use client";

import { useEffect, useRef, useState } from "react";

// Types
interface OrgNode {
  title: string;
  subtitle?: string;
  level: "board" | "executive" | "director" | "unit" | "field";
  icon: string;
  description: string;
  responsibilities: string[];
  children?: OrgNode[];
}

// Org Structure Data 
const orgStructure: OrgNode = {
  title: "Board of Directors",
  subtitle: "Governing Body",
  level: "board",
  icon: "⚖️",
  description: "The highest governing authority of Peace Anchor Network, responsible for strategic oversight, fiduciary accountability, and organizational integrity.",
  responsibilities: [
    "Strategic direction & governance",
    "Policy approval & fiduciary oversight",
    "Executive Director appointment",
    "Organizational accountability",
  ],
  children: [
    {
      title: "Executive Director",
      subtitle: "Chief Executive",
      level: "executive",
      icon: "🏛️",
      description: "Leads the organization's overall strategy, operations, and external representation. Accountable to the Board for programmatic and financial performance.",
      responsibilities: [
        "Overall organizational leadership",
        "Donor & partner relations",
        "Program strategy & direction",
        "Staff management & development",
      ],
      children: [
        {
          title: "Deputy Executive Director",
          subtitle: "Operations & Programs",
          level: "director",
          icon: "📋",
          description: "Oversees day-to-day operations, coordinates program delivery, and supports the Executive Director in organizational management.",
          responsibilities: [
            "Program coordination & oversight",
            "Operational systems management",
            "Internal reporting & compliance",
            "Cross-departmental coordination",
          ],
          children: [
            {
              title: "Programs Department",
              subtitle: "Field Delivery",
              level: "unit",
              icon: "🕊️",
              description: "Designs, implements, and monitors all field-based peace and humanitarian programs across Somalia's federal states.",
              responsibilities: [
                "Peacebuilding & dialogue facilitation",
                "Community resilience programs",
                "Civilian protection monitoring",
                "Field evidence generation",
              ],
            },
            {
              title: "MEAL Unit",
              subtitle: "Monitoring, Evaluation, Accountability & Learning",
              level: "unit",
              icon: "📊",
              description: "Ensures program quality, measures impact, and generates learning that improves future interventions.",
              responsibilities: [
                "Data collection & analysis",
                "Impact reporting",
                "Accountability to beneficiaries",
                "Adaptive learning systems",
              ],
            },
            {
              title: "Finance & Administration",
              subtitle: "Resource Management",
              level: "unit",
              icon: "💼",
              description: "Manages organizational finances, compliance, procurement, and administrative systems to support field operations.",
              responsibilities: [
                "Budget management & reporting",
                "Donor financial compliance",
                "Procurement & logistics",
                "HR & administrative systems",
              ],
            },
          ],
        },
        {
          title: "Partnerships & Resource Mobilization",
          subtitle: "Donor & Partner Engagement",
          level: "director",
          icon: "🤝",
          description: "Leads fundraising, donor stewardship, and strategic partnership development with UN agencies, INGOs, and government actors.",
          responsibilities: [
            "Proposal development & fundraising",
            "Donor relationship management",
            "Partnership agreements & MoUs",
            "Strategic communications",
          ],
          children: [
            {
              title: "Communications & Advocacy",
              subtitle: "Voice & Visibility",
              level: "unit",
              icon: "📢",
              description: "Manages PAN's external communications, media relations, advocacy campaigns, and digital presence.",
              responsibilities: [
                "Media & public relations",
                "Digital & social media",
                "Advocacy & policy engagement",
                "Beneficiary story documentation",
              ],
            },
          ],
        },
      ],
    },
  ],
};

// Flat dept list for the grid view 
const departments = [
  {
    icon: "⚖️",
    name: "Board of Directors",
    tagline: "Governance & Oversight",
    color: "#1a3d2b",
    bg: "#d4f0e4",
    headcount: "1+ members",
    description: "Independent governing body providing strategic direction, accountability, and fiduciary oversight for the entire organization.",
  },
  {
    icon: "🏛️",
    name: "Executive Leadership",
    tagline: "Organizational Direction",
    color: "#00a650",
    bg: "#e8f7ef",
    headcount: "1+ executives",
    description: "Executive Director and Deputy lead strategy, donor relations, and operational management across all departments.",
  },
  {
    icon: "🕊️",
    name: "Programs Department",
    tagline: "Field Delivery & Impact",
    color: "#1a7a4a",
    bg: "#d4f0e4",
    headcount: "Field teams",
    description: "Designs and implements peacebuilding, civilian protection, community resilience, and humanitarian access programs nationwide.",
  },
  {
    icon: "📊",
    name: "MEAL Unit",
    tagline: "Quality & Learning",
    color: "#2d6a9f",
    bg: "#deeaf8",
    headcount: "MEAL specialists",
    description: "Monitors program performance, evaluates impact, ensures accountability to beneficiaries, and drives organizational learning.",
  },
  {
    icon: "💼",
    name: "Finance & Administration",
    tagline: "Resources & Compliance",
    color: "#c8780a",
    bg: "#fef3e2",
    headcount: "Finance & HR staff",
    description: "Manages budgets, donor financial compliance, procurement, human resources, and administrative systems.",
  },
  {
    icon: "🤝",
    name: "Partnerships & Resource Mobilization",
    tagline: "Fundraising & Alliances",
    color: "#7b4ea6",
    bg: "#f0e8f8",
    headcount: "Partnerships team",
    description: "Drives fundraising, manages donor relationships, develops strategic alliances with UN agencies, governments, and INGOs.",
  },
  {
    icon: "📢",
    name: "Communications & Advocacy",
    tagline: "Voice & Visibility",
    color: "#c0392b",
    bg: "#fdeaea",
    headcount: "Comms specialists",
    description: "Manages media relations, digital communications, advocacy campaigns, and documents beneficiary stories for external audiences.",
  },
  {
    icon: "🛡️",
    name: "Field Operations",
    tagline: "On-the-Ground Presence",
    color: "#1a3d2b",
    bg: "#e8f7ef",
    headcount: "Field officers",
    description: "Frontline staff embedded across Somalia's federal states delivering programs, monitoring protection, and maintaining community relationships.",
  },
];

//Org Chart Node 
function OrgNodeCard({
  node,
  depth = 0,
}: {
  node: OrgNode;
  depth?: number;
}) {
  const [expanded, setExpanded] = useState(depth < 2);

  const levelStyles: Record<OrgNode["level"], { border: string; badge: string; badgeText: string; dot: string }> = {
    board:      { border: "#1a3d2b", badge: "#1a3d2b", badgeText: "white", dot: "#1a3d2b" },
    executive:  { border: "#00a650", badge: "#00a650", badgeText: "white", dot: "#00a650" },
    director:   { border: "#2d6a9f", badge: "#deeaf8", badgeText: "#2d6a9f", dot: "#2d6a9f" },
    unit:       { border: "#c8780a", badge: "#fef3e2", badgeText: "#c8780a", dot: "#c8780a" },
    field:      { border: "#7b4ea6", badge: "#f0e8f8", badgeText: "#7b4ea6", dot: "#7b4ea6" },
  };

  const s = levelStyles[node.level];
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="flex flex-col items-center">
      {/* Card */}
      <div
        className={`relative w-full max-w-xs bg-white rounded-2xl shadow-md border-2 transition-all duration-300
          hover:shadow-xl cursor-pointer select-none`}
        style={{ borderColor: expanded && hasChildren ? s.border : "#e5e7eb" }}
        onClick={() => setExpanded((v) => !v)}
      >
        {/* Top stripe */}
        <div className="h-1 rounded-t-xl" style={{ background: s.border }} />

        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <span className="text-2xl">{node.icon}</span>
            <span className="text-xs font-black px-2.5 py-1 rounded-full" style={{ background: s.badge, color: s.badgeText }}>
              {node.level.charAt(0).toUpperCase() + node.level.slice(1)}
            </span>
          </div>
          <h3 className="text-[#1a3d2b] font-bold text-base leading-tight mb-0.5"
            style={{ fontFamily: "'Georgia', serif" }}>
            {node.title}
          </h3>
          {node.subtitle && (
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: s.border }}>
              {node.subtitle}
            </p>
          )}
          <p className="text-gray-400 text-xs leading-relaxed mt-2 line-clamp-2">{node.description}</p>

          {hasChildren && (
            <div className="mt-3 flex items-center gap-1 text-xs font-bold" style={{ color: s.border }}>
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
              {expanded ? "Collapse" : `Show ${node.children!.length} sub-unit${node.children!.length > 1 ? "s" : ""}`}
            </div>
          )}
        </div>
      </div>

      {/* Children */}
      {hasChildren && expanded && (
        <div className="flex flex-col items-center w-full">
          {/* Vertical connector */}
          <div className="w-px h-6 bg-gray-200" />

          {/* Horizontal connector bar if multiple children */}
          {node.children!.length > 1 && (
            <div className="relative flex items-start justify-center w-full">
              {/* Horizontal line */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 h-px bg-gray-200"
                style={{ width: `${Math.min(node.children!.length * 280, 100)}%` }}
              />
              <div className="flex gap-6 w-full justify-center">
                {node.children!.map((child) => (
                  <div key={child.title} className="flex flex-col items-center">
                    <div className="w-px h-6 bg-gray-200" />
                    <OrgNodeCard node={child} depth={depth + 1} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {node.children!.length === 1 && (
            <OrgNodeCard node={node.children![0]} depth={depth + 1} />
          )}
        </div>
      )}
    </div>
  );
}

// Fade helper
function useFade() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: 0.08 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return { ref, v };
}
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, v } = useFade();
  return <div ref={ref} className={className} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(22px)", transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms` }}>{children}</div>;
}

// Main Component 
export default function Team() {
  const [view, setView] = useState<"chart" | "grid">("grid");

  return (
    <main className="bg-white overflow-hidden">

      {/* ── INTRO ── */}
      <div className="max-w-4xl mx-auto px-5 lg:px-8 py-14 text-center">
        <FadeIn>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#00a650]" />
            <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Organizational Structure</span>
            <div className="h-px w-10 bg-[#00a650]" />
          </div>
          <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "'Georgia', serif" }}>
            Built for Accountability. Designed for the Field.
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-2xl mx-auto">
            Peace Anchor Network is structured to maximize field impact while maintaining the governance
            standards required by donors and the communities we serve. Our lean structure ensures
            resources flow to programs, not bureaucracy.
          </p>
        </FadeIn>
      </div>

      {/* ── VIEW TOGGLE ── */}
      <div className="flex justify-center mb-10 px-5">
        <div className="inline-flex bg-gray-100 rounded-full p-1 gap-1">
          <button
            onClick={() => setView("grid")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 ${
              view === "grid" ? "bg-white text-[#1a3d2b] shadow-sm" : "text-gray-500 hover:text-[#1a3d2b]"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Department Cards
          </button>
          <button
            onClick={() => setView("chart")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 ${
              view === "chart" ? "bg-white text-[#1a3d2b] shadow-sm" : "text-gray-500 hover:text-[#1a3d2b]"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Org Chart
          </button>
        </div>
      </div>

      {/* ── GRID VIEW ── */}
      {view === "grid" && (
        <div className="max-w-6xl mx-auto px-5 lg:px-8 pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {departments.map((dept, i) => (
              <FadeIn key={dept.name} delay={i * 55}>
                <div
                  className="group flex flex-col rounded-3xl border border-gray-100 p-6 hover:border-transparent hover:shadow-xl transition-all duration-300 h-full"
                  onMouseEnter={(e) => (e.currentTarget.style.background = dept.bg)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "")}
                >
                  {/* Icon */}
                  <div className="w-13 h-13 mb-4">
                    <span className="text-4xl">{dept.icon}</span>
                  </div>

                  {/* Headcount badge */}
                  <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full mb-3 w-fit"
                    style={{ background: dept.bg, color: dept.color }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: dept.color }} />
                    {dept.headcount}
                  </span>

                  <h3 className="text-[#1a3d2b] font-bold text-base leading-snug mb-1"
                    style={{ fontFamily: "'Georgia', serif" }}>
                    {dept.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: dept.color }}>
                    {dept.tagline}
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{dept.description}</p>

                  <div className="mt-5 h-1 w-8 rounded-full transition-all duration-500 group-hover:w-full"
                    style={{ background: dept.color }} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      )}

      {/* ── ORG CHART VIEW ── */}
      {view === "chart" && (
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pb-20">
          <div className="bg-[#f7faf8] rounded-3xl border border-gray-100 p-8 overflow-x-auto">
            <p className="text-center text-gray-400 text-xs mb-8 font-semibold uppercase tracking-widest">
              Click any card to expand or collapse its sub-units
            </p>
            <div className="min-w-max mx-auto">
              <OrgNodeCard node={orgStructure} depth={0} />
            </div>
          </div>
        </div>
      )}

      {/* ── VALUES REMINDER ── */}
      <div className="bg-[#f7faf8] border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { icon: "🌍", title: "Nationally Staffed", body: "The majority of PAN staff are Somali nationals with deep cultural knowledge and community trust built over years." },
            { icon: "📋", title: "Accountable Structure", body: "Clear reporting lines from field to board ensure every decision is traceable, documented, and compliant with donor standards." },
            { icon: "🕊️", title: "Mission-Driven Culture", body: "Our people don't just work for PAN, they believe in the mission of lasting, community-owned peace across Somalia." },
          ].map((item) => (
            <FadeIn key={item.title}>
              <div className="flex flex-col items-center gap-3 px-4">
                <span className="text-4xl">{item.icon}</span>
                <h4 className="text-[#1a3d2b] font-bold text-lg" style={{ fontFamily: "'Georgia', serif" }}>{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </main>
  );
}