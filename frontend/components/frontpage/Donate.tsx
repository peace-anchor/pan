"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// ─── Copy button ──────────────────────────────
function CopyButton({ value, label }: { value: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied">("idle");
  const clean = value.replace(/\s/g, "");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(clean);
    } catch {
      const el = document.createElement("textarea");
      el.value = clean;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setState("copied");
    setTimeout(() => setState("idle"), 2200);
  };

  return (
    <button
      onClick={handleCopy}
      className={`group flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full border transition-all duration-200 ${
        state === "copied"
          ? "bg-[#00a650] border-[#00a650] text-white"
          : "bg-white border-gray-200 text-gray-500 hover:border-[#00a650] hover:text-[#00a650]"
      }`}
    >
      {state === "copied" ? (
        <>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
          Copied!
        </>
      ) : (
        <>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          {label ?? "Copy"}
        </>
      )}
    </button>
  );
}

// ─── Fade-in helper ───────────────────────────
function useFade() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return { ref, v };
}
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, v } = useFade();
  return (
    <div ref={ref} className={className} style={{
      opacity: v ? 1 : 0,
      transform: v ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
    }}>{children}</div>
  );
}


const mpesaSteps = [
  { step: "1", text: "Open M-Pesa on your phone" },
  { step: "2", text: 'Select "Lipa na M-Pesa" → "Pay Bill"' },
  { step: "3", text: "Enter Business No: comming soon..." },
  { step: "4", text: "Enter Account No: comming soon..." },
  { step: "5", text: "Enter your donation amount" },
  { step: "6", text: "Enter your M-Pesa PIN and confirm" },
  { step: "7", text: "You will receive an SMS confirmation immediately" },
];

const bankSteps = [
  { step: "1", text: "Log in to your bank's app or online portal" },
  { step: "2", text: 'Select "Fund Transfer" or "Pay Bill"' },
  { step: "3", text: "Account Name: Peace Anchor Network" },
  { step: "4", text: "Account Number: comming soon..." },
  { step: "5", text: "Use reference: DONATION – [Your Name]" },
  { step: "6", text: "Confirm the transfer and save your receipt" },
  { step: "7", text: "Email receipt to info@peaceanchor.org for acknowledgement" },
];

