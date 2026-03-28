"use client";

import { useState } from "react";
import Link from "next/link";

const STRATEGIC_OBJECTIVES = [
  "Strengthen peacebuilding through inclusive dialogue and mediation.",
  "Enhance civilian protection systems in high-risk and underserved areas.",
  "Improve safe movement by addressing checkpoint-related barriers.",
  "Facilitate humanitarian access for timely delivery of assistance.",
  "Expand service delivery in hard-to-reach areas.",
  "Conduct data collection to support evidence-based programming.",
  "Build trust between communities and security forces.",
  "Reduce risks from explosive hazards through awareness and reporting.",
  "Promote accountability, standards, and best practices.",
  "Strengthen resilience, public education, and early warning systems.",
];

const PROGRAM_AREAS = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Peacebuilding & Conflict Resolution",
    desc: "Facilitating dialogue platforms and inclusive mediation to resolve tensions and build durable peace across communities.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Civilian Protection",
    desc: "Deploying field-based protection systems and training to safeguard civilians, especially in conflict-affected and remote areas.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
      </svg>
    ),
    title: "Humanitarian Access",
    desc: "Engaging with relevant actors to ensure safe, predictable, and coordinated delivery of assistance to underserved populations.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    title: "Service Delivery in Hard-to-Reach Areas",
    desc: "Reaching communities inaccessible to traditional actors through adaptive programming and strong local networks.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Data Collection & Analysis",
    desc: "Generating evidence-based intelligence from remote and high-risk environments to inform programming and coordination.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    title: "Mine Action Support",
    desc: "Conducting risk education and hazard reporting to reduce civilian casualties from landmines and unexploded ordnance.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Community Engagement & Dialogue",
    desc: "Empowering communities — including IDPs, women, youth, and elders — to identify priorities and take ownership of peacebuilding.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Capacity Building & Training",
    desc: "Equipping security forces and community actors with humanitarian principles, de-escalation skills, and conflict-sensitive approaches.",
  },
];

const CORE_VALUES = [
  { label: "Neutrality & Impartiality", short: "We take no sides." },
  { label: "Human Dignity", short: "Every life has worth." },
  { label: "Accountability", short: "We answer to communities." },
  { label: "Transparency", short: "Open in all we do." },
  { label: "Non-Violence", short: "Peace through dialogue." },
  { label: "Do No Harm", short: "Interventions that protect." },
  { label: "Community Ownership", short: "Communities lead." },
];

const TABS = ["Overview", "Programs", "Strategic Objectives", "Values"] as const;
type Tab = (typeof TABS)[number];

