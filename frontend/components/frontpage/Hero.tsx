"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    image: "/police.jpg",
    alt: "Community dialogue in Somalia",
    tag: "Peacebuilding",
    headline: "Anchoring Peace in the Heart of Somalia",
    sub: "Dialogue-driven programs that protect civilians and open humanitarian corridors across hard-to-reach communities.",
  },
  {
    image: "/human.jpg",
    alt: "Humanitarian workers in the field",
    tag: "Humanitarian Access",
    headline: "Reaching Those the World Cannot Reach",
    sub: "Field-based interventions that improve checkpoint systems and dismantle barriers to essential services.",
  },
  {
    image: "/women.jpg",
    alt: "Women and youth empowerment",
    tag: "Civilian Protection",
    headline: "Every Community Deserves to Feel Safe",
    sub: "Building trust between communities and security actors for a Somalia where all people move freely without fear.",
  },
  {
    image: "/hunger.jpg",
    alt: "Community members receiving food support",
    tag: "Ending Hunger",
    headline: "Together, We Can End Hunger",
    sub: "Providing vulnerable communities with sustainable food support, improved nutrition, and the resources needed to build a hunger-free future.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [textVisible, setTextVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => goTo((current + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [current]);

  const goTo = (index: number) => {
    if (animating || index === current) return;
    setAnimating(true);
    setTextVisible(false);
    setTimeout(() => {
      setCurrent(index);
      setTextVisible(true);
      setAnimating(false);
    }, 400);
  };

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden bg-[#1a3d2b]">
      <div className="relative w-full h-[92vh] min-h-[600px] max-h-[900px]">

        {/* ── Background images ── */}
        {slides.map((s, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              priority={i === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        ))}

        {/* ── Overlays ── */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d2618]/90 via-[#1a3d2b]/70 to-[#1a3d2b]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d2618]/60 via-transparent to-transparent" />

        {/* ── Content ── */}
        <div className="relative h-full flex flex-col justify-center px-6 md:px-14 lg:px-24 xl:px-32 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl">

            {/* Tag */}
            <div
              className="transition-all duration-500"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(16px)",
              }}
            >
              <span className="inline-flex items-center gap-2 bg-[#00a650]/25 border border-[#00a650]/50 text-[#00a650] text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00a650] animate-pulse" />
                {slide.tag}
              </span>
            </div>

            {/* Headline */}
            <div
              className="transition-all duration-500 delay-75"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(20px)",
              }}
            >
              <h1
                className="text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] mb-6"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                {slide.headline}
              </h1>
            </div>

            {/* Subtext */}
            <div
              className="transition-all duration-500 delay-150"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(20px)",
              }}
            >
              <p className="text-white/75 text-base md:text-lg leading-relaxed mb-9 max-w-xl font-light">
                {slide.sub}
              </p>
            </div>

            {/* CTA */}
            <div
              className="flex flex-wrap gap-4 transition-all duration-500 delay-200"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? "translateY(0)" : "translateY(20px)",
              }}
            >
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-sm px-7 py-3.5 rounded-full backdrop-blur-sm transition-all duration-200 active:scale-95"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Support Our Mission
              </Link>
            </div>
          </div>

          {/* ── Slide dot indicators ── */}
          <div className="absolute bottom-10 left-6 md:left-14 lg:left-24 xl:left-32 flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="relative overflow-hidden rounded-full transition-all duration-300 flex-shrink-0"
                style={{ width: i === current ? 36 : 10, height: 10 }}
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: i === current ? "#00a650" : "rgba(255,255,255,0.35)",
                  }}
                />
              </button>
            ))}
            <span className="ml-2 text-white/50 text-xs font-mono tabular-nums">
              {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          {/* ── Thumbnail strip (desktop) ── */}
          <div className="hidden lg:flex absolute right-8 xl:right-16 bottom-10 flex-col gap-3">
            {slides.map((s, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`relative w-16 h-12 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                  i === current
                    ? "border-[#00a650] scale-110 shadow-lg shadow-[#00a650]/30"
                    : "border-white/20 opacity-60 hover:opacity-90"
                }`}
              >
                <Image src={s.image} alt={s.alt} fill className="object-cover" sizes="70px" />
              </button>
            ))}
          </div>

          {/* ── Scroll cue — animated chevron only, no text ── */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 lg:hidden flex flex-col items-center gap-1 opacity-50">
            <svg
              className="w-5 h-5 text-white animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}