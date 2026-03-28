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
          <Link
            href="/contact"
            className="underline underline-offset-2 hover:text-white/80 transition-colors"
          >
            Partner with us
          </Link>
        </p>
      </div>

      {/* ── HERO MAIN (WHITE REDESIGN) ── */}
      <div className="relative w-full bg-white overflow-hidden border-b border-gray-200">
        {/* subtle background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-white pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-7 lg:py-14">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT CONTENT */}
            <div
              className={`transition-all duration-700 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-8 bg-[#09145c]/40" />
                <span className="text-gray-500 text-[11px] font-bold tracking-[0.35em] uppercase">
                  Somalia · Non-Governmental Organization
                </span>
              </div>

              <h1
                className="text-[#09145c] font-extrabold leading-[1.05] mb-6"
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)",
                }}
              >
                Peace Anchor Network
              </h1>

              <div className="w-16 h-[3px] bg-[#09145c]/30 mb-6" />

              <p
                className="text-gray-600 text-[16px] leading-[1.9] mb-10 max-w-[520px]"
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                }}
              >
                Promoting sustainable peace, protecting civilians, and ensuring
                humanitarian access, especially in hard-to-reach and underserved
                communities across Somalia.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-gray-300 text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] px-7 py-3 hover:bg-gray-100 transition-colors duration-150"
                >
                  About PAN
                </Link>
              </div>
            </div>

            {/* RIGHT CARD */}
            <div
              className={`hidden lg:block transition-all duration-700 delay-200 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <div className="bg-white p-8 max-w-[420px] ml-auto border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.35em] uppercase mb-5 pb-3 border-b border-gray-100">
                  Program Areas
                </p>

                <ul className="divide-y divide-gray-100">
                  {PROGRAM_AREAS.map((area) => (
                    <li key={area}>
                      <Link
                        href="/about"
                        className="flex items-center justify-between py-3 text-[14px] text-gray-700 font-medium hover:text-[#09145c] hover:pl-2 transition-all duration-150 group"
                      >
                        <span>{area}</span>
                        <svg
                          className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#09145c] transition-colors"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-gray-100">
                  <Link
                    href="/about"
                    className="text-[#09145c] text-[11px] font-black tracking-[0.2em] uppercase inline-flex items-center gap-2 hover:gap-3 transition-all duration-200"
                  >
                    View all programs
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M9 5l7 7-7 7"
                      />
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