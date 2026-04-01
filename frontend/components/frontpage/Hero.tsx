"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="w-full">
      {/* ── TOP BANNER ── */}
      <div className="bg-[#09145c] text-white text-center py-2.5 px-4">
        <p className="text-[11px] tracking-[0.15em] uppercase font-semibold">
          Peace Anchor Network operates nationwide across Somalia ·{" "}
          <Link
            href="/contact"
            className="underline underline-offset-2 hover:text-white/80 transition-colors"
          >
            Partner with us
          </Link>
        </p>
      </div>

      {/* ── HERO (IMAGE BACKGROUND) ── */}
      <div className="relative w-full min-h-[85vh] flex items-center overflow-hidden">
        
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('/police.jpg')] bg-cover bg-center" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/60" />

        {/* Subtle Blur */}
        <div className="absolute inset-0 backdrop-blur-[2px]" />

        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT CONTENT */}
            <div
              className={`transition-all duration-700 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {/* Label */}
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-8 bg-white/40" />
                <span className="text-white/70 text-[11px] font-bold tracking-[0.35em] uppercase">
                  Somalia · Non-Governmental Organization
                </span>
              </div>

              {/* Title */}
              <h1
                className="text-white font-extrabold leading-[1.05] mb-6"
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                }}
              >
                Peace Anchor Network
              </h1>

              {/* Divider */}
              <div className="w-16 h-[3px] bg-white/40 mb-6" />

              {/* Description */}
              <p
                className="text-white/80 text-[16px] leading-[1.9] mb-10 max-w-[520px]"
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                }}
              >
                Promoting sustainable peace, protecting civilians, and ensuring
                humanitarian access, especially in hard-to-reach and underserved
                communities across Somalia.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-white text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] px-7 py-3 hover:bg-gray-200 transition-all duration-200"
                >
                  About PAN
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/40 text-white text-[11px] font-black uppercase tracking-[0.14em] px-7 py-3 hover:bg-white/10 transition-all duration-200"
                >
                  Contact Us
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── MANDATE STRIP (OUTSIDE IMAGE) ── */}
      <div className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row sm:items-center gap-4">
          
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-1 h-10 bg-[#09145c]" />
            <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase">
              Our Mandate
            </p>
          </div>

          <p className="text-gray-600 text-[13px] leading-relaxed sm:border-l sm:border-gray-300 sm:pl-5">
            To promote sustainable peace, strengthen civilian protection, and
            enhance safe humanitarian access by delivering services in
            hard-to-reach areas and building trust between communities and
            security actors through inclusive, conflict-sensitive approaches.
          </p>

        </div>
      </div>
    </section>
  );
}