"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const TABS = [
  "Overview",
  "Background & Context",
  "Programs",
  "Strategic Objectives",
  "Beneficiaries",
  "Governance",
  "Values & Commitment",
] as const;
type Tab = (typeof TABS)[number];

const CONTEXT_CHALLENGES = [
  {
    num: "01",
    title: "Complex Humanitarian Environment",
    body:
      "Somalia continues to face a complex humanitarian and security environment shaped by prolonged conflict, political fragility, and limited service delivery systems. These challenges are particularly acute in remote and hard-to-reach areas.",
  },
  {
    num: "02",
    title: "Civilian Risk & Restricted Movement",
    body:
      "Civilians across the country face significant risks, including insecurity, restricted movement, and limited access to essential services such as healthcare, education, and protection mechanisms.",
  },
  {
    num: "03",
    title: "Underserved Hard-to-Reach Areas",
    body:
      "Hard-to-reach areas remain disproportionately underserved due to logistical challenges, insecurity, and limited presence of humanitarian actors. This creates critical gaps in service delivery and protection.",
  },
  {
    num: "04",
    title: "Checkpoint-Related Barriers",
    body:
      "Checkpoint-related challenges further restrict mobility and access. Inconsistent procedures and lack of oversight can lead to delays, protection risks, and reduced trust between communities and authorities.",
  },
  {
    num: "05",
    title: "Explosive Hazard Threat",
    body:
      "The presence of landmines and unexploded ordnance (UXO) continues to pose a serious threat, particularly in rural and previously conflict-affected areas, impeding safe movement and livelihoods.",
  },
  {
    num: "06",
    title: "Data & Information Gaps",
    body:
      "Limited availability of reliable data in remote areas hinders effective planning and response. Without accurate information, interventions may fail to address real needs or allocate resources appropriately.",
  },
  {
    num: "07",
    title: "Trust Deficits",
    body:
      "Trust deficits between communities and security forces further complicate the situation. Weak relationships reduce cooperation, undermine peacebuilding efforts, and hinder access to services.",
  },
  {
    num: "08",
    title: "Community Resilience",
    body:
      "Despite these challenges, Somali communities demonstrate remarkable resilience and willingness to engage in solutions that promote peace and stability. PAN channels this energy into structured peacebuilding.",
  },
];

const PROGRAMS = [
  {
    num: "01",
    title: "Peacebuilding & Conflict Resolution",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    summary:
      "Facilitating inclusive dialogue platforms and structured mediation processes that address root causes of conflict and build durable, community-owned peace.",
    details: [
      "Inclusive community dialogue forums bringing together diverse stakeholders",
      "Structured mediation between conflicting parties and community groups",
      "Capacity building for local peace committees and mediators",
      "Early warning and conflict prevention mechanisms",
      "Cross-community reconciliation and trust-building initiatives",
    ],
  },
  {
    num: "02",
    title: "Civilian Protection",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    summary:
      "Deploying field-based protection systems, monitoring, and response mechanisms to safeguard civilians — particularly women, children, and IDPs — in high-risk and conflict-affected environments.",
    details: [
      "Protection monitoring and incident documentation in conflict zones",
      "Safe corridors and movement facilitation for displaced populations",
      "Training security actors on civilian protection principles",
      "Referral pathways linking at-risk individuals to essential services",
      "Gender-sensitive protection programming for women and girls",
    ],
  },
  {
    num: "03",
    title: "Humanitarian Access Facilitation",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
      </svg>
    ),
    summary:
      "Engaging with armed actors, authorities, and communities to negotiate and sustain safe, predictable, and coordinated delivery of humanitarian assistance in hard-to-reach areas.",
    details: [
      "Negotiated access agreements with relevant actors and authorities",
      "Checkpoint engagement and checkpoint management support",
      "Coordination with humanitarian clusters and UN agencies",
      "Humanitarian principles promotion among all stakeholders",
      "Access monitoring and reporting to inform strategic decisions",
    ],
  },
  {
    num: "04",
    title: "Service Delivery in Hard-to-Reach Areas",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    summary:
      "Reaching communities inaccessible to traditional actors through strong local networks, adaptive programming, and field presence — ensuring no community is left behind due to geography or insecurity.",
    details: [
      "Field presence in conflict-affected and geographically isolated communities",
      "Mobile service delivery teams equipped for remote operations",
      "Adaptive programming responsive to dynamic, high-risk environments",
      "Linkages between remote communities and service providers",
      "Community-based service delivery mechanisms for sustainability",
    ],
  },
  {
    num: "05",
    title: "Data Collection & Analysis",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    summary:
      "Generating timely, reliable, and actionable evidence from remote and high-risk environments to inform programming, strengthen coordination, and support evidence-based decision-making by partners.",
    details: [
      "Primary data collection from remote and conflict-affected areas",
      "Needs assessments and vulnerability mapping exercises",
      "Real-time situation monitoring and reporting systems",
      "Data sharing with humanitarian clusters and coordination bodies",
      "Capacity building for community-based data collectors",
    ],
  },
  {
    num: "06",
    title: "Community Engagement & Dialogue",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    summary:
      "Empowering communities — including IDPs, women, youth, and elders — to actively identify priorities, contribute to solutions, and take genuine ownership of peacebuilding processes.",
    details: [
      "Community consultations and participatory needs assessments",
      "Youth and women's engagement in peacebuilding processes",
      "Elder and traditional leader dialogue forums",
      "Public awareness campaigns on rights, safety, and responsibilities",
      "Feedback and accountability mechanisms for beneficiaries",
    ],
  },
  {
    num: "07",
    title: "Trust-Building: Security Forces & Communities",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    summary:
      "Fostering cooperation, reducing tensions, and promoting accountability between security forces and civilian communities through structured training, joint forums, and sustained engagement initiatives.",
    details: [
      "Joint forums bringing together security actors and community leaders",
      "Training security forces on humanitarian principles and civilian protection",
      "De-escalation and emotional intelligence skill-building",
      "Community feedback channels on security actor conduct",
      "Sustained relationship-building for long-term trust",
    ],
  },
  {
    num: "08",
    title: "Mine Action Support",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    summary:
      "Conducting explosive hazard risk education, community-based reporting, and referral systems to reduce civilian casualties from landmines and unexploded ordnance (UXO) in conflict-affected areas.",
    details: [
      "Risk education sessions for communities in contaminated areas",
      "Community-based explosive hazard reporting mechanisms",
      "Coordination with mine action operators and authorities",
      "Survivor assistance and referral pathways",
      "Safe behavior promotion and awareness campaigns",
    ],
  },
];