export default function About() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  return (
    <section id="about" className="w-full bg-white">

      {/* ── SECTION HEADER ── */}
      <div className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10">
          <div className="flex items-start gap-4">
            <div className="w-1 h-14 bg-[#09145c] flex-shrink-0 mt-1" />
            <div>
              <p className="text-[#09145c] text-[10px] font-black tracking-[0.35em] uppercase mb-1">
                About the Organization
              </p>
              <h2
                className="text-[#09145c] text-3xl md:text-4xl font-extrabold leading-tight"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Peace Anchor Network
              </h2>
              <p className="text-gray-500 text-[13px] mt-2 max-w-2xl leading-relaxed">
                A nationally rooted NGO operating across Somalia with a strong mandate to promote
                peace, protect civilians, and enhance humanitarian access in hard-to-reach areas.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── TAB NAV ── */}
      <div className="border-b border-gray-200 bg-white sticky top-[100px] z-30">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex overflow-x-auto scrollbar-hide gap-0">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 relative px-5 py-4 text-[11px] font-black uppercase tracking-[0.16em] transition-colors duration-150 border-b-[3px] ${
                  activeTab === tab
                    ? "border-[#09145c] text-[#09145c]"
                    : "border-transparent text-gray-400 hover:text-[#09145c] hover:border-gray-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── TAB CONTENT ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14">

        {/* OVERVIEW */}
        {activeTab === "Overview" && (
          <div className="grid lg:grid-cols-[1fr_380px] gap-12">

            {/* Left */}
            <div className="space-y-10">
              {/* Executive summary */}
              <div>
                <p className="text-[10px] font-black tracking-[0.32em] uppercase text-[#09145c] mb-4 pb-3 border-b border-gray-100">
                  Executive Summary
                </p>
                <p className="text-gray-600 text-[14px] leading-[1.9]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  Peace Anchor Network (PAN) is a nationally rooted, non-governmental organization operating
                  across Somalia with a strong mandate to promote peace, protect civilians, and enhance
                  humanitarian access — particularly in hard-to-reach and underserved areas. Founded in response
                  to persistent gaps in service delivery, access constraints, and protection risks, PAN prioritizes
                  communities that are often inaccessible to traditional actors.
                </p>
                <p className="text-gray-600 text-[14px] leading-[1.9] mt-4" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  At the core of PAN's approach is the integration of dialogue-driven peacebuilding with practical,
                  field-based interventions. This includes facilitating safe movement, improving checkpoint systems,
                  and addressing structural barriers that hinder access to essential services. Guided by principles
                  of neutrality, accountability, and "Do No Harm," PAN delivers sustainable, inclusive, and
                  high-impact interventions contributing to long-term peace and stability in Somalia.
                </p>
              </div>

              {/* Vision & Mission side-by-side */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="border border-gray-200 bg-[#09145c] p-6">
                  <p className="text-white/50 text-[10px] font-black tracking-[0.3em] uppercase mb-3">Our Vision</p>
                  <p
                    className="text-white text-[14px] leading-[1.75]"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    A peaceful, secure, and accessible Somalia where civilians are protected, communities
                    and security actors trust one another, and all people can move freely without fear.
                  </p>
                </div>
                <div className="border border-gray-200 bg-gray-50 p-6">
                  <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase mb-3">Our Mission</p>
                  <p
                    className="text-gray-600 text-[14px] leading-[1.75]"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    To promote sustainable peace, strengthen civilian protection, and enhance safe
                    humanitarian access through inclusive, conflict-sensitive approaches.
                  </p>
                </div>
              </div>

              {/* Background context */}
              <div>
                <p className="text-[10px] font-black tracking-[0.32em] uppercase text-[#09145c] mb-4 pb-3 border-b border-gray-100">
                  Background & Context
                </p>
                <div className="space-y-3">
                  {[
                    "Somalia continues to face a complex humanitarian and security environment shaped by prolonged conflict, political fragility, and limited service delivery systems — particularly acute in remote areas.",
                    "Civilians face significant risks including insecurity, restricted movement, and limited access to healthcare, education, and protection mechanisms.",
                    "Checkpoint-related challenges restrict mobility. Inconsistent procedures and lack of oversight lead to delays, protection risks, and reduced community trust.",
                    "The presence of landmines and unexploded ordnance (UXO) continues to pose serious threats, particularly in rural and previously conflict-affected areas.",
                    "Despite these challenges, Somali communities demonstrate resilience and strong willingness to engage in solutions that promote peace and stability.",
                  ].map((text, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 bg-[#09145c]/8 flex items-center justify-center text-[9px] font-black text-[#09145c] flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="text-gray-600 text-[13px] leading-[1.8]">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-5">
              {/* Quick facts */}
              <div className="border border-gray-200">
                <div className="bg-[#09145c] px-5 py-3">
                  <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Quick Facts</p>
                </div>
                <div className="divide-y divide-gray-100">
                  {[
                    { label: "Type", value: "Non-Governmental Organization" },
                    { label: "Founded", value: "Response to Somalia Crisis" },
                    { label: "Coverage", value: "Nationwide · All Somalia Regions" },
                    { label: "Focus", value: "Hard-to-Reach & Underserved Areas" },
                    { label: "Approach", value: "Community-Centered, Conflict-Sensitive" },
                    { label: "Principles", value: "Neutrality · Accountability · Do No Harm" },
                  ].map((f) => (
                    <div key={f.label} className="px-5 py-3 flex flex-col sm:flex-row sm:items-start gap-1">
                      <span className="text-[10px] font-black tracking-[0.18em] uppercase text-gray-400 w-28 flex-shrink-0">
                        {f.label}
                      </span>
                      <span className="text-[12px] text-gray-700 font-medium">{f.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Beneficiaries */}
              <div className="border border-gray-200">
                <div className="bg-gray-50 border-b border-gray-200 px-5 py-3">
                  <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase">Target Beneficiaries</p>
                </div>
                <div className="p-5 space-y-2">
                  {[
                    "Security forces & checkpoint personnel",
                    "Internally Displaced Persons (IDPs)",
                    "Women, youth & community elders",
                    "Local leaders & civil society",
                    "Host communities in remote areas",
                  ].map((b) => (
                    <div key={b} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#09145c] flex-shrink-0" />
                      <span className="text-[12px] text-gray-600">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-[#09145c] p-6">
                <p className="text-white font-bold text-[14px] mb-2" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  Partner with PAN
                </p>
                <p className="text-white/60 text-[12px] leading-relaxed mb-4">
                  We collaborate with communities, governments, NGOs, UN agencies, and development partners.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] px-5 py-2.5 hover:bg-gray-100 transition-colors duration-150"
                >
                  Get in Touch
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* PROGRAMS */}
        {activeTab === "Programs" && (
          <div>
            <div className="mb-8">
              <p className="text-[10px] font-black tracking-[0.32em] uppercase text-[#09145c] mb-2">Program Areas</p>
              <p className="text-gray-500 text-[13px] max-w-2xl">
                PAN's work spans eight integrated program areas designed to address the interconnected
                challenges facing Somali communities.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-0 border border-gray-200 divide-y divide-gray-200">
              {PROGRAM_AREAS.map((p, i) => (
                <div
                  key={p.title}
                  className={`p-6 flex items-start gap-4 hover:bg-gray-50 transition-colors duration-150 group ${
                    i % 2 === 0 ? "sm:border-r sm:border-gray-200" : ""
                  }`}
                >
                  <div className="w-9 h-9 bg-[#09145c]/8 flex items-center justify-center text-[#09145c] flex-shrink-0 group-hover:bg-[#09145c] group-hover:text-white transition-colors duration-200">
                    {p.icon}
                  </div>
                  <div>
                    <p className="text-[#09145c] text-[12px] font-black uppercase tracking-[0.1em] mb-1.5">
                      {p.title}
                    </p>
                    <p className="text-gray-500 text-[12px] leading-[1.75]">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STRATEGIC OBJECTIVES */}
        {activeTab === "Strategic Objectives" && (
          <div className="grid lg:grid-cols-[1fr_340px] gap-12">
            <div>
              <p className="text-[10px] font-black tracking-[0.32em] uppercase text-[#09145c] mb-2">Strategic Objectives</p>
              <p className="text-gray-500 text-[13px] mb-8 max-w-xl">
                PAN's ten strategic objectives guide all programming and partnerships across Somalia.
              </p>
              <div className="space-y-0 border border-gray-200 divide-y divide-gray-100">
                {STRATEGIC_OBJECTIVES.map((obj, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors duration-100">
                    <span className="w-7 h-7 bg-[#09145c] text-white text-[11px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-gray-700 text-[13px] leading-[1.75] pt-0.5">{obj}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Implementation approach */}
            <div className="space-y-5">
              <div className="border border-gray-200">
                <div className="bg-[#09145c] px-5 py-3">
                  <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">Implementation Approach</p>
                </div>
                <div className="p-5 space-y-4">
                  {[
                    { label: "Community-Centered", desc: "Programs designed with active community participation, ensuring relevance and local ownership." },
                    { label: "Conflict-Sensitive", desc: "All interventions are assessed for potential conflict impacts and designed to do no harm." },
                    { label: "Data-Driven", desc: "Evidence from field data collection informs programming decisions and resource allocation." },
                    { label: "Adaptive", desc: "Flexible and responsive methods suited to dynamic, high-risk environments." },
                  ].map((a) => (
                    <div key={a.label} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-[#09145c] flex-shrink-0 mt-1.5" />
                      <div>
                        <p className="text-[#09145c] text-[11px] font-black uppercase tracking-[0.12em]">{a.label}</p>
                        <p className="text-gray-500 text-[12px] leading-relaxed mt-0.5">{a.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-gray-200">
                <div className="bg-gray-50 border-b border-gray-200 px-5 py-3">
                  <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase">Partnerships</p>
                </div>
                <div className="p-5">
                  <p className="text-gray-500 text-[12px] leading-[1.75]">
                    PAN collaborates with communities, government institutions, NGOs, UN agencies, and
                    development partners. These partnerships strengthen coordination, leverage expertise,
                    and maximize impact across all program areas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VALUES */}
        {activeTab === "Values" && (
          <div>
            <div className="mb-8">
              <p className="text-[10px] font-black tracking-[0.32em] uppercase text-[#09145c] mb-2">Core Values</p>
              <p className="text-gray-500 text-[13px] max-w-2xl">
                These principles guide every decision, partnership, and field intervention PAN undertakes.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
              {CORE_VALUES.map((v, i) => (
                <div key={v.label} className="bg-white p-7 group hover:bg-[#09145c] transition-colors duration-200">
                  <span className="block text-gray-200 text-5xl font-black mb-4 leading-none group-hover:text-white/15 transition-colors duration-200"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[#09145c] text-[13px] font-black uppercase tracking-[0.12em] mb-2 group-hover:text-white transition-colors duration-200">
                    {v.label}
                  </p>
                  <p className="text-gray-400 text-[12px] group-hover:text-white/60 transition-colors duration-200">{v.short}</p>
                </div>
              ))}
            </div>

            {/* Commitment statement */}
            <div className="mt-8 border border-gray-200 bg-gray-50 p-7 flex items-start gap-4">
              <div className="w-1 h-12 bg-[#09145c] flex-shrink-0" />
              <div>
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase mb-2">Organizational Commitment</p>
                <p className="text-gray-600 text-[14px] leading-[1.8]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  PAN is committed to transparency, accountability, professionalism, and inclusion in all its operations.
                  Our work is grounded in ethical practice and an unwavering belief that sustainable peace can only be
                  achieved through community ownership and trust.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}