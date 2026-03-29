"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

type Step = "email" | "otp";

export default function LoginPage() {
  const router = useRouter();
  const { requestOtp, verifyOtp, user, isLoading } = useAuth();

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [status, setStatus] = useState<{ type: "error" | "info" | "success"; message: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  /* Redirect if already logged in */
  useEffect(() => {
    if (!isLoading && user) router.replace("/dashboard");
  }, [user, isLoading, router]);

  /* Resend countdown */
  useEffect(() => {
    if (resendCountdown <= 0) return;
    const t = setTimeout(() => setResendCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCountdown]);

  /* ── Step 1: Request OTP ── */
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setBusy(true);
    setStatus(null);
    const result = await requestOtp(email);
    setBusy(false);
    if (result.success) {
      setStep("otp");
      setStatus({ type: "info", message: result.message });
      setResendCountdown(60);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } else {
      setStatus({ type: "error", message: result.message });
    }
  };

  /* ── Step 2: Verify OTP ── */
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) return;
    setBusy(true);
    setStatus(null);
    const result = await verifyOtp(email, code);
    setBusy(false);
    if (result.success) {
      setStatus({ type: "success", message: "Verified! Redirecting to dashboard..." });
      setTimeout(() => router.replace("/dashboard"), 800);
    } else {
      setStatus({ type: "error", message: result.message });
      setOtp(["", "", "", "", "", ""]);
      setTimeout(() => otpRefs.current[0]?.focus(), 50);
    }
  };

  /* OTP input handler */
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
    // Auto-submit when all filled
    if (value && index === 5 && next.every((d) => d)) {
      setTimeout(async () => {
        const code = next.join("");
        setBusy(true);
        setStatus(null);
        const result = await verifyOtp(email, code);
        setBusy(false);
        if (result.success) {
          setStatus({ type: "success", message: "Verified! Redirecting..." });
          setTimeout(() => router.replace("/dashboard"), 700);
        } else {
          setStatus({ type: "error", message: result.message });
          setOtp(["", "", "", "", "", ""]);
          setTimeout(() => otpRefs.current[0]?.focus(), 50);
        }
      }, 100);
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) otpRefs.current[index - 1]?.focus();
    if (e.key === "ArrowRight" && index < 5) otpRefs.current[index + 1]?.focus();
  };

  /* OTP paste handler */
  const handleOtpPaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(""));
      otpRefs.current[5]?.focus();
    }
  };

  const handleResend = async () => {
    if (resendCountdown > 0) return;
    setBusy(true);
    setStatus(null);
    const result = await requestOtp(email);
    setBusy(false);
    setStatus({ type: result.success ? "info" : "error", message: result.message });
    if (result.success) {
      setResendCountdown(60);
      setOtp(["", "", "", "", "", ""]);
      setTimeout(() => otpRefs.current[0]?.focus(), 50);
    }
  };

  if (isLoading) return null;

  return (
    <div className="min-h-screen bg-white flex">

      {/* ── LEFT PANEL — branding ── */}
      <div className="hidden lg:flex lg:w-[480px] xl:w-[520px] flex-col bg-[#09145c] relative overflow-hidden flex-shrink-0">
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg,white 0,white 1px,transparent 1px,transparent 56px)," +
              "repeating-linear-gradient(0deg,white 0,white 1px,transparent 1px,transparent 56px)",
          }}
        />
        {/* Geometric accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.04] rounded-bl-full" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/[0.03] rounded-tr-full" />

        <div className="relative z-10 flex flex-col h-full px-12 py-14">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-auto">
            <div className="relative w-11 h-11 bg-white/10 flex items-center justify-center overflow-hidden flex-shrink-0">
              <Image src="/pann.PNG" alt="PAN" fill className="object-contain p-1" />
            </div>
            <div>
              <p className="text-white font-black text-[13px] tracking-[0.12em] uppercase leading-tight"
                style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif" }}>
                Peace Anchor Network
              </p>
              <p className="text-white/40 text-[9px] tracking-[0.3em] uppercase font-semibold">
                Admin Portal
              </p>
            </div>
          </div>

          {/* Main text */}
          <div className="my-auto">
            <div className="w-8 h-[2px] bg-white/30 mb-6" />
            <h1
              className="text-white text-3xl xl:text-4xl font-extrabold leading-[1.15] mb-5"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              Content Management Portal
            </h1>
            <p className="text-white/55 text-[14px] leading-[1.8] max-w-xs">
              Securely manage news stories, field updates, and programme communications
              for Peace Anchor Network's public website.
            </p>
          </div>

          {/* Bottom principles */}
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {["Secure Access", "OTP Verification", "Authorised Personnel Only"].map((p) => (
              <div key={p} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-white/30" />
                <span className="text-white/35 text-[10px] font-bold tracking-[0.15em] uppercase">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL — form ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 sm:px-12 py-14">

        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-3 mb-10">
          <div className="relative w-10 h-10">
            <Image src="/pann.PNG" alt="PAN" fill className="object-contain" />
          </div>
          <div>
            <p className="text-[#09145c] font-black text-[12px] tracking-[0.1em] uppercase">Peace Anchor Network</p>
            <p className="text-gray-400 text-[9px] tracking-[0.25em] uppercase">Admin Portal</p>
          </div>
        </div>

        <div className="w-full max-w-[400px]">

          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-8">
            <div className={`flex items-center justify-center w-7 h-7 text-[11px] font-black transition-colors duration-300 ${step === "email" ? "bg-[#09145c] text-white" : "bg-green-600 text-white"}`}>
              {step === "otp" ? (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              ) : "1"}
            </div>
            <div className={`flex-1 h-[2px] transition-colors duration-500 ${step === "otp" ? "bg-[#09145c]" : "bg-gray-200"}`} />
            <div className={`flex items-center justify-center w-7 h-7 text-[11px] font-black transition-colors duration-300 ${step === "otp" ? "bg-[#09145c] text-white" : "bg-gray-200 text-gray-400"}`}>
              2
            </div>
          </div>

          {/* ── EMAIL STEP ── */}
          {step === "email" && (
            <div>
              <div className="mb-8">
                <p className="text-[10px] font-black tracking-[0.38em] uppercase text-[#09145c] mb-1">Step 1 of 2</p>
                <h2
                  className="text-[#09145c] text-2xl font-extrabold leading-tight mb-2"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  Enter your email
                </h2>
                <p className="text-gray-500 text-[13px] leading-relaxed">
                  Enter your authorised admin email address to receive a one-time password.
                </p>
              </div>

              {status && (
                <div className={`flex items-start gap-3 px-4 py-3 mb-5 border ${
                  status.type === "error"
                    ? "bg-red-50 border-red-200 text-red-700"
                    : "bg-blue-50 border-blue-200 text-blue-700"
                }`}>
                  <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-[12px] leading-relaxed">{status.message}</p>
                </div>
              )}

              <form onSubmit={handleEmailSubmit} noValidate>
                <div className="mb-5">
                  <label className="block text-[10px] font-black tracking-[0.22em] uppercase text-gray-500 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@peaceanchor.org"
                    required
                    autoFocus
                    className="w-full border border-gray-200 px-4 py-3 text-[13px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#09145c] focus:ring-1 focus:ring-[#09145c] transition-colors bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy || !email.trim()}
                  className="w-full flex items-center justify-center gap-2 bg-[#09145c] text-white text-[12px] font-black uppercase tracking-[0.16em] py-3.5 hover:bg-[#0d1e85] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                >
                  {busy ? (
                    <>
                      <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      Request One-Time Password
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </>
                  )}
                </button>
              </form>

              <p className="text-gray-400 text-[11px] text-center mt-6 leading-relaxed">
                Access is restricted to authorised Peace Anchor Network personnel only.
              </p>
            </div>
          )}

          {/* ── OTP STEP ── */}
          {step === "otp" && (
            <div>
              <div className="mb-8">
                <p className="text-[10px] font-black tracking-[0.38em] uppercase text-[#09145c] mb-1">Step 2 of 2</p>
                <h2
                  className="text-[#09145c] text-2xl font-extrabold leading-tight mb-2"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  Enter your OTP
                </h2>
                <p className="text-gray-500 text-[13px] leading-relaxed">
                  A 6-digit code was sent to{" "}
                  <span className="font-bold text-[#09145c]">{email}</span>
                  . Enter it below to continue.
                </p>
              </div>

              {status && (
                <div className={`flex items-start gap-3 px-4 py-3 mb-5 border ${
                  status.type === "error"
                    ? "bg-red-50 border-red-200 text-red-700"
                    : status.type === "success"
                    ? "bg-green-50 border-green-200 text-green-700"
                    : "bg-blue-50 border-blue-200 text-blue-700"
                }`}>
                  <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {status.type === "success"
                      ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    }
                  </svg>
                  <p className="text-[12px] leading-relaxed">{status.message}</p>
                </div>
              )}

              <form onSubmit={handleOtpSubmit} noValidate>
                {/* 6-box OTP input */}
                <div className="mb-6">
                  <label className="block text-[10px] font-black tracking-[0.22em] uppercase text-gray-500 mb-3">
                    One-Time Password
                  </label>
                  <div className="flex gap-2.5" onPaste={handleOtpPaste}>
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => { otpRefs.current[i] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(i, e)}
                        className={`flex-1 h-14 text-center text-xl font-black text-[#09145c] border transition-all duration-150 focus:outline-none focus:border-[#09145c] focus:ring-2 focus:ring-[#09145c]/20 bg-white ${
                          digit ? "border-[#09145c] bg-[#09145c]/[0.03]" : "border-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-400 text-[10px] mt-2">You can also paste the code directly.</p>
                </div>

                <button
                  type="submit"
                  disabled={busy || otp.join("").length < 6}
                  className="w-full flex items-center justify-center gap-2 bg-[#09145c] text-white text-[12px] font-black uppercase tracking-[0.16em] py-3.5 hover:bg-[#0d1e85] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                >
                  {busy ? (
                    <>
                      <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify & Sign In
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </>
                  )}
                </button>
              </form>

              {/* Resend + back */}
              <div className="flex items-center justify-between mt-5">
                <button
                  onClick={() => { setStep("email"); setStatus(null); setOtp(["", "", "", "", "", ""]); }}
                  className="text-[11px] font-bold text-gray-400 hover:text-[#09145c] transition-colors uppercase tracking-wide"
                >
                  ← Change email
                </button>
                <button
                  onClick={handleResend}
                  disabled={resendCountdown > 0 || busy}
                  className="text-[11px] font-bold text-[#09145c] hover:underline underline-offset-2 transition-colors disabled:text-gray-300 disabled:cursor-not-allowed"
                >
                  {resendCountdown > 0 ? `Resend in ${resendCountdown}s` : "Resend OTP"}
                </button>
              </div>

              {/* Dev hint */}
              <div className="mt-6 bg-amber-50 border border-amber-200 px-4 py-3">
                <p className="text-amber-700 text-[10px] font-bold uppercase tracking-[0.18em] mb-1">Development Mode</p>
                <p className="text-amber-600 text-[11px]">
                  The OTP is printed to the browser console. Remove this notice in production.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}