"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

type Step = "email" | "otp";

export default function Login() {
  const { requestOtp, verifyOtp } = useAuth();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer for resend
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  // Auto-focus first OTP box when step changes
  useEffect(() => {
    if (step === "otp") {
      setTimeout(() => inputRefs.current[0]?.focus(), 100);
    }
  }, [step]);

  /* ── Step 1: request OTP ── */
  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;
    setError("");
    setLoading(true);
    try {
      await requestOtp(email.trim());
      setStep("otp");
      setResendCooldown(60);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ── Step 2: verify OTP ── */
  const handleVerifyOtp = async (fullOtp?: string) => {
    const code = fullOtp ?? otp.join("");
    if (code.length < 6 || loading) return;
    setError("");
    setLoading(true);
    try {
      await verifyOtp(email.trim(), code);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid or expired code.");
      setOtp(["", "", "", "", "", ""]);
      setTimeout(() => inputRefs.current[0]?.focus(), 50);
    } finally {
      setLoading(false);
    }
  };

  /* ── OTP input handlers ── */
  const handleOtpChange = (index: number, value: string) => {
    const char = value.slice(-1); // Get last typed char
    if (char && !/^\d$/.test(char)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = char;
    setOtp(newOtp);

    // Move focus forward
    if (char && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit
    if (newOtp.every(d => d !== "") && newOtp.length === 6) {
      handleVerifyOtp(newOtp.join(""));
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    
    const newOtp = [...otp];
    pasted.split("").forEach((digit, i) => {
      if (i < 6) newOtp[i] = digit;
    });
    setOtp(newOtp);
    
    const nextIndex = Math.min(pasted.length, 5);
    inputRefs.current[nextIndex]?.focus();

    if (pasted.length === 6) {
      handleVerifyOtp(pasted);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0 || loading) return;
    setError("");
    setOtp(["", "", "", "", "", ""]);
    setLoading(true);
    try {
      await requestOtp(email.trim());
      setResendCooldown(60);
      inputRefs.current[0]?.focus();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09145c] flex flex-col">
      {/* top bar */}
      <div className="border-b border-white/10 px-8 py-4 flex items-center gap-3">
        <div className="relative w-8 h-8 flex-shrink-0">
          <Image src="/pann.PNG" alt="PAN" fill className="object-contain" priority />
        </div>
        <div>
          <p className="text-white text-[11px] font-black tracking-[0.2em] uppercase leading-tight">
            Peace Anchor Network
          </p>
          <p className="text-white/40 text-[9px] tracking-[0.28em] uppercase">
            Content Management System
          </p>
        </div>
      </div>

      {/* main */}
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-sm">

          {/* ── Email step ── */}
          {step === "email" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-10">
                <p className="text-[#c8922a] text-[10px] font-black tracking-[0.38em] uppercase mb-2">
                  Admin Portal
                </p>
                <h1
                  className="text-white text-3xl font-extrabold leading-tight"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  Sign in to your<br />dashboard
                </h1>
                <p className="text-white/40 text-[13px] mt-3">
                  Enter your admin email. We'll send a one-time code.
                </p>
              </div>

              <form onSubmit={handleRequestOtp} className="space-y-5">
                <div>
                  <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-white/50 mb-2">
                    Email address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg className="w-3.5 h-3.5 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@example.com"
                      autoComplete="email"
                      required
                      className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 text-[13px] pl-10 pr-4 py-3.5 focus:outline-none focus:border-[#c8922a] focus:ring-1 focus:ring-[#c8922a] transition-all"
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 px-4 py-3 animate-in shake-1">
                    <svg className="w-3.5 h-3.5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-red-400 text-[11px] font-semibold">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#c8922a] text-white text-[12px] font-black uppercase tracking-[0.2em] py-4 hover:bg-[#b07d24] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending code…
                    </>
                  ) : (
                    <>
                      Send one-time code
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* ── OTP step ── */}
          {step === "otp" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-10">
                <button
                  onClick={() => { setStep("email"); setError(""); setOtp(["", "", "", "", "", ""]); }}
                  className="flex items-center gap-1.5 text-white/40 hover:text-white/70 text-[11px] font-bold tracking-[0.1em] uppercase mb-6 transition-colors"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back
                </button>
                <p className="text-[#c8922a] text-[10px] font-black tracking-[0.38em] uppercase mb-2">
                  Verification
                </p>
                <h1
                  className="text-white text-3xl font-extrabold leading-tight"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  Check your<br />inbox
                </h1>
                <p className="text-white/40 text-[13px] mt-3 leading-relaxed">
                  We sent a 6-digit code to<br />
                  <span className="text-white/70 font-semibold">{email}</span>
                </p>
              </div>

              <div className="space-y-7">
                <div>
                  <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-white/50 mb-3">
                    One-time code
                  </label>
                  <div className="flex gap-2 sm:gap-3" onPaste={handleOtpPaste}>
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => { inputRefs.current[i] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(i, e)}
                        disabled={loading}
                        className={`flex-1 aspect-square min-w-0 text-center text-white text-xl font-extrabold bg-white/5 border transition-all focus:outline-none disabled:opacity-40 rounded-sm ${
                          digit
                            ? "border-[#c8922a] bg-[#c8922a]/10"
                            : "border-white/10 focus:border-[#c8922a] focus:ring-1 focus:ring-[#c8922a]"
                        }`}
                        style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                      />
                    ))}
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 px-4 py-3 animate-in shake-1">
                    <svg className="w-3.5 h-3.5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-red-400 text-[11px] font-semibold">{error}</p>
                  </div>
                )}

                <button
                  onClick={() => handleVerifyOtp()}
                  disabled={loading || otp.join("").length < 6}
                  className="w-full bg-[#c8922a] text-white text-[12px] font-black uppercase tracking-[0.2em] py-4 hover:bg-[#b07d24] transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Verifying…
                    </>
                  ) : "Verify & Sign In"}
                </button>

                <p className="text-center text-[11px] text-white/30">
                  Didn't receive it?{" "}
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={resendCooldown > 0 || loading}
                    className="text-white/60 hover:text-white font-bold underline underline-offset-2 disabled:opacity-40 disabled:no-underline disabled:cursor-not-allowed transition-colors"
                  >
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
                  </button>
                </p>
              </div>
            </div>
          )}

          <p className="text-white/20 text-[10px] text-center mt-10 tracking-wide">
            Restricted access — Peace Anchor Network staff only
          </p>
        </div>
      </div>

      {/* footer */}
      <div className="border-t border-white/10 px-8 py-4">
        <p className="text-white/20 text-[10px] tracking-[0.2em] uppercase text-center">
          © {new Date().getFullYear()} Peace Anchor Network · Somalia
        </p>
      </div>
    </div>
  );
}