const OBJECTIVES = [
  {
    num: "SO1",
    title: "Inclusive Peacebuilding",
    body: "Strengthen peacebuilding through inclusive dialogue and mediation processes that bring together all segments of society.",
  },
  {
    num: "SO2",
    title: "Civilian Protection Systems",
    body: "Enhance civilian protection systems, particularly in high-risk and underserved areas where vulnerability is greatest.",
  },
  {
    num: "SO3",
    title: "Safe Movement",
    body: "Improve safe movement by addressing checkpoint-related barriers and promoting internationally recognized best practices.",
  },
  {
    num: "SO4",
    title: "Humanitarian Access",
    body: "Facilitate humanitarian access to ensure timely, safe, and coordinated delivery of assistance across all affected areas.",
  },
  {
    num: "SO5",
    title: "Expanded Service Delivery",
    body: "Expand service delivery in hard-to-reach areas, ensuring marginalized communities receive equitable support.",
  },
  {
    num: "SO6",
    title: "Evidence-Based Programming",
    body: "Conduct data collection and analysis in remote environments to support evidence-based programming and coordination.",
  },
  {
    num: "SO7",
    title: "Community-Security Trust",
    body: "Build trust between communities and security forces through structured engagement, training, and joint forums.",
  },
  {
    num: "SO8",
    title: "Accountability & Standards",
    body: "Promote accountability, standards, and best practices among all actors operating in humanitarian and peacebuilding spaces.",
  },
  {
    num: "SO9",
    title: "Explosive Hazard Risk Reduction",
    body: "Reduce risks from explosive hazards through community awareness, education, and structured reporting mechanisms.",
  },
  {
    num: "SO10",
    title: "Resilience & Early Warning",
    body: "Strengthen community resilience, public education, and early warning systems to mitigate future conflict and humanitarian crises.",
  },
];

