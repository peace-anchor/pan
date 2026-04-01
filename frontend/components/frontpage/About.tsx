"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

// ─── DATA ────────────────────────────────────────────────────────────────────

const TABS = ["Overview", "Background", "Programs", "Objectives", "Beneficiaries", "Governance", "Values"] as const;
type Tab = (typeof TABS)[number];

const CHALLENGES = [
  ["01", "Complex Humanitarian Environment", "Somalia faces prolonged conflict, political fragility, and limited service delivery—particularly acute in remote areas."],
  ["02", "Civilian Risk", "Civilians face insecurity, restricted movement, and limited access to healthcare, education, and protection."],
  ["03", "Hard-to-Reach Areas", "Remote communities remain disproportionately underserved due to logistics, insecurity, and limited humanitarian presence."],
  ["04", "Checkpoint Barriers", "Inconsistent checkpoint procedures restrict mobility and create protection risks that reduce community trust in authorities."],
  ["05", "Explosive Hazards", "Landmines and UXO pose serious threats in rural and conflict-affected areas, impeding safe movement and livelihoods."],
  ["06", "Data Gaps", "Unreliable data in remote areas hinders effective planning, leading to misallocated resources and unaddressed needs."],
  ["07", "Trust Deficits", "Weak relations between communities and security forces reduce cooperation and undermine peacebuilding efforts."],
  ["08", "Community Resilience", "Despite these challenges, Somali communities demonstrate resilience PAN channels into structured peacebuilding."],
];

const PROGRAMS = [
  {
    id: "01", title: "Peacebuilding & Conflict Resolution",
    summary: "Facilitating inclusive dialogue platforms and mediation processes that address root causes of conflict and build community-owned peace.",
    details: ["Inclusive community dialogue forums", "Structured mediation between conflicting parties", "Capacity building for local peace committees", "Early warning and conflict prevention mechanisms", "Cross-community reconciliation initiatives"],
  },
  {
    id: "02", title: "Civilian Protection",
    summary: "Deploying field-based protection systems and monitoring to safeguard civilians—particularly women, children, and IDPs—in high-risk environments.",
    details: ["Protection monitoring and incident documentation", "Safe corridors for displaced populations", "Training security actors on protection principles", "Referral pathways linking individuals to services", "Gender-sensitive programming for women and girls"],
  },
  {
    id: "03", title: "Humanitarian Access Facilitation",
    summary: "Engaging armed actors and communities to negotiate safe, predictable delivery of humanitarian assistance in hard-to-reach areas.",
    details: ["Negotiated access agreements with authorities", "Checkpoint engagement and management support", "Coordination with humanitarian clusters", "Humanitarian principles promotion", "Access monitoring and reporting"],
  },
  {
    id: "04", title: "Service Delivery in Hard-to-Reach Areas",
    summary: "Reaching communities inaccessible to traditional actors through local networks, adaptive programming, and sustained field presence.",
    details: ["Field presence in conflict-affected communities", "Mobile service delivery teams for remote operations", "Adaptive programming in high-risk environments", "Linkages between communities and service providers", "Community-based delivery mechanisms"],
  },
  {
    id: "05", title: "Data Collection & Analysis",
    summary: "Generating timely, reliable evidence from remote environments to inform programming and support evidence-based decision-making by partners.",
    details: ["Primary data collection from conflict-affected areas", "Needs assessments and vulnerability mapping", "Real-time situation monitoring and reporting", "Data sharing with humanitarian clusters", "Capacity building for community data collectors"],
  },
  {
    id: "06", title: "Community Engagement & Dialogue",
    summary: "Empowering IDPs, women, youth, and elders to identify priorities, contribute solutions, and take ownership of peacebuilding processes.",
    details: ["Community consultations and participatory assessments", "Youth and women's engagement in peacebuilding", "Elder and traditional leader dialogue forums", "Public awareness campaigns on rights and safety", "Beneficiary feedback and accountability mechanisms"],
  },
  {
    id: "07", title: "Trust-Building: Security & Communities",
    summary: "Fostering cooperation and reducing tensions between security forces and civilian communities through structured training and sustained engagement.",
    details: ["Joint forums for security actors and community leaders", "Training on humanitarian principles", "De-escalation and emotional intelligence skills", "Community feedback channels on security conduct", "Sustained relationship-building for long-term trust"],
  },
  {
    id: "08", title: "Mine Action Support",
    summary: "Conducting explosive hazard risk education and community-based reporting to reduce civilian casualties from landmines and UXO.",
    details: ["Risk education in contaminated areas", "Community-based explosive hazard reporting", "Coordination with mine action operators", "Survivor assistance and referral pathways", "Safe behavior promotion and awareness"],
  },
];

