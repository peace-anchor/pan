"use client";

import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  {
    heading: "About",
    links: [
      { label: "Our Story", href: "/about/story" },
      { label: "Mission & Vision", href: "/about/mission" },
      { label: "Core Values", href: "/about/values" },
      { label: "Team", href: "/about/team" },
      { label: "Organizational Structure", href: "/about/structure" },
    ],
  },
  {
    heading: "Our Work",
    links: [
      { label: "Peacebuilding", href: "/our-work/peacebuilding" },
      { label: "Civilian Protection", href: "/our-work/protection" },
      { label: "Community Resilience", href: "/our-work/resilience" },
      { label: "Youth & Women", href: "/our-work/youth-women" },
      { label: "Conflict Resolution", href: "/our-work/conflict-resolution" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "News & Stories", href: "/resources/news" },
      { label: "Reports", href: "/resources/reports" },
      { label: "Gallery", href: "/resources/gallery" },
      { label: "Career Opportunities", href: "/resources/careers" },
      { label: "Tenders", href: "/resources/tenders" },
    ],
  },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0d2618] text-white">

      {/* ── MAIN FOOTER BODY ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Logo + name */}
            <Link href="/" className="flex items-center gap-3 w-fit">
              <div className="relative w-12 h-12 bg-white rounded-xl p-1.5 flex-shrink-0">
                <Image src="/logo.svg" alt="Peace Anchor Network Logo" fill className="object-contain p-1" />
              </div>
              <div className="flex flex-col leading-tight">
                <span
                  className="font-bold text-white text-base tracking-tight"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Peace Anchor
                </span>
                <span className="text-[#00a650] text-xs font-bold tracking-widest uppercase">Network</span>
              </div>
            </Link>

            <p className="text-white/55 text-sm leading-relaxed max-w-xs">
              A nationally rooted NGO operating across Somalia with a mandate to promote peace,
              protect civilians, and enhance humanitarian access.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-3 mt-1">
              <a href="mailto:info@peaceanchor.org"
                className="flex items-center gap-2.5 text-white/60 hover:text-[#00a650] text-sm transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center group-hover:bg-[#00a650]/20 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                info@peaceanchor.org
              </a>
              <a href="tel:+254703469944"
                className="flex items-center gap-2.5 text-white/60 hover:text-[#00a650] text-sm transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center group-hover:bg-[#00a650]/20 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                +254 703 469 944
              </a>
              <div className="flex items-center gap-2.5 text-white/60 text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                Somalia — Nationwide Operations
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-2 mt-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/8 hover:bg-[#00a650] flex items-center justify-center text-white/60 hover:text-white transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {footerLinks.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <h6 className="text-white font-black text-xs uppercase tracking-widest">
                {col.heading}
              </h6>
              <div className="h-px bg-white/10" />
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/50 hover:text-[#00a650] text-sm transition-colors duration-150 flex items-center gap-1.5 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#00a650] transition-all duration-200 flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1 min-w-0">
            <h6 className="text-white font-bold text-base mb-1" style={{ fontFamily: "'Georgia', serif" }}>
              Stay Connected
            </h6>
            <p className="text-white/50 text-sm">
              Get field updates, impact reports, and news from Peace Anchor Network.
            </p>
          </div>
          <form
            className="flex w-full md:w-auto gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="your@email.com"
              required
              className="flex-1 md:w-60 px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/35 text-sm
                focus:outline-none focus:border-[#00a650] focus:bg-white/15 transition-all"
            />
            <button
              type="submit"
              className="flex-shrink-0 bg-[#00a650] hover:bg-[#008c44] text-white font-bold text-sm px-5 py-2.5 rounded-full transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/35">
          <p>© {new Date().getFullYear()} Peace Anchor Network. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white/65 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/65 transition-colors">Terms of Use</Link>
            <Link href="/sitemap" className="hover:text-white/65 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}