const VALUES = [
  {
    title: "Neutrality & Impartiality",
    body:
      "PAN does not take sides in hostilities or engage in controversies. We provide assistance solely on the basis of need, without discrimination by nationality, race, religion, or political affiliation.",
    icon: "⚖️",
  },
  {
    title: "Respect for Human Dignity",
    body:
      "Every person — regardless of background, displacement status, or political association — deserves to be treated with dignity, respect, and humanity. This principle underpins all of PAN's interactions.",
    icon: "🫱",
  },
  {
    title: "Accountability & Transparency",
    body:
      "PAN maintains rigorous accountability to beneficiaries, donors, and partners. We are open about our activities, finances, and outcomes, and welcome scrutiny as a mark of institutional integrity.",
    icon: "📊",
  },
  {
    title: "Community Ownership & Participation",
    body:
      "Sustainable change can only be achieved when communities themselves drive the process. PAN designs all programs with active community participation, ensuring local ownership and relevance.",
    icon: "🤝",
  },
  {
    title: "Collaboration & Partnership",
    body:
      "PAN believes in the power of collective action. We actively seek and maintain partnerships with communities, governments, UN agencies, NGOs, and development partners to leverage expertise and maximize impact.",
    icon: "🌐",
  },
  {
    title: "Non-Violence",
    body:
      "PAN is committed to peaceful, non-violent approaches in all its work. We promote dialogue, negotiation, and reconciliation as the primary tools for addressing conflict and building lasting peace.",
    icon: "🕊️",
  },
  {
    title: "Do No Harm",
    body:
      "Before any intervention, PAN conducts thorough conflict analysis and impact assessments to ensure our activities do not inadvertently exacerbate tensions, create new risks, or harm the communities we serve.",
    icon: "🛡️",
  },
];

const GOVERNANCE = [
  {
    role: "Board of Directors",
    desc: "Provides strategic oversight, governance accountability, and organizational direction. Ensures PAN operates in accordance with its mandate, values, and donor requirements.",
    responsibility: "Strategic Oversight",
  },
  {
    role: "Executive Director",
    desc: "Leads overall operations, represents the organization externally, and ensures effective implementation of strategic objectives across all program areas.",
    responsibility: "Operational Leadership",
  },
  {
    role: "Programs Department",
    desc: "Designs, implements, and monitors all field projects and thematic programs. Ensures quality programming aligned with organizational strategy and donor frameworks.",
    responsibility: "Program Implementation",
  },
  {
    role: "Operations Department",
    desc: "Supports logistics, security, and field operations to ensure safe and effective delivery of interventions across all geographic areas of operation.",
    responsibility: "Field Operations",
  },
  {
    role: "Finance & Administration",
    desc: "Manages financial resources, compliance, procurement, and organizational administration in accordance with international standards and donor requirements.",
    responsibility: "Resource Management",
  },
  {
    role: "Field Teams",
    desc: "Directly deliver interventions on the ground. Maintain community relationships, conduct monitoring, and report on impact across all operational areas in Somalia.",
    responsibility: "Direct Delivery",
  },
];