const OBJECTIVES = [
  ["SO1", "Inclusive Peacebuilding", "Strengthen peacebuilding through inclusive dialogue and mediation processes."],
  ["SO2", "Civilian Protection Systems", "Enhance civilian protection systems in high-risk and underserved areas."],
  ["SO3", "Safe Movement", "Improve safe movement by addressing checkpoint barriers and best practices."],
  ["SO4", "Humanitarian Access", "Facilitate timely, safe, and coordinated delivery of assistance."],
  ["SO5", "Expanded Service Delivery", "Expand services in hard-to-reach areas for marginalized communities."],
  ["SO6", "Evidence-Based Programming", "Conduct data collection in remote environments to support programming."],
  ["SO7", "Community-Security Trust", "Build trust through structured engagement, training, and joint forums."],
  ["SO8", "Accountability & Standards", "Promote accountability and best practices among all actors."],
  ["SO9", "Explosive Hazard Risk Reduction", "Reduce explosive hazard risks through awareness and reporting."],
  ["SO10", "Resilience & Early Warning", "Strengthen community resilience and early warning systems."],
];

const BENEFICIARIES = [
  {
    group: "Security Forces & Checkpoint Personnel",
    approach: "Receive specialized training in humanitarian principles, civilian protection, de-escalation, and professional conduct.",
    outcomes: ["Improved civilian-security relations", "Reduced checkpoint incidents", "Enhanced professional standards"],
  },
  {
    group: "Internally Displaced Persons (IDPs)",
    approach: "Receive direct protection, access facilitation, and services. Engaged through forums and empowered to participate in decisions.",
    outcomes: ["Improved access to services", "Enhanced protection mechanisms", "Strengthened resilience"],
  },
  {
    group: "Women & Girls",
    approach: "Targeted through gender-sensitive programming ensuring meaningful participation, protection from GBV, and access to services.",
    outcomes: ["Increased leadership in peace processes", "Enhanced GBV protection", "Economic empowerment"],
  },
  {
    group: "Youth",
    approach: "Engaged as peace agents. Provided with skills, platforms, and opportunities to contribute to conflict prevention.",
    outcomes: ["Reduced armed group recruitment", "Strengthened community cohesion", "Improved livelihoods"],
  },
  {
    group: "Elders & Traditional Leaders",
    approach: "Engaged as key mediators in dialogue forums. Traditional leadership structures integrated into peacebuilding architecture.",
    outcomes: ["Culturally grounded peacebuilding", "Community-owned conflict resolution", "Strengthened governance"],
  },
  {
    group: "Host Communities",
    approach: "Supported to manage displacement pressures while maintaining social cohesion through services and dialogue.",
    outcomes: ["Reduced inter-community tensions", "Improved resource management", "Sustained social cohesion"],
  },
];

