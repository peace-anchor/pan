"use client";

import { useState } from "react";
import Link from "next/link";


const AID_PROGRAMS = [
  {
    id: "food",
    num: "01",
    category: "Emergency Relief",
    title: "Emergency Food & Nutrition Assistance",
    summary:
      "Providing life-saving food packages and nutritional support to acutely food-insecure households in hard-to-reach and conflict-affected areas.",
    coverage: "Nationwide, prioritising IDP settlements",
    beneficiaries: "Households facing acute food insecurity",
    modality: "In-kind food parcels, cash transfers",
    status: "Active",
    statusColor: "green",
    details:
      "PAN coordinates with WFP and food security clusters to deliver emergency food assistance to populations cut off from markets and services. Distributions are conducted through community-based distribution points with gender-sensitive registration systems to ensure households most at risk are prioritised. Nutritional screening is conducted alongside distributions to identify and refer children under five and pregnant/lactating women for targeted nutrition support.",
  },
  {
    id: "protection",
    num: "02",
    category: "Protection",
    title: "Civilian Protection & Referral Services",
    summary:
      "Identifying, monitoring, and responding to protection risks for civilians — particularly IDPs, women, and children — through referral pathways and direct assistance.",
    coverage: "Conflict-affected and displacement-affected areas",
    beneficiaries: "IDPs, women, children, at-risk individuals",
    modality: "Case management, referrals, legal aid linkage",
    status: "Active",
    statusColor: "green",
    details:
      "PAN's protection programme operates through a network of community protection monitors trained to identify and document incidents of displacement, GBV, child protection risks, and other protection concerns. Monitored cases are linked to appropriate referral pathways including legal aid, psychosocial support, shelter, and health services. PAN also runs safe spaces in selected displacement sites for women and girls.",
  },
  {
    id: "wash",
    num: "03",
    category: "WASH",
    title: "Water, Sanitation & Hygiene (WASH)",
    summary:
      "Restoring and improving access to safe water and basic sanitation for displaced and conflict-affected populations in underserved areas.",
    coverage: "IDP sites, rural communities, hard-to-reach areas",
    beneficiaries: "Displaced and host community households",
    modality: "Borehole rehabilitation, hygiene kits, training",
    status: "Active",
    statusColor: "green",
    details:
      "PAN rehabilitates non-functional water points, distributes hygiene kits, and conducts community hygiene promotion sessions in target areas. All WASH interventions are designed with community water management committees to ensure sustainability beyond the project period. In emergency situations, PAN deploys water trucking to bridge gaps while permanent infrastructure is restored.",
  },
  {
    id: "shelter",
    num: "04",
    category: "Shelter & NFI",
    title: "Emergency Shelter & Non-Food Items",
    summary:
      "Providing emergency shelter materials and essential household items to newly displaced families and the most vulnerable households in displacement sites.",
    coverage: "Active displacement sites and new displacement areas",
    beneficiaries: "Newly displaced families, extremely vulnerable households",
    modality: "Shelter kits, NFI packages, cash-for-shelter",
    status: "Active",
    statusColor: "green",
    details:
      "PAN provides emergency shelter kits including tarpaulins, rope, and tools to newly displaced households. Where markets are functional, cash-based modalities are used to support displaced households to access locally available materials. NFI packages include essential household items such as blankets, cooking sets, and jerry cans. All distributions are conducted following cluster standards with community-based targeting processes.",
  },
  {
    id: "livelihoods",
    num: "05",
    category: "Livelihoods",
    title: "Livelihoods Recovery & Economic Inclusion",
    summary:
      "Supporting vulnerable households to rebuild livelihoods, access economic opportunities, and reduce dependency on humanitarian aid through skills training and small grants.",
    coverage: "Stabilising displacement sites and return areas",
    beneficiaries: "Vulnerable women, youth, returnee households",
    modality: "Vocational training, small grants, market linkages",
    status: "Expanding",
    statusColor: "blue",
    details:
      "PAN's livelihoods programme combines vocational skills training with small business grants and market linkages to support sustainable income generation. Programmes prioritise women-headed households, youth, and persons with disabilities. Training is delivered through community-based vocational hubs, and graduates receive seed grants and ongoing business mentorship to establish viable livelihoods.",
  },
  {
    id: "health",
    num: "06",
    category: "Health",
    title: "Health Access & Community Health Promotion",
    summary:
      "Improving access to primary healthcare for underserved communities by supporting community health workers and facilitating referrals to health facilities.",
    coverage: "Hard-to-reach communities with limited health facility access",
    beneficiaries: "All community members, prioritising women and children",
    modality: "CHW support, referral facilitation, health education",
    status: "Pilot",
    statusColor: "amber",
    details:
      "PAN trains and supports community health workers (CHWs) to provide basic health education, conduct community-level screening for malnutrition and common illnesses, and facilitate referrals to the nearest available health facilities. In communities with no health facility access, PAN advocates for mobile health outreach and coordinates with health actors to establish regular service points.",
  },
];

