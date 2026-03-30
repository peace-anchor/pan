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

function DonateModal({ onClose }: { onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("2749648392739264");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#09145c]/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-md shadow-2xl animate-[fadeSlideUp_0.25s_ease_forwards]">
        {/* Top accent bar */}
        <div className="h-[4px] bg-[#09145c]" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-gray-400 hover:text-[#09145c] transition-colors"
          aria-label="Close"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="px-8 pt-7 pb-8">
          {/* Header */}
          <div className="mb-6">
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[#c8922a] mb-1">Support Our Mission</p>
            <h2 className="text-[#09145c] font-black text-[22px] uppercase tracking-[0.08em] leading-tight" style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif" }}>
              Donate to<br />Peace Anchor Network
            </h2>
          </div>

          {/* Account Details Card */}
          <div className="bg-gray-50 border border-gray-200 mb-6">
            <div className="h-[2px] bg-[#09145c]/10" />
            <div className="px-5 py-5 space-y-4">

              {/* Account Name */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.24em] text-gray-400 mb-0.5">Account Name</p>
                  <p className="text-[13px] font-bold text-[#09145c] tracking-wide">Peace Anchor Network</p>
                </div>
                <div className="w-6 h-6 bg-[#09145c]/6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-[#09145c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>

              <div className="border-t border-gray-200" />

              {/* Bank */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.24em] text-gray-400 mb-0.5">Bank</p>
                  <p className="text-[13px] font-bold text-[#09145c] tracking-wide">KCB Bank</p>
                </div>
                <div className="w-6 h-6 bg-[#09145c]/6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-[#09145c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
              </div>

              <div className="border-t border-gray-200" />

              {/* Visa Account Number */}
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.24em] text-gray-400 mb-2">Visa Account Number</p>
                <div className="flex items-center justify-between gap-3 bg-white border border-gray-200 px-4 py-3">
                  <p className="text-[15px] font-black text-[#09145c] tracking-[0.2em] font-mono">
                    2749 6483 9273 9264
                  </p>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#c8922a] hover:text-[#09145c] transition-colors flex-shrink-0"
                  >
                    {copied ? (
                      <>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                        Copied
                      </>
                    ) : (
                      <>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Thank You Note */}
          <div className="border-l-[3px] border-[#c8922a] pl-4 py-1">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#c8922a] mb-1.5">A Note of Gratitude</p>
            <p className="text-[12px] text-gray-500 leading-relaxed">
              Every contribution no matter the size, brings us closer to peace, dignity, and
              lasting change for communities in Somalia. Your generosity fuels our work on the
              ground and gives hope to those who need it most. On behalf of the entire Peace
              Anchor Network family, <span className="text-[#09145c] font-bold">Thank You 💖</span>.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [latestOpen, setLatestOpen] = useState(false);
  const [mobileLatestOpen, setMobileLatestOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen || donateOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileOpen, donateOpen]);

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

              <Link href="/about#what-we-do" className="relative h-full flex items-center px-5 text-[12px] font-bold uppercase tracking-[0.1em] text-gray-600 hover:text-[#09145c] transition-colors border-r border-gray-100 group">
                What We Do
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#09145c] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </Link>

              <Link href="/#where we work" className="relative h-full flex items-center px-5 text-[12px] font-bold uppercase tracking-[0.1em] text-gray-600 hover:text-[#09145c] transition-colors border-r border-gray-100 group">
                Where We Work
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

              {/* Donate — opens modal */}
              <button
                onClick={() => setDonateOpen(true)}
                className="relative h-full flex items-center px-5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#c8922a] hover:text-[#09145c] transition-colors border-r border-gray-100 group"
              >
                Donate
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#c8922a] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </button>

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

                <div className="border-t border-gray-100 pt-2">
                  <Link href="/about#what-we-do" className="block py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-gray-700 hover:text-[#09145c]" onClick={() => setMobileOpen(false)}>
                    What We Do
                  </Link>
                </div>

                <div className="border-t border-gray-100 pt-2">
                  <Link href="/where-we-work" className="block py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-gray-700 hover:text-[#09145c]" onClick={() => setMobileOpen(false)}>
                    Where We Work
                  </Link>
                </div>

                {/* Sidebar Accordion */}
                <div className="border-t border-gray-100 pt-2">
                  <button className="w-full flex items-center justify-between py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-gray-700" onClick={() => setMobileLatestOpen((v) => !v)}>
                    Latest
                    <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${mobileLatestOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${mobileLatestOpen ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                    <div className="pl-4 flex flex-col gap-2 border-l-2 border-[#09145c]/10">
                      {LATEST_LINKS.map((item) => (
                        <Link key={item.label} href={item.href} className="py-2 text-[12px] font-semibold text-gray-500 hover:text-[#09145c]" onClick={() => { setMobileOpen(false); }}>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Donate — opens modal from mobile sidebar */}
                <div className="border-t border-gray-100 pt-2">
                  <button
                    className="block w-full text-left py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-[#c8922a] hover:text-[#09145c]"
                    onClick={() => { setMobileOpen(false); setDonateOpen(true); }}
                  >
                    Donate
                  </button>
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

      {/* Donate Modal */}
      {donateOpen && <DonateModal onClose={() => setDonateOpen(false)} />}
    </>
  );
}