const GOVERNANCE = [
  ["Board of Directors", "Strategic Oversight", "Provides governance accountability and organizational direction ensuring PAN operates per its mandate and donor requirements."],
  ["Executive Director", "Operational Leadership", "Leads overall operations, represents the organization externally, and ensures effective implementation of strategic objectives."],
  ["Programs Department", "Program Implementation", "Designs, implements, and monitors all field projects aligned with organizational strategy and donor frameworks."],
  ["Operations Department", "Field Operations", "Supports logistics, security, and field operations for safe delivery of interventions across all areas."],
  ["Finance & Administration", "Resource Management", "Manages financial resources, compliance, and procurement in accordance with international standards."],
  ["Field Teams", "Direct Delivery", "Deliver interventions on the ground, maintain community relationships, and monitor impact across Somalia."],
];

const VALUES = [
  ["⚖️", "Neutrality & Impartiality", "PAN provides assistance solely on the basis of need, without discrimination by nationality, race, religion, or political affiliation."],
  ["🫱", "Human Dignity", "Every person deserves to be treated with dignity and respect. This principle underpins all of PAN's interactions regardless of background."],
  ["📊", "Accountability & Transparency", "PAN maintains rigorous accountability to beneficiaries, donors, and partners—open about activities, finances, and outcomes."],
  ["🤝", "Community Ownership", "Sustainable change requires communities to drive the process. All programs are co-designed with active community participation."],
  ["🌐", "Collaboration & Partnership", "PAN seeks partnerships with communities, governments, UN agencies, NGOs, and development partners to maximize impact."],
  ["🕊️", "Non-Violence", "Committed to peaceful, non-violent approaches in all work—promoting dialogue, negotiation, and reconciliation."],
  ["🛡️", "Do No Harm", "PAN conducts thorough conflict analysis and impact assessments to ensure activities do not inadvertently harm the communities it serves."],
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[9px] font-black tracking-[0.4em] uppercase text-[#09145c] mb-4 pb-2.5 border-b border-gray-100">
    {children}
  </p>
);

const Num = ({ n, sm }: { n: string; sm?: boolean }) => (
  <span className={`${sm ? "w-8 h-8 text-[10px]" : "w-9 h-9 text-[11px]"} bg-[#09145c] text-white font-black flex items-center justify-center flex-shrink-0`}>
    {n}
  </span>
);

const Dot = () => <span className="w-1 h-1 bg-[#09145c] flex-shrink-0 mt-1.5" />;

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function About() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [openProgram, setOpenProgram] = useState<string | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    tabsRef.current?.querySelector("[data-active='true']")
      ?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [tab]);

  return (
    <section className="w-full bg-white">

      {/* HEADER */}
      <div className="border-y border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-12">
          <div className="flex items-start gap-5">
            <div className="w-1.5 h-20 bg-[#09145c] flex-shrink-0 mt-1" />
            <div>
              <p className="text-[#09145c] text-[10px] font-black tracking-[0.4em] uppercase mb-2">About the Organization</p>
              <h2 className="text-[#09145c] text-3xl md:text-[2.6rem] font-extrabold leading-tight mb-3" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                Peace Anchor Network (PAN)
              </h2>
              <p className="text-gray-500 text-[14px] leading-relaxed max-w-2xl">
                A nationally rooted NGO operating across Somalia to promote peace, protect civilians, and enhance humanitarian access in hard-to-reach and underserved communities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="border-b border-gray-200 bg-white sticky top-[100px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div ref={tabsRef} className="flex overflow-x-auto gap-0 scrollbar-hide">
            {TABS.map((t) => (
              <button
                key={t}
                data-active={tab === t}
                onClick={() => setTab(t)}
                className={`flex-shrink-0 px-5 py-4 text-[11px] font-black uppercase tracking-[0.14em] border-b-[3px] transition-colors duration-150 whitespace-nowrap ${
                  tab === t ? "border-[#09145c] text-[#09145c] bg-[#09145c]/[0.03]" : "border-transparent text-gray-400 hover:text-[#09145c] hover:border-gray-300"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PANELS */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14">

        {/* ── OVERVIEW ── */}
        {tab === "Overview" && (
          <div className="space-y-14">
            <div className="grid lg:grid-cols-[1fr_360px] gap-10">
              <div>
                <Label>Executive Summary</Label>
                {[
                  "Peace Anchor Network (PAN) is a nationally rooted, non-governmental organization operating across Somalia with a strong mandate to promote peace, protect civilians, and enhance humanitarian access—particularly in hard-to-reach and underserved areas. PAN was founded in response to persistent gaps in service delivery, access constraints, and protection risks affecting vulnerable populations.",
                  "At the core of PAN's approach is the integration of dialogue-driven peacebuilding with practical, field-based interventions. This includes facilitating safe movement, improving checkpoint systems, and addressing structural and operational barriers that hinder access to essential services. PAN places strong emphasis on delivering services in hard-to-reach areas where communities face compounded vulnerabilities.",
                  "The organization conducts data collection and analysis in remote and high-risk environments, generating evidence that informs programming and supports decision-making by partners. Community engagement is central to PAN's work—through inclusive dialogue platforms, communities identify priorities, contribute to solutions, and take ownership of peacebuilding processes.",
                  "Guided by principles of neutrality, accountability, and Do No Harm, PAN is committed to delivering sustainable, inclusive, and high-impact interventions contributing to long-term peace and stability in Somalia.",
                ].map((p, i) => (
                  <p key={i} className={`text-gray-600 text-[14px] leading-[1.95] ${i > 0 ? "mt-4" : ""}`} style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>{p}</p>
                ))}
              </div>

              <div className="space-y-4">
                <div className="border border-gray-200">
                  <div className="bg-[#09145c] px-5 py-3">
                    <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Quick Facts</p>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {[
                      ["Type", "Non-Governmental Organization (NGO)"],
                      ["Coverage", "Nationwide — All Somalia Regions"],
                      ["Focus", "Hard-to-Reach & Underserved Areas"],
                      ["Approach", "Community-Centered, Conflict-Sensitive"],
                      ["Partners", "UN Agencies, NGOs, Government, Donors"],
                      ["Principles", "Neutrality · Accountability · Do No Harm"],
                    ].map(([label, value]) => (
                      <div key={label} className="px-5 py-3">
                        <p className="text-[9px] font-black tracking-[0.22em] uppercase text-gray-400">{label}</p>
                        <p className="text-[12px] text-gray-700 font-semibold mt-0.5">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <Link href="/contact" className="flex items-center justify-between bg-[#09145c] text-white px-5 py-4 group hover:bg-[#0d1e85] transition-colors">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.14em]">Partner With PAN</p>
                    <p className="text-white/50 text-[11px] mt-0.5">Contact us to collaborate</p>
                  </div>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            <div>
              <Label>Vision & Mission</Label>
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { dark: true, label: "Our Vision", text: "A peaceful, secure, and accessible Somalia where civilians are protected, communities and security actors trust one another, and all people can move freely and access essential services without fear or risk." },
                  { dark: false, label: "Our Mission", text: "To promote sustainable peace, strengthen civilian protection, and enhance safe humanitarian access by delivering services in hard-to-reach areas, supporting data-driven interventions, and building trust between communities and security actors." },
                ].map(({ dark, label, text }) => (
                  <div key={label} className={`p-7 relative overflow-hidden ${dark ? "bg-[#09145c]" : "border-2 border-[#09145c]/15 bg-gray-50"}`}>
                    <div className={`absolute ${dark ? "top-0 right-0 w-24 h-24 rounded-bl-full" : "bottom-0 left-0 w-20 h-20 rounded-tr-full"} ${dark ? "bg-white/5" : "bg-[#09145c]/5"}`} />
                    <p className={`text-[10px] font-black tracking-[0.3em] uppercase mb-3 relative z-10 ${dark ? "text-white/50" : "text-[#09145c]"}`}>{label}</p>
                    <p className={`text-[15px] leading-[1.8] relative z-10 ${dark ? "text-white" : "text-gray-700"}`} style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label>Implementation Approach</Label>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
                {[
                  ["Community-Centered", "Programs designed with active community participation, ensuring relevance and local ownership at every stage."],
                  ["Conflict-Sensitive", "All interventions are assessed for potential conflict impacts. PAN ensures activities do no harm to communities."],
                  ["Data-Driven", "Evidence from field data collection and analysis informs programming decisions and resource allocation."],
                  ["Adaptive & Flexible", "Methods are continuously adapted to dynamic, high-risk environments for effective and safe delivery."],
                ].map(([title, desc]) => (
                  <div key={title} className="bg-white p-6 hover:bg-gray-50 transition-colors group">
                    <div className="w-6 h-6 bg-[#09145c] mb-4 group-hover:scale-110 transition-transform" />
                    <p className="text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] mb-2">{title}</p>
                    <p className="text-gray-500 text-[12px] leading-[1.75]">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-gray-200 bg-gray-50 p-7">
              <div className="flex items-start gap-4">
                <div className="w-1 h-10 bg-[#09145c] flex-shrink-0" />
                <div>
                  <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase mb-2">Partnerships</p>
                  <p className="text-gray-600 text-[14px] leading-[1.85]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                    PAN collaborates with communities, government institutions, NGOs, UN agencies, and development partners. These partnerships strengthen coordination, leverage complementary expertise, and maximize impact across all program areas with demonstrated capacity in hard-to-reach and high-risk environments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── BACKGROUND ── */}
        {tab === "Background" && (
          <div className="grid lg:grid-cols-[1fr_340px] gap-10">
            <div>
              <Label>Somalia's Humanitarian & Security Landscape</Label>
              <p className="text-gray-600 text-[14px] leading-[1.9] mb-8" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                PAN was established to address interconnected challenges by working directly in underserved areas, strengthening systems, and building trust between stakeholders through integrated, community-driven, and data-informed approaches.
              </p>
              <div className="border border-gray-200 divide-y divide-gray-100">
                {CHALLENGES.map(([num, title, body]) => (
                  <div key={num} className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group">
                    <Num n={num} />
                    <div>
                      <p className="text-[#09145c] text-[12px] font-black uppercase tracking-[0.1em] mb-1">{title}</p>
                      <p className="text-gray-600 text-[13px] leading-[1.8]">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  dark: true, label: "Why PAN Was Founded",
                  text: "PAN was founded in response to persistent and compounding gaps in service delivery, access constraints, and protection risks affecting the most vulnerable populations in Somalia. The organization fills critical voids left by systemic barriers, insecurity, and limited humanitarian footprint in hard-to-reach areas.",
                },
                {
                  dark: false, label: "Geographic Scope",
                  text: "PAN operates nationwide across Somalia, with a strong focus on high-risk, conflict-affected, and hard-to-reach areas underserved by traditional humanitarian actors—including rural communities, border zones, and areas affected by active conflict or explosive hazard contamination.",
                },
              ].map(({ dark, label, text }) => (
                <div key={label} className="border border-gray-200">
                  <div className={`px-5 py-3 ${dark ? "bg-[#09145c]" : "bg-gray-50 border-b border-gray-200"}`}>
                    <p className={`text-[10px] font-black tracking-[0.3em] uppercase ${dark ? "text-white" : "text-[#09145c]"}`}>{label}</p>
                  </div>
                  <div className="p-5">
                    <p className="text-gray-600 text-[13px] leading-[1.8]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>{text}</p>
                  </div>
                </div>
              ))}
              <div className="bg-[#09145c]/4 border border-[#09145c]/15 p-5">
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.25em] uppercase mb-2">Long-Term Impact Vision</p>
                <p className="text-gray-600 text-[13px] leading-[1.75]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  PAN envisions a Somalia where civilians move safely, institutions are trusted, and communities are resilient. The organization aims to reduce risks, strengthen cooperation, and contribute to sustainable, community-owned peace.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── PROGRAMS ── */}
        {tab === "Programs" && (
          <div className="space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <Label>Core Program Areas</Label>
                <p className="text-gray-500 text-[13px] max-w-xl">Eight integrated program areas addressing the interconnected challenges facing Somali communities. Click to expand.</p>
              </div>
              <p className="text-[11px] text-gray-400 font-bold uppercase tracking-[0.15em] flex-shrink-0">{PROGRAMS.length} Programs</p>
            </div>
            <div className="border border-gray-200 divide-y divide-gray-200">
              {PROGRAMS.map((p) => {
                const isOpen = openProgram === p.id;
                return (
                  <div key={p.id} className="bg-white">
                    <button className="w-full flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors text-left group" onClick={() => setOpenProgram(isOpen ? null : p.id)}>
                      <Num n={p.id} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <p className="text-[#09145c] text-[13px] font-black uppercase tracking-[0.1em]">{p.title}</p>
                          <svg className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <p className="text-gray-500 text-[13px] leading-[1.75] mt-1.5">{p.summary}</p>
                      </div>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}>
                      <div className="px-5 pb-6 pl-[60px]">
                        <p className="text-[#09145c] text-[10px] font-black tracking-[0.25em] uppercase mb-3">Key Activities</p>
                        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                          {p.details.map((d) => (
                            <div key={d} className="flex items-start gap-2.5">
                              <Dot />
                              <p className="text-gray-600 text-[12px] leading-[1.7]">{d}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── OBJECTIVES ── */}
        {tab === "Objectives" && (
          <div className="grid lg:grid-cols-[1fr_340px] gap-10">
            <div>
              <Label>Strategic Objectives</Label>
              <p className="text-gray-500 text-[13px] mb-8 max-w-xl">Ten strategic objectives guiding all programming, partnerships, and field interventions across Somalia.</p>
              <div className="border border-gray-200 divide-y divide-gray-100">
                {OBJECTIVES.map(([num, title, body]) => (
                  <div key={num} className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group">
                    <span className="w-10 h-10 bg-[#09145c] text-white text-[10px] font-black flex items-center justify-center flex-shrink-0 group-hover:bg-[#0d1e85] transition-colors">{num}</span>
                    <div>
                      <p className="text-[#09145c] text-[12px] font-black uppercase tracking-[0.1em] mb-1">{title}</p>
                      <p className="text-gray-600 text-[13px] leading-[1.8]">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="border border-gray-200">
                <div className="bg-[#09145c] px-5 py-3">
                  <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Strategic Focus Areas</p>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    ["Peace & Security", ["SO1 — Peacebuilding", "SO7 — Community-Security Trust"]],
                    ["Protection", ["SO2 — Civilian Protection", "SO9 — Mine Action"]],
                    ["Access & Delivery", ["SO3 — Safe Movement", "SO4 — Humanitarian Access", "SO5 — Hard-to-Reach"]],
                    ["Evidence & Systems", ["SO6 — Data & Analysis", "SO8 — Accountability", "SO10 — Resilience"]],
                  ].map(([label, items]) => (
                    <div key={label as string} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                      <p className="text-[10px] font-black tracking-[0.2em] uppercase text-[#09145c] mb-1.5">{label}</p>
                      {(items as string[]).map((item) => (
                        <p key={item} className="text-[12px] text-gray-500 flex items-center gap-1.5 mt-1">
                          <span className="w-1 h-1 bg-gray-300 flex-shrink-0" />{item}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-l-4 border-[#09145c] bg-[#09145c]/4 p-5">
                <p className="text-[10px] font-black tracking-[0.2em] uppercase text-[#09145c] mb-2">Accountability</p>
                <p className="text-gray-600 text-[12px] leading-relaxed">All objectives are tracked through a rigorous results framework with measurable indicators, regular reporting, and independent monitoring.</p>
              </div>
            </div>
          </div>
        )}

        {/* ── BENEFICIARIES ── */}
        {tab === "Beneficiaries" && (
          <div className="space-y-10">
            <div>
              <Label>Target Beneficiaries</Label>
              <p className="text-gray-500 text-[13px] max-w-2xl mb-8">PAN adopts a dual-target approach, engaging both security actors and civilian populations to build trust essential for lasting peace.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              {[
                { dark: true, label: "Security Actors", text: "Security forces and checkpoint personnel receive specialized training in humanitarian principles, civilian protection, and professional conduct—building institutional capacity for trust-based security governance." },
                { dark: false, label: "Civilian Populations", text: "Communities including IDPs, women, youth, elders, and local leaders are empowered through dialogue forums, awareness programmes, and direct service delivery to own peacebuilding processes." },
              ].map(({ dark, label, text }) => (
                <div key={label} className={`p-6 ${dark ? "bg-[#09145c]" : "border-2 border-[#09145c]/15 bg-gray-50"}`}>
                  <p className={`text-[10px] font-black tracking-[0.3em] uppercase mb-2 ${dark ? "text-white/50" : "text-[#09145c]"}`}>{label}</p>
                  <p className={`text-[14px] leading-[1.8] ${dark ? "text-white" : "text-gray-700"}`} style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>{text}</p>
                </div>
              ))}
            </div>
            <div className="border border-gray-200 divide-y divide-gray-200">
              {BENEFICIARIES.map((b, i) => (
                <div key={b.group} className="grid lg:grid-cols-[280px_1fr_220px] divide-y lg:divide-y-0 lg:divide-x divide-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="p-5 flex items-start gap-3">
                    <Num n={String(i + 1).padStart(2, "0")} sm />
                    <p className="text-[#09145c] text-[12px] font-black uppercase tracking-[0.08em] leading-snug">{b.group}</p>
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-black tracking-[0.2em] uppercase text-gray-400 mb-1.5">Approach</p>
                    <p className="text-gray-600 text-[12px] leading-[1.75]">{b.approach}</p>
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-black tracking-[0.2em] uppercase text-gray-400 mb-1.5">Outcomes</p>
                    <div className="space-y-1">
                      {b.outcomes.map((o) => (
                        <div key={o} className="flex items-start gap-1.5">
                          <Dot />
                          <p className="text-[11px] text-gray-600">{o}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── GOVERNANCE ── */}
        {tab === "Governance" && (
          <div className="grid lg:grid-cols-[1fr_340px] gap-10">
            <div>
              <Label>Organizational Structure</Label>
              <p className="text-gray-500 text-[13px] mb-8 max-w-xl">PAN operates under a structured governance system ensuring strategic oversight, operational efficiency, and accountability at all levels.</p>
              <div className="border border-gray-200 divide-y divide-gray-200">
                {GOVERNANCE.map(([role, responsibility, desc], i) => (
                  <div key={role} className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <Num n={String(i + 1).padStart(2, "0")} />
                      {i < GOVERNANCE.length - 1 && <div className="w-px flex-1 min-h-5 bg-gray-200" />}
                    </div>
                    <div className="pb-2">
                      <div className="flex flex-wrap items-center gap-3 mb-1.5">
                        <p className="text-[#09145c] text-[13px] font-black uppercase tracking-[0.1em]">{role}</p>
                        <span className="bg-[#09145c]/8 text-[#09145c] text-[9px] font-black tracking-[0.15em] uppercase px-2 py-0.5">{responsibility}</span>
                      </div>
                      <p className="text-gray-600 text-[13px] leading-[1.8]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="border border-gray-200">
                <div className="bg-[#09145c] px-5 py-3">
                  <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Donor Capability Statement</p>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    "Demonstrated capacity to operate in hard-to-reach and high-risk environments.",
                    "Strong community networks and trusted relationships with local actors.",
                    "Specialization in peacebuilding, civilian protection, and security-community engagement.",
                    "Data-driven and results-oriented approach ensuring accountability and impact.",
                    "Reliable partner capable of delivering high-quality, scalable interventions.",
                  ].map((cap) => (
                    <div key={cap} className="flex items-start gap-2.5">
                      <Dot />
                      <p className="text-gray-600 text-[12px] leading-[1.7]">{cap}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border border-gray-200 bg-gray-50 p-5">
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase mb-3">Organizational Commitment</p>
                <div className="grid grid-cols-2 gap-2">
                  {["Transparency", "Accountability", "Professionalism", "Inclusion", "Ethical Practice"].map((c) => (
                    <div key={c} className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-[#09145c] flex-shrink-0" />
                      <span className="text-[11px] font-semibold text-gray-700">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── VALUES ── */}
        {tab === "Values" && (
          <div className="space-y-10">
            <div>
              <Label>Core Values</Label>
              <p className="text-gray-500 text-[13px] max-w-2xl mb-8">These seven principles are not aspirational statements—they are operational commitments governing every decision, partnership, and field intervention PAN undertakes.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
              {VALUES.map(([icon, title, body], i) => (
                <div key={title} className={`bg-white p-7 group hover:bg-[#09145c] transition-all duration-200 ${i === 6 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-2xl">{icon}</span>
                    <span className="text-gray-100 text-4xl font-black leading-none group-hover:text-white/10 transition-colors" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-[#09145c] text-[12px] font-black uppercase tracking-[0.12em] mb-3 group-hover:text-white transition-colors">{title}</p>
                  <p className="text-gray-500 text-[12px] leading-[1.8] group-hover:text-white/65 transition-colors">{body}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#09145c] p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-bl-full" />
              <div className="relative z-10">
                <p className="text-white/50 text-[10px] font-black tracking-[0.35em] uppercase mb-3">Organizational Commitment</p>
                <p className="text-white text-[18px] leading-[1.75] max-w-3xl" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  "PAN is committed to delivering transparent, accountable, and professional programming that puts communities at the centre of every decision. Our work is grounded in ethical practice and the unwavering belief that sustainable peace can only be achieved through community ownership, mutual trust, and inclusive participation."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-8 h-[1px] bg-white/30" />
                  <span className="text-white/40 text-[11px] font-semibold tracking-[0.15em] uppercase">Peace Anchor Network</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-200">
              <div className="border-b border-gray-200 px-6 py-3">
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase">Guiding Principles in Practice</p>
              </div>
              <div className="divide-y divide-gray-100">
                {[
                  ["Neutrality", "PAN does not engage with parties to conflict in ways that could compromise impartiality. Access negotiations are conducted independently of political agendas."],
                  ["Do No Harm", "All programs undergo conflict sensitivity analysis before implementation. PAN continuously monitors for unintended negative consequences and adjusts accordingly."],
                  ["Accountability", "PAN maintains beneficiary feedback mechanisms, independent audits, and transparent reporting to donors, partners, and the communities it serves."],
                  ["Community Ownership", "Programs are co-designed with communities. Local leadership structures are integrated into program governance and decision-making processes."],
                ].map(([principle, application]) => (
                  <div key={principle} className="flex items-start gap-4 px-6 py-4">
                    <span className="w-20 text-[10px] font-black tracking-[0.15em] uppercase text-[#09145c] flex-shrink-0 pt-0.5">{principle}</span>
                    <p className="text-gray-600 text-[12px] leading-[1.75]">{application}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER CTA */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-[#09145c] font-extrabold text-lg" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Ready to engage with PAN?</p>
              <p className="text-gray-500 text-[13px] mt-1">We welcome partnerships, donor relationships, and collaborative field initiatives.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.14em] px-6 py-3 hover:bg-[#0d1e85] transition-colors">
                Contact Us
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}