export default function Donate() {
  const [activeTab, setActiveTab] = useState<"mpesa" | "bank">("mpesa");

  return (
    <main className="bg-white overflow-hidden">

      {/* ── SLOGAN BAND ── */}
      <div className="bg-[#00a650] py-5">
        <div className="max-w-5xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <span className="text-white font-bold text-lg tracking-wide" style={{ fontFamily: "'Georgia', serif" }}>
            Anchoring Peace. Ending Hunger.
          </span>
          <span className="hidden sm:block text-white/40">—</span>
          <span className="text-white/80 text-sm">100% of your donation reaches the field</span>
        </div>
      </div>

      {/* ── PAYMENT DETAILS ── */}
      <div className="bg-[#f7faf8] border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 py-16 lg:py-20">

          <FadeIn className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#00a650]" />
              <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">How to Donate</span>
              <div className="h-px w-10 bg-[#00a650]" />
            </div>
            <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: "'Georgia', serif" }}>
              Choose a Payment Method
            </h2>
            <p className="text-gray-400 text-sm">Safe, simple, and direct, your money reaches the field.</p>
          </FadeIn>

          {/* Tab switcher */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-white border border-gray-200 rounded-full p-1.5 gap-1 shadow-sm">
              <button
                onClick={() => setActiveTab("mpesa")}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-200 ${
                  activeTab === "mpesa"
                    ? "bg-[#00a650] text-white shadow-md"
                    : "text-gray-500 hover:text-[#1a3d2b]"
                }`}
              >
                <span className="text-base">📱</span>
                M-Pesa Paybill
              </button>
              <button
                onClick={() => setActiveTab("bank")}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-200 ${
                  activeTab === "bank"
                    ? "bg-[#2d6a9f] text-white shadow-md"
                    : "text-gray-500 hover:text-[#1a3d2b]"
                }`}
              >
                <span className="text-base">🏦</span>
                Bank Transfer
              </button>
            </div>
          </div>

          {/* ── M-PESA PANEL ── */}
          {activeTab === "mpesa" && (
            <div className="rounded-3xl overflow-hidden shadow-xl border-2 border-[#c3e8d4]">

              {/* Panel header */}
              <div className="bg-[#e8f7ef] px-8 py-7 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm text-4xl">
                  📱
                </div>
                <div>
                  <h3 className="text-[#1a3d2b] font-bold text-2xl" style={{ fontFamily: "'Georgia', serif" }}>
                    M-Pesa Paybill
                  </h3>
                  <p className="text-[#1a7a4a] text-sm font-medium mt-0.5">
                    Instant · Available 24/7 · Works on any phone
                  </p>
                </div>
                <div className="ml-auto hidden sm:flex items-center gap-1.5 bg-[#00a650] text-white text-xs font-black px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Live
                </div>
              </div>

              <div className="bg-white px-8 py-8">

                {/* KEY DETAILS — large, prominent, copyable */}
                <p className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest mb-5">
                  Payment Details
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {/* Paybill */}
                  <div className="relative bg-gradient-to-br from-[#e8f7ef] to-[#f0faf5] border-2 border-[#00a650]/20 rounded-2xl p-5">
                    <p className="text-xs text-[#1a7a4a] font-black uppercase tracking-wider mb-2">
                      Paybill Number
                    </p>
                    <p className="text-[#1a3d2b] font-black text-4xl tracking-widest mb-3"
                      style={{ fontFamily: "'Georgia', serif" }}>
                      comming soon...
                    </p>
                    <CopyButton value="522522" label="Copy Paybill" />
                  </div>

                  {/* Account */}
                  <div className="relative bg-gradient-to-br from-[#fff8e0] to-[#fdf8dc] border-2 border-[#c8a600]/20 rounded-2xl p-5">
                    <p className="text-xs text-[#a07800] font-black uppercase tracking-wider mb-2">
                      Account Number
                    </p>
                    <p className="text-[#1a3d2b] font-black text-2xl tracking-widest mb-3 leading-tight"
                      style={{ fontFamily: "'Georgia', serif" }}>
                      comming soon...
                    </p>
                    <CopyButton value="1727383273738822" label="Copy Account No." />
                  </div>
                </div>

                {/* Steps */}
                <p className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest mb-5">
                  Step-by-Step Instructions
                </p>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mpesaSteps.map((s) => (
                    <li key={s.step} className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-[#00a650] text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                        {s.step}
                      </span>
                      <span className="text-gray-600 text-sm leading-relaxed">{s.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {/* ── BANK PANEL ── */}
          {activeTab === "bank" && (
            <div className="rounded-3xl overflow-hidden shadow-xl border-2 border-[#b3d0ee]">

              <div className="bg-[#deeaf8] px-8 py-7 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm text-4xl">
                  🏦
                </div>
                <div>
                  <h3 className="text-[#1a3d2b] font-bold text-2xl" style={{ fontFamily: "'Georgia', serif" }}>
                    Bank Transfer
                  </h3>
                  <p className="text-[#2d6a9f] text-sm font-medium mt-0.5">
                    Secure · Traceable · Ideal for larger gifts
                  </p>
                </div>
              </div>

              <div className="bg-white px-8 py-8">
                <p className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest mb-5">
                  Bank Account Details
                </p>

                <div className="flex flex-col gap-4 mb-8">
                  {/* Account name */}
                  <div className="flex items-center justify-between bg-[#f7faf8] border border-gray-100 rounded-2xl px-6 py-4">
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Account Name</p>
                      <p className="text-[#1a3d2b] font-black text-lg">Peace Anchor Network</p>
                    </div>
                    <CopyButton value="Peace Anchor Network" label="Copy" />
                  </div>

                  {/* Account number */}
                  <div className="flex items-center justify-between bg-gradient-to-br from-[#deeaf8] to-[#eaf3fc] border-2 border-[#2d6a9f]/20 rounded-2xl px-6 py-5">
                    <div>
                      <p className="text-xs text-[#2d6a9f] font-black uppercase tracking-wider mb-2">Account Number</p>
                      <p className="text-[#1a3d2b] font-black text-3xl tracking-widest"
                        style={{ fontFamily: "'Georgia', serif" }}>
                        comming soon...
                      </p>
                    </div>
                    <CopyButton value="1727383273738822" label="Copy Acc. No." />
                  </div>

                  {/* Reference */}
                  <div className="bg-[#fff8e0] border border-[#c8a600]/20 rounded-2xl px-6 py-4">
                    <p className="text-xs text-[#a07800] font-black uppercase tracking-wider mb-1">Payment Reference</p>
                    <p className="text-[#1a3d2b] font-semibold text-base">DONATION – [Your Full Name]</p>
                    <p className="text-gray-400 text-xs mt-1">This helps us match your donation and send a receipt</p>
                  </div>
                </div>

                <p className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest mb-5">
                  Step-by-Step Instructions
                </p>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {bankSteps.map((s) => (
                    <li key={s.step} className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-[#2d6a9f] text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                        {s.step}
                      </span>
                      <span className="text-gray-600 text-sm leading-relaxed">{s.text}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-[#f7faf8] border-t border-[#b3d0ee] px-8 py-5 flex items-start gap-3">
                <svg className="w-5 h-5 text-[#2d6a9f] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Bank transfers may take 1–3 business days to process. Please email your bank receipt to{" "}
                  <a href="mailto:info@peaceanchor.org" className="text-[#2d6a9f] font-semibold hover:underline">
                    info@peaceanchor.org
                  </a>{" "}
                  and we will send you a formal donation acknowledgement.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── REASSURANCE STRIP ── */}
      <div className="bg-[#1a3d2b] relative overflow-hidden">
        <div className="absolute -left-16 -top-16 w-56 h-56 rounded-full bg-[#00a650]/15 pointer-events-none" />
        <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-[#fff200]/8 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { icon: "🔒", title: "Secure Channels", body: "All payments go through verified, encrypted M-Pesa and banking systems." },
            { icon: "📊", title: "Full Transparency", body: "PAN publishes annual reports showing exactly how every donation is allocated." },
            { icon: "🎯", title: "100% To the Field", body: "No hidden admin markups, your gift funds frontline programs directly." },
          ].map((item) => (
            <div key={item.title} className="flex flex-col items-center gap-3">
              <span className="text-4xl">{item.icon}</span>
              <h4 className="text-white font-bold text-lg" style={{ fontFamily: "'Georgia', serif" }}>{item.title}</h4>
              <p className="text-white/55 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CLOSING IMAGE ── */}
      <div className="relative w-full h-60 md:h-72 overflow-hidden">
        <Image
          src="/donation.jpg"
          alt="Community impact" fill className="object-cover object-center" sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#1a3d2b]/72 flex flex-col items-center justify-center gap-5 px-6 text-center">
          <p className="text-white text-xl md:text-3xl font-bold max-w-2xl leading-snug"
            style={{ fontFamily: "'Georgia', serif" }}>
            "Anchoring Peace. Ending Hunger."
          </p>
          <div className="flex items-center gap-2">
            <div className="h-px w-10 bg-[#fff200]" />
            <span className="text-[#fff200] text-xs font-bold tracking-widest uppercase">Peace Anchor Network</span>
            <div className="h-px w-10 bg-[#fff200]" />
          </div>
          <Link href="/contact"
            className="mt-1 inline-flex items-center gap-2 bg-white hover:bg-[#fff200] text-[#1a3d2b] font-bold text-sm px-6 py-2.5 rounded-full transition-colors duration-200">
            Questions? Contact Us
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </main>
  );
}