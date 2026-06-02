"use client";

import { useState } from "react";

interface OrgNode {
  title: string;
  subtitle?: string;
  level: "board" | "executive" | "director" | "unit";
  icon: string;
  description: string;
  children?: OrgNode[];
}

const orgStructure: OrgNode = {
  title: "Board of Directors",
  subtitle: "Governing Body",
  level: "board",
  icon: "⚖️",
  description: "Strategic oversight, fiduciary accountability, and organizational integrity.",
  children: [
    {
      title: "Executive Director",
      subtitle: "Chief Executive",
      level: "executive",
      icon: "🏛️",
      description: "Leads overall strategy, operations, and external representation.",
      children: [
        {
          title: "Deputy Executive Director",
          subtitle: "Operations & Programs",
          level: "director",
          icon: "📋",
          description: "Oversees day-to-day operations and program delivery coordination.",
          children: [
            { title: "Programs Department", subtitle: "Field Delivery", level: "unit", icon: "🕊️", description: "Designs and monitors field-based peace and humanitarian programs." },
            { title: "MEAL Unit", subtitle: "Monitoring & Learning", level: "unit", icon: "📊", description: "Ensures program quality, measures impact, and generates learning." },
            { title: "Finance & Administration", subtitle: "Resource Management", level: "unit", icon: "💼", description: "Manages organizational finances, compliance, and systems." }
          ]
        },
        {
          title: "Partnerships & Resource Mobilization",
          subtitle: "Donor Engagement",
          level: "director",
          icon: "🤝",
          description: "Leads fundraising, donor stewardship, and strategic partnerships.",
          children: [
            { title: "Communications & Advocacy", subtitle: "Voice & Visibility", level: "unit", icon: "📢", description: "Manages PAN's external communications and media relations." }
          ]
        }
      ]
    }
  ]
};

const badgeStyles: Record<OrgNode["level"], string> = {
  board: "bg-[#1a3d2b] text-white",
  executive: "bg-[#00a650] text-white",
  director: "bg-[#deeaf8] text-[#2d6a9f]",
  unit: "bg-[#fef3e2] text-[#c8780a]"
};

// Simplified Recursive Row
function OrgRow({ node, depth = 0 }: { node: OrgNode; depth?: number }) {
  const [isOpen, setIsOpen] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="w-full">
      {/* Node Row */}
      <div 
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 mb-2 bg-white rounded-xl border border-gray-100 shadow-sm transition-all duration-200 hover:border-gray-300 ${hasChildren ? "cursor-pointer" : ""}`}
        style={{ marginLeft: `${depth * 1.5}rem` }}
        onClick={() => hasChildren && setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4">
          <span className="text-2xl p-2 bg-gray-50 rounded-lg">{node.icon}</span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-gray-900 text-base">{node.title}</h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${badgeStyles[node.level]}`}>
                {node.level}
              </span>
            </div>
            {node.subtitle && <p className="text-xs text-gray-400 font-medium">{node.subtitle}</p>}
            <p className="text-xs text-gray-500 mt-1 max-w-xl">{node.description}</p>
          </div>
        </div>

        {hasChildren && (
          <div className="flex items-center gap-1 text-xs font-semibold text-gray-400 self-end sm:self-center">
            <span>{isOpen ? "Collapse" : "Expand"}</span>
            <svg className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        )}
      </div>

      {/* Children Layer */}
      {hasChildren && isOpen && (
        <div className="relative">
          {/* Subtle vertical alignment guide line */}
          <div 
            className="absolute left-0 top-0 bottom-2 w-0.5 bg-gray-100" 
            style={{ marginLeft: `${(depth * 1.5) + 1.25}rem` }}
          />
          {node.children!.map((child) => (
            <OrgRow key={child.title} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

// Main View Wrapper
export default function SimpleOrgChart() {
  return (
    <section className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight sm:text-3xl">
            Organizational Hierarchy
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            A clear view of our reporting structure and team ownership.
          </p>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
          <OrgRow node={orgStructure} />
        </div>
      </div>
    </section>
  );
}