const AID_CATEGORIES = ["All", "Emergency Relief", "Protection", "WASH", "Shelter & NFI", "Livelihoods", "Health"];

const STATUS_STYLES: Record<string, string> = {
  green: "bg-green-50 text-green-700 border border-green-200",
  blue: "bg-blue-50 text-blue-700 border border-blue-200",
  amber: "bg-amber-50 text-amber-700 border border-amber-200",
};

const HOW_TO_ACCESS = [
  {
    step: "01",
    title: "Community Registration",
    desc: "Communities or individuals can register for assistance through PAN's local field teams or community focal points present in target areas.",
  },
  {
    step: "02",
    title: "Vulnerability Assessment",
    desc: "Registered households undergo a needs and vulnerability assessment to prioritise assistance to those most at risk.",
  },
  {
    step: "03",
    title: "Programme Enrolment",
    desc: "Eligible households are enrolled in the appropriate programme based on their needs, and receive information about entitlements and processes.",
  },
  {
    step: "04",
    title: "Assistance Delivery",
    desc: "Assistance is delivered directly to enrolled households through secure, community-based distribution or digital transfer systems.",
  },
];

function AidCard({ program, onExpand, isExpanded }: {
  program: typeof AID_PROGRAMS[0];
  onExpand: () => void;
  isExpanded: boolean;
}) {
  return (
    <div className={`border border-gray-200 bg-white transition-all duration-200 ${isExpanded ? "border-[#09145c]/30" : "hover:border-gray-300"}`}>
      {/* Card header */}
      <button
        onClick={onExpand}
        className="w-full flex items-start gap-4 p-6 text-left group hover:bg-gray-50/60 transition-colors duration-150"
      >
        {/* Number */}
        <span
          className="text-[#09145c]/12 text-4xl font-black leading-none flex-shrink-0 mt-0.5 group-hover:text-[#09145c]/20 transition-colors"
          style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
        >
          {program.num}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-[9px] font-black tracking-[0.22em] uppercase bg-[#09145c]/8 text-[#09145c] px-2.5 py-1">
              {program.category}
            </span>
            <span className={`text-[9px] font-black tracking-[0.18em] uppercase px-2.5 py-1 ${STATUS_STYLES[program.statusColor]}`}>
              {program.status}
            </span>
          </div>
          <h3
            className="text-[#09145c] text-[14px] font-black uppercase tracking-[0.06em] leading-snug mb-2 group-hover:underline decoration-[#09145c]/25 underline-offset-2"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
            {program.title}
          </h3>
          <p className="text-gray-500 text-[12px] leading-[1.75]">{program.summary}</p>
        </div>

        {/* Toggle icon */}
        <svg
          className={`w-4 h-4 text-gray-400 flex-shrink-0 mt-1 transition-transform duration-200 ${isExpanded ? "rotate-180 text-[#09145c]" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Expanded detail */}
      <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? "max-h-[600px]" : "max-h-0"}`}>
        <div className="px-6 pb-7 border-t border-gray-100">
          {/* Quick facts row */}
          <div className="grid sm:grid-cols-3 gap-0 border border-gray-100 divide-y sm:divide-y-0 sm:divide-x divide-gray-100 my-5">
            {[
              { label: "Geographic Coverage", value: program.coverage },
              { label: "Target Beneficiaries", value: program.beneficiaries },
              { label: "Delivery Modality", value: program.modality },
            ].map((f) => (
              <div key={f.label} className="px-4 py-3">
                <p className="text-[9px] font-black tracking-[0.22em] uppercase text-gray-400 mb-0.5">{f.label}</p>
                <p className="text-[12px] text-gray-700 font-medium">{f.value}</p>
              </div>
            ))}
          </div>

          {/* Detail text */}
          <p className="text-gray-600 text-[13px] leading-[1.85]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
            {program.details}
          </p>

          {/* Footer action */}
          <div className="mt-5 flex items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#09145c] text-white text-[10px] font-black uppercase tracking-[0.16em] px-5 py-2.5 hover:bg-[#0d1e85] transition-colors duration-150"
            >
              Enquire About This Programme
            </Link>
            <Link
              href="/contact"
              className="text-[#09145c] text-[10px] font-black uppercase tracking-[0.16em] hover:underline underline-offset-2 transition-all"
            >
              Partner With Us →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Aid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>("food"); // open first by default

  const filtered = AID_PROGRAMS.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <section id="aid" className="w-full bg-white">

      {/* ══ SECTION HEADER ══ */}
      <div className="border-y border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10">
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end">
            <div className="flex items-start gap-5">
              <div className="w-1.5 h-16 bg-[#09145c] flex-shrink-0 mt-1" />
              <div>
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.4em] uppercase mb-1">
                  Aid & Humanitarian Programmes
                </p>
                <h2
                  className="text-[#09145c] text-3xl md:text-4xl font-extrabold leading-tight"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  Aid Programs
                </h2>
                <p className="text-gray-500 text-[13px] mt-2 max-w-xl leading-relaxed">
                  PAN delivers targeted humanitarian assistance across six programme areas to the most
                  vulnerable populations in Somalia prioritising hard-to-reach and conflict-affected communities.
                </p>
              </div>
            </div>

            {/* Summary counter */}
            <div className="hidden lg:grid grid-cols-3 gap-px bg-gray-200 border border-gray-200">
              {[
                { v: "6", l: "Aid Programs" },
                { v: "4", l: "Active" },
                { v: "Nationwide", l: "Coverage" },
              ].map((s) => (
                <div key={s.l} className="bg-white px-5 py-4 text-center">
                  <p className="text-[#09145c] text-xl font-black leading-none"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                    {s.v}
                  </p>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ CATEGORY FILTER ══ */}
      <div className="border-b border-gray-200 bg-white sticky top-[100px] z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex overflow-x-auto scrollbar-hide">
            {AID_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setExpandedId(null); }}
                className={`flex-shrink-0 px-4 py-4 text-[11px] font-black uppercase tracking-[0.14em] border-b-[3px] transition-colors duration-150 whitespace-nowrap ${
                  activeCategory === cat
                    ? "border-[#09145c] text-[#09145c]"
                    : "border-transparent text-gray-400 hover:text-[#09145c] hover:border-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══ MAIN CONTENT ══ */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-12">
        <div className="grid lg:grid-cols-[1fr_320px] gap-10">

          {/* Aid program list */}
          <div className="space-y-4">
            {filtered.length === 0 ? (
              <div className="border border-dashed border-gray-200 py-16 text-center">
                <p className="text-gray-400 text-[13px] font-semibold">No programmes in this category</p>
              </div>
            ) : (
              filtered.map((program) => (
                <AidCard
                  key={program.id}
                  program={program}
                  isExpanded={expandedId === program.id}
                  onExpand={() => setExpandedId(expandedId === program.id ? null : program.id)}
                />
              ))
            )}
          </div>

          {/* Right sidebar */}
          <div className="space-y-5">

            {/* How to access */}
            <div className="border border-gray-200">
              <div className="bg-[#09145c] px-5 py-3">
                <p className="text-white text-[10px] font-black tracking-[0.3em] uppercase">
                  How to Access Aid
                </p>
              </div>
              <div className="divide-y divide-gray-100">
                {HOW_TO_ACCESS.map((s) => (
                  <div key={s.step} className="flex items-start gap-3 px-5 py-4">
                    <span className="w-7 h-7 bg-[#09145c] text-white text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                      {s.step}
                    </span>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#09145c] mb-0.5">{s.title}</p>
                      <p className="text-[11px] text-gray-500 leading-[1.7]">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="border border-gray-200 bg-gray-50 px-5 py-4">
              <p className="text-[10px] font-black tracking-[0.28em] uppercase text-gray-500 mb-3">Programme Status</p>
              <div className="space-y-2">
                {[
                  { label: "Active", color: "green", desc: "Fully operational" },
                  { label: "Expanding", color: "blue", desc: "Scaling to new areas" },
                  { label: "Pilot", color: "amber", desc: "Testing phase" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-3">
                    <span className={`text-[9px] font-black tracking-[0.18em] uppercase px-2 py-0.5 ${STATUS_STYLES[s.color]}`}>
                      {s.label}
                    </span>
                    <span className="text-[11px] text-gray-500">{s.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Principles */}
            <div className="border-l-4 border-[#09145c] bg-[#09145c]/4 p-5">
              <p className="text-[10px] font-black tracking-[0.24em] uppercase text-[#09145c] mb-2">
                Delivery Principles
              </p>
              <p className="text-gray-600 text-[12px] leading-[1.75]">
                All PAN aid programmes are delivered in accordance with humanitarian principles of
                <strong className="font-bold text-[#09145c]"> humanity, neutrality, impartiality, </strong>
                and independence. Assistance is allocated based solely on need.
              </p>
            </div>

            {/* Contact CTA */}
            <div className="bg-[#09145c] p-6">
              <p
                className="text-white font-extrabold text-[15px] mb-2"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Need assistance or want to refer a community?
              </p>
              <p className="text-white/55 text-[12px] leading-relaxed mb-4">
                Contact our field teams or operations centre to discuss access, referrals, or partnerships.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] px-5 py-2.5 hover:bg-gray-100 transition-colors duration-150"
              >
                Contact PAN
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Partners note */}
            <div className="border border-gray-200 px-5 py-4">
              <p className="text-[10px] font-black tracking-[0.28em] uppercase text-gray-500 mb-2">
                Programme Partners
              </p>
              <p className="text-gray-500 text-[12px] leading-relaxed">
                PAN implements aid programmes in partnership with UN agencies, INGOs, local
                organisations, government institutions, and community structures to maximise reach and impact.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ══ BOTTOM STRIP ══ */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-[12px]">
              All programmes target the most vulnerable populations in Somalia.
              Assistance is allocated on the basis of need, without discrimination.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[11px] text-gray-400 font-semibold">4 programmes currently active</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}