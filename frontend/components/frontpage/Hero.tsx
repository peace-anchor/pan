"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const PROGRAM_AREAS = [
  "Peacebuilding & Conflict Resolution",
  "Civilian Protection",
  "Humanitarian Access",
  "Mine Action Support",
  "Community Engagement",
  "Capacity Building & Training",
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="w-full bg-white">
      {/* ── TOP ALERT BANNER ── */}
      <div className="bg-[#09145c] text-white text-center py-2.5 px-4">
        <p className="text-[11px] tracking-[0.15em] uppercase font-semibold">
          Peace Anchor Network operates nationwide across Somalia&nbsp;·&nbsp;
          <Link href="/contact" className="underline underline-offset-2 hover:text-white/80 transition-colors">
            Partner with us
          </Link>
        </p>
      </div>

      {/* ── HERO MAIN ── */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          background: "linear-gradient(110deg, #09145c 0%, #0d1e85 52%, #09145c 100%)",
          minHeight: "500px",
        }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg,white 0,white 1px,transparent 1px,transparent 64px),
                              repeating-linear-gradient(0deg,white 0,white 1px,transparent 1px,transparent 64px)`,
          }}
        />
        {/* Diagonal white panel (desktop) */}
        <div
          className="absolute top-0 right-0 h-full w-[44%] bg-white hidden lg:block"
          style={{ clipPath: "polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT */}
            <div
              className={`transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-8 bg-white/40" />
                <span className="text-white/65 text-[11px] font-bold tracking-[0.35em] uppercase">
                  Somalia · Non-Governmental Organization
                </span>
              </div>

              <h1
                className="text-white font-extrabold leading-[1.08] mb-5"
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
                }}
              >
                Peace Anchor Network
              </h1>
              <div className="w-14 h-[3px] bg-white/35 mb-6" />

              <p
                className="text-white/72 text-[15px] leading-[1.85] mb-8 max-w-[490px]"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Promoting sustainable peace, protecting civilians, and ensuring humanitarian
                access — especially in hard-to-reach and underserved communities across Somalia.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/#about"
                  className="inline-flex items-center gap-2 bg-white text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] px-6 py-3 hover:bg-gray-100 transition-colors duration-150"
                >
                  About PAN
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 border border-white/35 text-white text-[11px] font-black uppercase tracking-[0.14em] px-6 py-3 hover:bg-white/10 transition-colors duration-150"
                >
                  Get Involved
                </Link>
              </div>
            </div>

            {/* RIGHT — program list on white card */}
            <div
              className={`hidden lg:block transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <div className="bg-white p-7 max-w-[390px] ml-auto shadow-lg">
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.35em] uppercase mb-4 pb-3 border-b border-gray-100">
                  Program Areas
                </p>
                <ul className="divide-y divide-gray-100">
                  {PROGRAM_AREAS.map((area) => (
                    <li key={area}>
                      <Link
                        href="/#about"
                        className="flex items-center justify-between py-3 text-[13px] text-gray-700 font-medium hover:text-[#09145c] hover:pl-1.5 transition-all duration-150 group"
                      >
                        <span>{area}</span>
                        <svg
                          className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#09145c] flex-shrink-0 transition-colors"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Link
                    href="/#about"
                    className="text-[#09145c] text-[11px] font-black tracking-[0.2em] uppercase inline-flex items-center gap-1.5 hover:gap-3 transition-all duration-200"
                  >
                    View all programs
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ── MANDATE STRIP ── */}
      <div className="bg-gray-50 border-b border-gray-200 py-5">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-1 h-10 bg-[#09145c]" />
            <p className="text-[#09145c] text-[10px] font-black tracking-[0.3em] uppercase">
              Our Mandate
            </p>
          </div>
          <p className="text-gray-600 text-[13px] leading-relaxed sm:border-l sm:border-gray-300 sm:pl-5">
            To promote sustainable peace, strengthen civilian protection, and enhance safe humanitarian access by
            delivering services in hard-to-reach areas and building trust between communities and security actors
            through inclusive, conflict-sensitive approaches.
          </p>
        </div>
      </div>
    </section>
  );
}