const BENEFICIARY_GROUPS = [
  {
    group: "Security Forces & Checkpoint Personnel",
    approach:
      "Receive specialized training in humanitarian principles, civilian protection, checkpoint management, screening procedures, de-escalation techniques, and professional conduct.",
    outcomes: [
      "Improved civilian-security actor relations",
      "Reduced checkpoint-related incidents",
      "Enhanced professional standards",
    ],
  },
  {
    group: "Internally Displaced Persons (IDPs)",
    approach:
      "Receive direct protection, access facilitation, and services. Engaged through community forums and empowered to participate in decisions affecting their safety and return.",
    outcomes: [
      "Improved access to services",
      "Enhanced protection mechanisms",
      "Strengthened resilience",
    ],
  },
  {
    group: "Women & Girls",
    approach:
      "Targeted through gender-sensitive programming ensuring meaningful participation in peacebuilding, protection from gender-based violence, and access to services.",
    outcomes: [
      "Increased leadership in peace processes",
      "Enhanced protection from GBV",
      "Economic empowerment",
    ],
  },
  {
    group: "Youth",
    approach:
      "Engaged as peace agents and community leaders. Youth are provided with skills, platforms, and opportunities to contribute meaningfully to conflict prevention.",
    outcomes: [
      "Reduced youth recruitment by armed groups",
      "Strengthened community cohesion",
      "Improved livelihoods",
    ],
  },
  {
    group: "Elders & Traditional Leaders",
    approach:
      "Engaged as key mediators and influencers in dialogue forums. Traditional leadership structures are supported and integrated into peacebuilding architecture.",
    outcomes: [
      "Culturally grounded peacebuilding",
      "Community-owned conflict resolution",
      "Strengthened traditional governance",
    ],
  },
  {
    group: "Host Communities",
    approach:
      "Supported to manage the pressures of displacement while maintaining social cohesion. Services and dialogue address tensions between host and displaced populations.",
    outcomes: [
      "Reduced inter-community tensions",
      "Improved shared resource management",
      "Sustained social cohesion",
    ],
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [expandedProgram, setExpandedProgram] = useState<string | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  // Scroll active tab into view on mobile
  useEffect(() => {
    if (tabsRef.current) {
      const active = tabsRef.current.querySelector("[data-active='true']");
      active?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activeTab]);

  return (
    <section id="about" className="w-full bg-white">

      {/* ══ SECTION HEADER ══ */}
      <div className="border-y border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-12">
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end">
            <div className="flex items-start gap-5">
              <div className="w-1.5 h-20 bg-[#09145c] flex-shrink-0 mt-1" />
              <div>
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.4em] uppercase mb-2">
                  About the Organization
                </p>
                <h2
                  className="text-[#09145c] text-3xl md:text-[2.6rem] font-extrabold leading-tight mb-3"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  Peace Anchor Network (PAN)
                </h2>
                <p className="text-gray-500 text-[14px] leading-relaxed max-w-2xl">
                  A nationally rooted, non-governmental organization operating across Somalia with
                  a strong mandate to promote peace, protect civilians, and enhance humanitarian
                  access particularly in hard-to-reach and underserved communities.
                </p>
              </div>
            </div>
          
          </div>
        </div>
      </div>

      {/* ══ TAB NAV ══ */}
      <div className="border-b border-gray-200 bg-white sticky top-[100px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div ref={tabsRef} className="flex overflow-x-auto gap-0 scrollbar-hide">
            {TABS.map((tab) => (
              <button
                key={tab}
                data-active={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-5 py-4 text-[11px] font-black uppercase tracking-[0.14em] border-b-[3px] transition-colors duration-150 whitespace-nowrap ${
                  activeTab === tab
                    ? "border-[#09145c] text-[#09145c] bg-[#09145c]/[0.03]"
                    : "border-transparent text-gray-400 hover:text-[#09145c] hover:border-gray-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══ TAB PANELS ══ */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14">

        {/* ── OVERVIEW ── */}
        {activeTab === "Overview" && (
          <div className="space-y-14">

            {/* Executive Summary + Quick Facts */}
            <div  className="grid lg:grid-cols-[1fr_360px] gap-10">
              <div>
                <SectionLabel>Executive Summary</SectionLabel>
                <p className="text-gray-600 text-[14px] leading-[1.95]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  Peace Anchor Network (PAN) is a nationally rooted, non-governmental organization operating
                  across Somalia with a strong mandate to promote peace, protect civilians, and enhance
                  humanitarian access  particularly in hard-to-reach and underserved areas. PAN was founded
                  in response to persistent gaps in service delivery, access constraints, and protection risks
                  affecting vulnerable populations.
                </p>
                <p className="text-gray-600 text-[14px] leading-[1.95] mt-4" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  At the core of PAN's approach is the integration of dialogue-driven peacebuilding with
                  practical, field-based interventions. This includes facilitating safe movement, improving
                  checkpoint systems, and addressing structural and operational barriers that hinder access
                  to essential services. PAN places strong emphasis on delivering services in hard-to-reach
                  areas where communities face compounded vulnerabilities due to insecurity, geographic
                  isolation, and weak infrastructure.
                </p>
                <p className="text-gray-600 text-[14px] leading-[1.95] mt-4" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  The organization also conducts data collection and analysis in remote and high-risk
                  environments, generating evidence that informs programming, strengthens coordination, and
                  supports decision-making by partners and stakeholders. Community engagement is central
                  to PAN's work  through inclusive dialogue platforms, communities identify priorities,
                  contribute to solutions, and take ownership of peacebuilding processes.
                </p>
                <p className="text-gray-600 text-[14px] leading-[1.95] mt-4" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  Guided by principles of neutrality, accountability, and "Do No Harm," PAN is committed
                  to delivering sustainable, inclusive, and high-impact interventions that contribute to
                  long-term peace and stability in Somalia.
                </p>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                <div className="border border-gray-200">
                  <div className="bg-[#09145c] px-5 py-3">
                    <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Quick Facts</p>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {[
                      { label: "Type", value: "Non-Governmental Organization (NGO)" },
                      { label: "Coverage", value: "Nationwide — All Somalia Regions" },
                      { label: "Focus", value: "Hard-to-Reach & Underserved Areas" },
                      { label: "Approach", value: "Community-Centered, Conflict-Sensitive" },
                      { label: "Partners", value: "UN Agencies, NGOs, Government, Donors" },
                      { label: "Principles", value: "Neutrality · Accountability · Do No Harm" },
                      { label: "Geographic Scope", value: "Somalia (Nationwide)" },
                    ].map((f) => (
                      <div key={f.label} className="px-5 py-3">
                        <p className="text-[9px] font-black tracking-[0.22em] uppercase text-gray-400">{f.label}</p>
                        <p className="text-[12px] text-gray-700 font-semibold mt-0.5">{f.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="flex items-center justify-between bg-[#09145c] text-white px-5 py-4 group hover:bg-[#0d1e85] transition-colors duration-150"
                >
                  <div id="vision">
                    <p className="text-[11px] font-black uppercase tracking-[0.14em]">Partner With PAN</p>
                    <p className="text-white/50 text-[11px] mt-0.5">Contact us to collaborate</p>
                  </div>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Vision & Mission */}
            <div >
              <SectionLabel>Vision & Mission</SectionLabel>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="bg-[#09145c] p-7 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full" />
                  <p className="text-white/50 text-[10px] font-black tracking-[0.3em] uppercase mb-3 relative z-10">Our Vision</p>
                  <p
                    className="text-white text-[15px] leading-[1.8] relative z-10"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    A peaceful, secure, and accessible Somalia where civilians are protected,
                    communities and security actors trust one another, and all people can move
                    freely and access essential services without fear or risk.
                  </p>
                </div>
                <div className="border-2 border-[#09145c]/15 bg-gray-50 p-7 relative overflow-hidden">
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-[#09145c]/5 rounded-tr-full" />
                  <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase mb-3 relative z-10">Our Mission</p>
                  <p
                    className="text-gray-700 text-[15px] leading-[1.8] relative z-10"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    To promote sustainable peace, strengthen civilian protection, and enhance safe
                    humanitarian access by delivering services in hard-to-reach areas, supporting
                    data-driven interventions, and building trust between communities and security
                    actors through inclusive and conflict-sensitive approaches.
                  </p>
                </div>
              </div>
            </div>

            {/* Implementation approach */}
            <div>
              <SectionLabel>Implementation Approach</SectionLabel>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
                {[
                  { title: "Community-Centered", desc: "Programs designed with active community participation, ensuring relevance and local ownership at every stage." },
                  { title: "Conflict-Sensitive", desc: "All interventions are assessed for potential conflict impacts. PAN ensures activities do no harm to the communities it serves." },
                  { title: "Data-Driven", desc: "Evidence from field data collection and analysis informs programming decisions and resource allocation." },
                  { title: "Adaptive & Flexible", desc: "Methods are continuously adapted to dynamic, high-risk environments to ensure effective and safe delivery." },
                ].map((a) => (
                  <div key={a.title} className="bg-white p-6 hover:bg-gray-50 transition-colors group">
                    <div className="w-6 h-6 bg-[#09145c] mb-4 group-hover:scale-110 transition-transform duration-150" />
                    <p className="text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] mb-2">{a.title}</p>
                    <p className="text-gray-500 text-[12px] leading-[1.75]">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Partnerships */}
            <div className="border border-gray-200 bg-gray-50 p-7">
              <div className="flex items-start gap-4">
                <div className="w-1 h-10 bg-[#09145c] flex-shrink-0" />
                <div>
                  <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase mb-2">Partnerships</p>
                  <p className="text-gray-600 text-[14px] leading-[1.85]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                    PAN collaborates with communities, government institutions, NGOs, UN agencies, and development
                    partners. These partnerships strengthen coordination, leverage complementary expertise, and
                    maximize impact across all program areas. PAN is a reliable partner with demonstrated capacity
                    to operate effectively in hard-to-reach and high-risk environments, strong community networks,
                    and trusted relationships with local actors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── BACKGROUND & CONTEXT ── */}
        {activeTab === "Background & Context" && (
          <div  className="space-y-10">
            <div className="grid lg:grid-cols-[1fr_340px] gap-10">
              <div>
                <SectionLabel>Somalia's Humanitarian & Security Landscape</SectionLabel>
                <p className="text-gray-600 text-[14px] leading-[1.9] mb-8" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  PAN was established to address interconnected challenges by working directly in underserved
                  areas, strengthening systems, and building trust between stakeholders. Through integrated,
                  community-driven, and data-informed approaches, PAN contributes to a more effective and
                  sustainable response to Somalia's challenges.
                </p>
                <div className="space-y-0 border border-gray-200 divide-y divide-gray-100">
                  {CONTEXT_CHALLENGES.map((c) => (
                    <div key={c.num} className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group">
                      <span className="w-8 h-8 bg-[#09145c] text-white text-[11px] font-black flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#0d1e85] transition-colors">
                        {c.num}
                      </span>
                      <div>
                        <p className="text-[#09145c] text-[12px] font-black uppercase tracking-[0.1em] mb-1">{c.title}</p>
                        <p className="text-gray-600 text-[13px] leading-[1.8]">{c.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="border border-gray-200">
                  <div className="bg-[#09145c] px-5 py-3">
                    <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Why PAN Was Founded</p>
                  </div>
                  <div className="p-5">
                    <p className="text-gray-600 text-[13px] leading-[1.8]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                      PAN was founded in response to persistent and compounding gaps in service delivery, access
                      constraints, and protection risks affecting the most vulnerable populations in Somalia.
                      The organization fills critical voids left by systemic barriers, insecurity, and limited
                      humanitarian footprint in hard-to-reach areas.
                    </p>
                  </div>
                </div>

                <div className="border border-gray-200">
                  <div className="bg-gray-50 border-b border-gray-200 px-5 py-3">
                    <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase">Geographic Scope</p>
                  </div>
                  <div className="p-5">
                    <p className="text-gray-600 text-[13px] leading-[1.8]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                      PAN operates nationwide across Somalia, with a strong focus on high-risk,
                      conflict-affected, and hard-to-reach areas that are underserved by traditional
                      humanitarian actors. This includes rural communities, border zones, and areas
                      affected by active conflict or explosive hazard contamination.
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-[#09145c]">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-[11px] font-black uppercase tracking-[0.15em]">Somalia — Nationwide Operations</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#09145c]/4 border border-[#09145c]/15 p-5">
                  <p className="text-[#09145c] text-[10px] font-black tracking-[0.25em] uppercase mb-2">Long-Term Impact Vision</p>
                  <p className="text-gray-600 text-[13px] leading-[1.75]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                    PAN envisions a Somalia where civilians move safely, institutions are trusted,
                    and communities are resilient. The organization aims to reduce risks, strengthen
                    cooperation, and contribute to sustainable, community-owned peace.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── PROGRAMS ── */}
        {activeTab === "Programs" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <SectionLabel>Core Program Areas</SectionLabel>
                <p className="text-gray-500 text-[13px] max-w-xl">
                  PAN's eight integrated program areas address the interconnected challenges facing Somali
                  communities. Click any program to expand full details.
                </p>
              </div>
              <p className="text-[11px] text-gray-400 font-bold uppercase tracking-[0.15em] flex-shrink-0">
                {PROGRAMS.length} Programs
              </p>
            </div>

            <div className="border border-gray-200 divide-y divide-gray-200">
              {PROGRAMS.map((p) => {
                const isOpen = expandedProgram === p.num;
                return (
                  <div key={p.num} className="bg-white">
                    <button
                      className="w-full flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors duration-150 text-left group"
                      onClick={() => setExpandedProgram(isOpen ? null : p.num)}
                    >
                      <span className="w-9 h-9 bg-[#09145c] text-white text-[11px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                        {p.num}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span className="text-[#09145c] group-hover:text-[#0d1e85] transition-colors">{p.icon}</span>
                            <p className="text-[#09145c] text-[13px] font-black uppercase tracking-[0.1em]">{p.title}</p>
                          </div>
                          <svg
                            className={`w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <p className="text-gray-500 text-[13px] leading-[1.75] mt-1.5">{p.summary}</p>
                      </div>
                    </button>

                    {/* Expanded detail */}
                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}>
                      <div className="px-5 pb-6 pl-[60px]">
                        <p className="text-[#09145c] text-[10px] font-black tracking-[0.25em] uppercase mb-3">Key Activities</p>
                        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                          {p.details.map((d) => (
                            <div key={d} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 bg-[#09145c] flex-shrink-0 mt-1.5" />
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

        {/* ── STRATEGIC OBJECTIVES ── */}
        {activeTab === "Strategic Objectives" && (
          <div className="space-y-10">
            <div className="grid lg:grid-cols-[1fr_340px] gap-10">
              <div>
                <SectionLabel>Strategic Objectives</SectionLabel>
                <p className="text-gray-500 text-[13px] mb-8 max-w-xl">
                  PAN's ten strategic objectives guide all programming, partnerships, and field interventions
                  across Somalia, forming the backbone of the organization's five-year strategy.
                </p>
                <div className="space-y-0 border border-gray-200 divide-y divide-gray-100">
                  {OBJECTIVES.map((o) => (
                    <div key={o.num} className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group">
                      <div className="flex-shrink-0 mt-0.5">
                        <span className="block w-10 h-10 bg-[#09145c] text-white text-[10px] font-black tracking-[0.05em] flex items-center justify-center group-hover:bg-[#0d1e85] transition-colors">
                          {o.num}
                        </span>
                      </div>
                      <div>
                        <p className="text-[#09145c] text-[12px] font-black uppercase tracking-[0.1em] mb-1">{o.title}</p>
                        <p className="text-gray-600 text-[13px] leading-[1.8]">{o.body}</p>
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
                      { label: "Peace & Security", items: ["SO1 — Peacebuilding", "SO7 — Community-Security Trust"] },
                      { label: "Protection", items: ["SO2 — Civilian Protection", "SO9 — Mine Action"] },
                      { label: "Access & Delivery", items: ["SO3 — Safe Movement", "SO4 — Humanitarian Access", "SO5 — Hard-to-Reach"] },
                      { label: "Evidence & Systems", items: ["SO6 — Data & Analysis", "SO8 — Accountability", "SO10 — Resilience"] },
                    ].map((f) => (
                      <div key={f.label} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                        <p className="text-[10px] font-black tracking-[0.2em] uppercase text-[#09145c] mb-1.5">{f.label}</p>
                        {f.items.map((item) => (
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
                  <p className="text-gray-600 text-[12px] leading-relaxed">
                    All objectives are tracked through a rigorous results framework with measurable
                    indicators, regular reporting, and independent monitoring.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── BENEFICIARIES ── */}
        {activeTab === "Beneficiaries" && (
          <div className="space-y-10">
            <div>
              <SectionLabel>Target Beneficiaries</SectionLabel>
              <p className="text-gray-500 text-[13px] max-w-2xl mb-8">
                PAN adopts a dual-target approach, engaging both security actors and civilian populations to
                build the trust and cooperation essential for lasting peace.
              </p>
            </div>

            {/* Dual approach banner */}
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              <div className="bg-[#09145c] p-6">
                <p className="text-white/50 text-[10px] font-black tracking-[0.3em] uppercase mb-2">Security Actors</p>
                <p className="text-white text-[14px] leading-[1.8]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  Security forces and checkpoint personnel receive specialized training in humanitarian principles,
                  civilian protection, and professional conduct building the institutional capacity needed for
                  trust-based security governance.
                </p>
              </div>
              <div className="border-2 border-[#09145c]/15 bg-gray-50 p-6">
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase mb-2">Civilian Populations</p>
                <p className="text-gray-700 text-[14px] leading-[1.8]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  Communities including IDPs, women, youth, elders, and local leaders are empowered through
                  dialogue forums, awareness programmes, and direct service delivery to participate in and
                  own peacebuilding processes.
                </p>
              </div>
            </div>

            {/* Beneficiary groups */}
            <div className="border border-gray-200 divide-y divide-gray-200">
              {BENEFICIARY_GROUPS.map((b, i) => (
                <div key={b.group} className="grid lg:grid-cols-[280px_1fr_220px] gap-0 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 hover:bg-gray-50 transition-colors group">
                  <div className="p-5 flex items-start gap-3">
                    <span className="w-6 h-6 bg-[#09145c] text-white text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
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
                          <span className="w-1 h-1 bg-[#09145c] flex-shrink-0 mt-1.5" />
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
        {activeTab === "Governance" && (
          <div className="space-y-10">
            <div className="grid lg:grid-cols-[1fr_340px] gap-10">
              <div>
                <SectionLabel>Organizational Structure</SectionLabel>
                <p className="text-gray-500 text-[13px] mb-8 max-w-xl">
                  PAN operates under a structured governance and management system that ensures strategic
                  oversight, operational efficiency, and accountability at all levels.
                </p>
                <div className="border border-gray-200 divide-y divide-gray-200">
                  {GOVERNANCE.map((g, i) => (
                    <div key={g.role} className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group">
                      <div className="flex flex-col items-center gap-0 flex-shrink-0">
                        <span className="w-9 h-9 bg-[#09145c] text-white text-[11px] font-black flex items-center justify-center group-hover:bg-[#0d1e85] transition-colors">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {i < GOVERNANCE.length - 1 && (
                          <div className="w-px h-full min-h-[20px] bg-gray-200" />
                        )}
                      </div>
                      <div className="pb-2">
                        <div className="flex flex-wrap items-center gap-3 mb-1.5">
                          <p className="text-[#09145c] text-[13px] font-black uppercase tracking-[0.1em]">{g.role}</p>
                          <span className="bg-[#09145c]/8 text-[#09145c] text-[9px] font-black tracking-[0.15em] uppercase px-2 py-0.5">
                            {g.responsibility}
                          </span>
                        </div>
                        <p className="text-gray-600 text-[13px] leading-[1.8]">{g.desc}</p>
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
                      "Specialization in peacebuilding, civilian protection, humanitarian access, and security-community engagement.",
                      "Data-driven and results-oriented approach ensuring accountability and impact.",
                      "Reliable partner capable of delivering high-quality, scalable interventions.",
                    ].map((cap, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 bg-[#09145c] flex-shrink-0 mt-1.5" />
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
          </div>
        )}

        {/* ── VALUES & COMMITMENT ── */}
        {activeTab === "Values & Commitment" && (
          <div className="space-y-10">
            <div>
              <SectionLabel>Core Values</SectionLabel>
              <p className="text-gray-500 text-[13px] max-w-2xl mb-8">
                These seven principles are not aspirational statements they are operational commitments
                that govern every decision, partnership, and field intervention PAN undertakes.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
              {VALUES.map((v, i) => (
                <div
                  key={v.title}
                  className={`bg-white p-7 group hover:bg-[#09145c] transition-all duration-200 ${
                    i === 6 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-2xl">{v.icon}</span>
                    <span
                      className="text-gray-100 text-4xl font-black leading-none group-hover:text-white/10 transition-colors"
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-[#09145c] text-[12px] font-black uppercase tracking-[0.12em] mb-3 group-hover:text-white transition-colors">
                    {v.title}
                  </p>
                  <p className="text-gray-500 text-[12px] leading-[1.8] group-hover:text-white/65 transition-colors">
                    {v.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Commitment statement */}
            <div className="bg-[#09145c] p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-bl-full" />
              <div className="relative z-10">
                <p className="text-white/50 text-[10px] font-black tracking-[0.35em] uppercase mb-3">
                  Organizational Commitment
                </p>
                <p
                  className="text-white text-[18px] leading-[1.75] max-w-3xl"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  "PAN is committed to delivering transparent, accountable, and professional programming
                  that puts communities at the centre of every decision. Our work is grounded in ethical
                  practice and the unwavering belief that sustainable peace can only be achieved through
                  community ownership, mutual trust, and inclusive participation."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-8 h-[1px] bg-white/30" />
                  <span className="text-white/40 text-[11px] font-semibold tracking-[0.15em] uppercase">Peace Anchor Network</span>
                </div>
              </div>
            </div>

            {/* Guiding principles banner */}
            <div className="border border-gray-200 bg-gray-50">
              <div className="border-b border-gray-200 px-6 py-3">
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase">Guiding Principles in Practice</p>
              </div>
              <div className="divide-y divide-gray-100">
                {[
                  { principle: "Neutrality", application: "PAN does not engage with parties to conflict in ways that could compromise impartiality. Access negotiations are conducted independently of political agendas." },
                  { principle: "Do No Harm", application: "All programs undergo conflict sensitivity analysis before implementation. PAN continuously monitors for unintended negative consequences and adjusts accordingly." },
                  { principle: "Accountability", application: "PAN maintains beneficiary feedback mechanisms, independent audits, and transparent reporting to donors, partners, and the communities it serves." },
                  { principle: "Community Ownership", application: "Programs are co-designed with communities. Local leadership structures are integrated into program governance and decision-making processes." },
                ].map((p) => (
                  <div key={p.principle} className="flex items-start gap-4 px-6 py-4">
                    <span className="w-20 text-[10px] font-black tracking-[0.15em] uppercase text-[#09145c] flex-shrink-0 pt-0.5">{p.principle}</span>
                    <p className="text-gray-600 text-[12px] leading-[1.75]">{p.application}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ══ BOTTOM CTA STRIP ══ */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-[#09145c] font-extrabold text-lg" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                Ready to engage with PAN?
              </p>
              <p className="text-gray-500 text-[13px] mt-1">
                We welcome partnerships, donor relationships, and collaborative field initiatives.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.14em] px-6 py-3 hover:bg-[#0d1e85] transition-colors duration-150"
              >
                Contact Us
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/news"
                className="inline-flex items-center gap-2 border border-[#09145c] text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] px-6 py-3 hover:bg-[#09145c] hover:text-white transition-colors duration-150"
              >
                Read Our News
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── HELPER ── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-black tracking-[0.35em] uppercase text-[#09145c] mb-4 pb-3 border-b border-gray-100">
      {children}
    </p>
  );
}