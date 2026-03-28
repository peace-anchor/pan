"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const LATEST_LINKS = [
  {
    label: "News",
    href: "/news",
    desc: "Latest updates & field stories",
  },
  {
    label: "Aid Programs",
    href: "/aid",
    desc: "Humanitarian support initiatives",
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [latestOpen, setLatestOpen] = useState(false);
  const [mobileLatestOpen, setMobileLatestOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileOpen]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLatestOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_2px_12px_rgba(9,20,92,0.10)]" : "border-b border-gray-200"
        }`}
      >
        {/* Top identity bar */}
        <div className="bg-[#09145c] text-white hidden md:block">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between h-8">
            <span className="text-[10px] font-bold tracking-[0.28em] uppercase text-white/60">
              Peace Anchor Network — Somalia
            </span>
            <div className="flex items-center gap-5">
              <a href="mailto:info@peaceanchor.org" className="text-white/55 hover:text-white text-[10px] tracking-wide transition-colors duration-150 flex items-center gap-1.5">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                info@peaceanchor.org
              </a>
              <a href="tel:+254703469944" className="text-white/55 hover:text-white text-[10px] tracking-wide transition-colors duration-150 flex items-center gap-1.5">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                +254 703 469 944
              </a>
            </div>
          </div>
        </div>

        {/* Main nav bar */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-[68px]">
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <div className="relative w-10 h-10 md:w-11 md:h-11 flex-shrink-0 overflow-hidden">
                <Image src="/pann.PNG" alt="Peace Anchor Network" fill className="object-contain" priority />
              </div>
              <div>
                <p className="text-[#09145c] font-black text-[13px] md:text-[14px] tracking-[0.1em] uppercase leading-tight" style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif" }}>
                  Peace Anchor Network
                </p>
                <p className="text-gray-400 text-[9px] tracking-[0.28em] uppercase font-semibold">PAN · Somalia</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center h-full">
              <Link href="/about" className="relative h-full flex items-center px-5 text-[12px] font-bold uppercase tracking-[0.1em] text-gray-600 hover:text-[#09145c] transition-colors border-r border-gray-100 first:border-l group">
                Who We Are
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#09145c] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </Link>

              {/* Latest Dropdown (Desktop) */}
              <div ref={dropdownRef} className="relative h-full flex items-center border-r border-gray-100" onMouseEnter={() => { if (hoverTimer.current) clearTimeout(hoverTimer.current); setLatestOpen(true); }} onMouseLeave={() => { hoverTimer.current = setTimeout(() => setLatestOpen(false), 120); }}>
                <button className={`relative h-full flex items-center gap-1.5 px-5 text-[12px] font-bold uppercase tracking-[0.1em] transition-colors group ${latestOpen ? "text-[#09145c]" : "text-gray-600 hover:text-[#09145c]"}`}>
                  Latest
                  <svg className={`w-3 h-3 transition-transform duration-200 ${latestOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                  <span className={`absolute bottom-0 left-0 right-0 h-[3px] bg-[#09145c] transition-transform duration-200 origin-left ${latestOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </button>
                <div className={`absolute top-full left-0 min-w-[260px] bg-white border border-gray-200 shadow-lg transition-all duration-200 origin-top ${latestOpen ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 pointer-events-none -translate-y-1"}`}>
                  <div className="h-[3px] bg-[#09145c]" />
                  {LATEST_LINKS.map((item, i) => (
                    <Link key={item.label} href={item.href} className="flex items-start gap-3 px-5 py-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0" onClick={() => setLatestOpen(false)}>
                      <span className="w-5 h-5 bg-[#09145c]/8 flex items-center justify-center text-[10px] font-black text-[#09145c] mt-0.5">{i + 1}</span>
                      <div>
                        <p className="text-[12px] font-bold text-[#09145c] uppercase tracking-[0.12em]">{item.label}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">{item.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="ml-5">
                <Link href="/contact" className="bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.14em] px-5 py-2.5 hover:bg-[#0d1e85] transition-colors">
                  Get Involved
                </Link>
              </div>
            </nav>

            {/* Mobile hamburger button */}
            <button
              className="md:hidden z-[60] w-9 h-9 flex flex-col items-center justify-center gap-[5px] hover:bg-gray-100 transition-colors rounded relative"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-[2px] bg-[#09145c] rounded-full transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`block w-5 h-[2px] bg-[#09145c] rounded-full transition-all duration-300 ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block w-5 h-[2px] bg-[#09145c] rounded-full transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </button>
          </div>
        </div>

        {/* MOBILE SIDEBAR MODAL */}
        <div className={`md:hidden fixed inset-0 z-[55] transition-opacity duration-300 ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
          {/* Overlay/Backdrop */}
          <div className="absolute inset-0 bg-[#09145c]/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          
          {/* Sidebar Panel */}
          <div className={`absolute top-0 right-0 w-[280px] h-full bg-white shadow-2xl transition-transform duration-300 ease-in-out ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>
            <div className="flex flex-col h-full">
              {/* Sidebar Header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <span className="text-[10px] font-black text-[#09145c] uppercase tracking-widest">Navigation</span>
              </div>

              {/* Sidebar Links */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
                <Link href="/about" className="block py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-gray-700 hover:text-[#09145c]" onClick={() => setMobileOpen(false)}>
                  Who We Are
                </Link>

                {/* Sidebar Accordion */}
                <div className="border-t border-gray-100 pt-2">
                  <button className="w-full flex items-center justify-between py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-gray-700" onClick={() => setMobileLatestOpen((v) => !v)}>
                    Latest
                    <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${mobileLatestOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${mobileLatestOpen ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                    <div className="pl-4 flex flex-col gap-2 border-l-2 border-[#09145c]/10">
                      {LATEST_LINKS.map((item, i) => (
                        <Link key={item.label} href={item.href} className="py-2 text-[12px] font-semibold text-gray-500 hover:text-[#09145c]" onClick={() => { setMobileOpen(false); }}>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar Footer */}
              <div className="p-6 bg-gray-50 border-t border-gray-100">
                <Link href="/contact" className="block w-full text-center bg-[#09145c] text-white text-[12px] font-black uppercase tracking-[0.14em] py-4 shadow-lg active:scale-95 transition-all" onClick={() => setMobileOpen(false)}>
                  Get Involved
                </Link>
                <div className="mt-6 flex flex-col gap-2 opacity-60">
                   <a href="mailto:info@peaceanchor.org" className="text-[10px] font-bold uppercase tracking-wider text-[#09145c]">info@peaceanchor.org</a>
                   <a href="tel:+254703469944" className="text-[10px] font-bold uppercase tracking-wider text-[#09145c]">+254 703 469 944</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content overlap */}
      <div className="h-16 md:h-[100px]" />
    </>
  );
}