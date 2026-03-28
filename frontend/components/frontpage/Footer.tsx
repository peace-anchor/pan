"use client";

import Link from "next/link";
import Image from "next/image";

const FOOTER_LINKS = [
  {
    heading: "Organization",
    links: [
      { label: "Who We Are", href: "/#about" },
      { label: "Vision & Mission", href: "/#about" },
      { label: "Core Values", href: "/#about" },
      { label: "Organizational Structure", href: "/#about" },
      { label: "Our Mandate", href: "/#about" },
    ],
  },
  {
    heading: "Programs",
    links: [
      { label: "Peacebuilding", href: "/#about" },
      { label: "Civilian Protection", href: "/#about" },
      { label: "Humanitarian Access", href: "/#about" },
      { label: "Mine Action Support", href: "/#about" },
      { label: "Data Collection & Analysis", href: "/#about" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Latest News", href: "/news" },
      { label: "Aid Programs", href: "/#aid" },
      { label: "Field Updates", href: "/news" },
      { label: "Reports & Publications", href: "/news" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Get in Touch", href: "/contact" },
      { label: "Partner With Us", href: "/contact" },
      { label: "Support Our Work", href: "/contact" },
      { label: "Media Enquiries", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t-4 border-[#09145c]">

      {/* ── UPPER FOOTER ── */}
      <div className="bg-[#09145c] text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10">

            {/* Brand column */}
            <div>
              <Link href="/" className="flex items-center gap-3 mb-6 w-fit group">
                <div className="relative w-12 h-12 bg-white/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                  <Image src="/pann.PNG" alt="PAN Logo" fill className="object-contain p-1" />
                </div>
                <div>
                  <p
                    className="text-white font-black text-[15px] tracking-[0.12em] uppercase leading-tight"
                    style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif" }}
                  >
                    Peace Anchor Network
                  </p>
                  <p className="text-white/40 text-[9px] tracking-[0.3em] uppercase font-semibold mt-0.5">
                    PAN · Somalia
                  </p>
                </div>
              </Link>

              <p className="text-white/60 text-[13px] leading-[1.75] mb-7 max-w-[260px]">
                A nationally rooted NGO committed to sustainable peace, civilian protection,
                and humanitarian access across Somalia.
              </p>

              {/* Contact block */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <svg className="w-3.5 h-3.5 text-white/40 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:info@peaceanchor.org" className="text-white/60 hover:text-white text-[12px] transition-colors">
                    info@peaceanchor.org
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-3.5 h-3.5 text-white/40 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+254703469944" className="text-white/60 hover:text-white text-[12px] transition-colors">
                    +254 703 469 944
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-3.5 h-3.5 text-white/40 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-white/60 text-[12px]">Somalia (Nationwide Operations)</span>
                </div>
              </div>
            </div>

            {/* Nav columns */}
            {FOOTER_LINKS.map((col) => (
              <div key={col.heading}>
                <p className="text-white/40 text-[10px] font-black tracking-[0.32em] uppercase mb-4 pb-3 border-b border-white/10">
                  {col.heading}
                </p>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-white/60 hover:text-white text-[12px] transition-colors duration-150 flex items-center gap-1.5 group/link"
                      >
                        <span className="w-0 group-hover/link:w-2.5 h-[1.5px] bg-white/40 transition-all duration-200 overflow-hidden rounded-full" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-400 text-[11px]">
              © {new Date().getFullYear()} Peace Anchor Network (PAN). All rights reserved.
            </p>

            <div className="flex items-center gap-1.5 text-gray-400 text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span>Active Operations · Somalia</span>
            </div>

            <div className="flex items-center gap-5">
              {[
                { label: "About", href: "/about" },
                { label: "News", href: "/news" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-gray-400 hover:text-[#09145c] text-[11px] font-semibold tracking-wide uppercase transition-colors duration-150"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}