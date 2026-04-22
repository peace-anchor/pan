"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about/story" },
      { label: "Core Values", href: "/values" },
      { label: "Team", href: "/about/team" },
    ],
  },
  {
    label: "Our Work",
    href: "/ourwork",
    children: [
      { label: "Peacebuilding", href: "/ourwork/peace" },
      { label: "Community Resilience", href: "/ourwork/comunity" },
      { label: "Youth & Women", href: "/ourwork/youth" },
      { label: "Conflict Resolution", href: "/ourwork/conflict" },
    ],
  },
  { label: "Where We Work", href: "/where-we-work" },
  { label: "Projects", href: "/projects" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "News & Stories", href: "/resources/news" },
      { label: "Gallery", href: "/resources/gallery" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

// ─────────────────────────────────────────────
// Each nav item with children manages its own
// open/close via a delay timeout so the cursor
// can travel from the trigger into the panel
// without the menu snapping shut.
// ─────────────────────────────────────────────
function NavItem({ link }: { link: (typeof navLinks)[0] }) {
  const [open, setOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const open_menu = () => {
    if (timeout.current) clearTimeout(timeout.current);
    setOpen(true);
  };
  const close_menu = () => {
    timeout.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);

  if (!link.children) {
    return (
      <Link
        href={link.href}
        className="flex items-center px-3 xl:px-4 py-2 text-sm font-medium text-[#2d2d2d] rounded-md
          transition-colors duration-200 hover:text-[#00a650] hover:bg-green-50"
      >
        {link.label}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={open_menu}
      onMouseLeave={close_menu}
    >
      {/* Trigger button */}
      <button
        className={`flex items-center gap-1 px-3 xl:px-4 py-2 text-sm font-medium rounded-md
          transition-colors duration-200 hover:text-[#00a650] hover:bg-green-50 ${
          open ? "text-[#00a650] bg-green-50" : "text-[#2d2d2d]"
        }`}
      >
        {link.label}
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Invisible bridge — no gap means no accidental close */}
      {open && (
        <div className="absolute left-0 top-full w-full h-3 z-50" />
      )}

      {/* Dropdown panel */}
      <div
        className={`absolute top-[calc(100%+4px)] left-0 w-52 bg-white rounded-xl shadow-xl border border-gray-100
          overflow-hidden z-50 transition-all duration-200 origin-top ${
          open
            ? "opacity-100 scale-y-100 pointer-events-auto"
            : "opacity-0 scale-y-95 pointer-events-none"
        }`}
      >
        <div className="py-2">
          {link.children.map((child) => (
            <Link
              key={child.label}
              href={child.href}
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#3d3d3d] hover:bg-green-50
                hover:text-[#00a650] transition-colors duration-150 group/item"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00a650] opacity-0 group-hover/item:opacity-100 transition-opacity flex-shrink-0" />
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Main Header
// ─────────────────────────────────────────────
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) { setMobileOpen(false); setMobileExpanded(null); }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      {/* ── TOP UTILITY BAR ── */}
      <div className="hidden lg:flex w-full bg-[#00a650] text-white text-sm justify-between items-center px-8 xl:px-16 py-2">
        <span className="tracking-wide font-light opacity-90">
          Building lasting peace across Somalia — one community at a time.
        </span>
        <div className="flex items-center gap-6">
          <a href="mailto:info@peaceanchor.org" className="flex items-center gap-1.5 hover:opacity-75 transition-opacity">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            info@peaceanchor.org
          </a>
          <a href="tel:+254703469944" className="flex items-center gap-1.5 hover:opacity-75 transition-opacity">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +254 703 469 944
          </a>
        </div>
      </div>

      {/* ── MAIN NAV ── */}
      <header className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-sm"}`}>
        <div className="flex items-center justify-between px-5 lg:px-8 xl:px-16 py-3 lg:py-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="relative w-12 h-12 lg:w-14 lg:h-14">
              <Image src="/logo.svg" alt="Peace Anchor Network Logo" fill className="object-contain" priority />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-[#1a3d2b] text-base lg:text-lg tracking-tight"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                Peace Anchor
              </span>
              <span className="text-[#00a650] text-xs lg:text-sm font-semibold tracking-widest uppercase">
                Network
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => (
              <NavItem key={link.label} link={link} />
            ))}
          </nav>

          {/* Donate CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/donate"
              className="hidden lg:inline-flex items-center gap-2 bg-[#00a650] text-white text-sm font-semibold px-5 py-2.5 rounded-full
                hover:bg-[#008c44] active:scale-95 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Donate
            </Link>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors gap-1.5"
            >
              <span className={`block h-0.5 w-6 bg-[#1a3d2b] rounded-full transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-6 bg-[#1a3d2b] rounded-full transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 bg-[#1a3d2b] rounded-full transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Accent gradient line */}
        <div className="h-0.5 w-full bg-gradient-to-r from-[#00a650] via-[#fff200] to-[#00a650]" />

        {/* ── MOBILE MENU ── */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 bg-white ${mobileOpen ? "max-h-[90vh] overflow-y-auto" : "max-h-0"}`}>
          <nav className="flex flex-col px-5 pt-3 pb-6 gap-1">
            {/* Contact info */}
            <div className="flex flex-col gap-2 mb-4 p-3 bg-green-50 rounded-xl">
              <a href="mailto:info@peaceanchor.org" className="flex items-center gap-2 text-xs text-[#00a650] font-medium">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@peaceanchor.org
              </a>
              <a href="tel:+254703469944" className="flex items-center gap-2 text-xs text-[#00a650] font-medium">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +254 703 469 944
              </a>
            </div>

            {navLinks.map((link) => (
              <div key={link.label}>
                {link.children ? (
                  <>
                    <button
                      onClick={() => setMobileExpanded((v) => v === link.label ? null : link.label)}
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-[#1a3d2b] rounded-xl hover:bg-green-50 transition-colors"
                    >
                      {link.label}
                      <svg className={`w-4 h-4 text-[#00a650] transition-transform duration-200 ${mobileExpanded === link.label ? "rotate-180" : ""}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <div className={`overflow-hidden transition-all duration-200 ${mobileExpanded === link.label ? "max-h-60" : "max-h-0"}`}>
                      <div className="pl-4 pb-1 flex flex-col gap-0.5">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#555] hover:text-[#00a650] hover:bg-green-50 rounded-lg transition-colors"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#00a650] flex-shrink-0" />
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center px-4 py-3 text-sm font-semibold text-[#1a3d2b] rounded-xl hover:bg-green-50 hover:text-[#00a650] transition-colors"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}

            <Link
              href="/donate"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 bg-[#00a650] text-white text-sm font-bold py-3.5 rounded-full hover:bg-[#008c44] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Donate Now
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}