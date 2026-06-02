"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useFadeIn();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(24px)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const sections = [
  {
    title: "Peace",
    subtitle: "Foundation of stability and human dignity",
    body: "Peace at PAN goes beyond the absence of conflict. It represents safety, justice, inclusion, and opportunity. We work to strengthen trust between communities, protect civilians, and support environments where people can rebuild their lives with dignity and hope.",
  },
  {
    title: "Anchor",
    subtitle: "Stability during crisis and uncertainty",
    body: "Like an anchor in turbulent waters, PAN stands with communities facing insecurity, displacement, and crisis. We provide stability through protection systems, humanitarian access support, and resilience-building initiatives that help communities withstand shocks and recover stronger.",
  },
  {
    title: "Network",
    subtitle: "Collective action for lasting impact",
    body: "We believe no single actor can create lasting peace alone. PAN connects communities, civil society, youth, women, elders, and institutions to work together. Through collaboration and shared responsibility, we strengthen locally driven solutions across Somalia.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-white py-20 lg:py-28" id="why-us">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <FadeIn className="text-center mb-14">
          <h2
            className="text-[#1a3d2b] text-3xl md:text-4xl font-bold mb-3"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Why Peace Anchor Network
          </h2>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            Anchoring peace, strengthening communities through locally driven action, partnership, and resilience.
          </p>
        </FadeIn>

        {/* 3 Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {sections.map((item, i) => (
            <FadeIn key={item.title} delay={i * 120}>
              <div className="h-full rounded-3xl border border-gray-100 p-8 hover:shadow-xl transition-all duration-300">
                
                <div className="mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#00a650]/10 flex items-center justify-center mb-4">
                    <span className="text-[#00a650] font-bold text-lg">
                      {item.title.charAt(0)}
                    </span>
                  </div>

                  <h3
                    className="text-[#1a3d2b] text-xl font-bold mb-1"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-[#00a650] text-xs font-semibold uppercase tracking-widest">
                    {item.subtitle}
                  </p>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.body}
                </p>

                <div className="mt-6 h-1 w-10 bg-[#00a650] rounded-full group-hover:w-full transition-all duration-300" />
              </div>
            </FadeIn>
          ))}
        </div>

        {/* CTA */}
        <FadeIn delay={400} className="text-center mt-14">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#00a650] text-white font-semibold text-sm hover:bg-[#1a7a4a] transition-colors duration-300"
          >
            Get in Touch
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}