"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const API = process.env.NEXT_PUBLIC_API_URL

// ─── helpers ─────────────────────────────────
function saveTokens(access: string, refresh: string, user: { email: string; full_name: string }) {
  localStorage.setItem("pan_access", access);
  localStorage.setItem("pan_refresh", refresh);
  localStorage.setItem("pan_user", JSON.stringify(user));
}

// ─── OTP digit input ─────────────────────────
function OTPInput({ value, onChange, disabled }: {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = value.padEnd(6, "").split("").slice(0, 6);

  const focus = (i: number) => inputs.current[i]?.focus();

  const handleChange = (i: number, v: string) => {
    const d = v.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = d;
    onChange(next.join(""));
    if (d && i < 5) focus(i + 1);
  };

  const handleKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[i]) {
        const next = [...digits]; next[i] = ""; onChange(next.join(""));
      } else if (i > 0) {
        focus(i - 1);
        const next = [...digits]; next[i - 1] = ""; onChange(next.join(""));
      }
    } else if (e.key === "ArrowLeft" && i > 0) focus(i - 1);
    else if (e.key === "ArrowRight" && i < 5) focus(i + 1);
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    onChange(pasted.padEnd(6, "").slice(0, 6));
    focus(Math.min(pasted.length, 5));
    e.preventDefault();
  };

  useEffect(() => { focus(0); }, []);

  return (
    <div className="flex gap-3 justify-center" onPaste={handlePaste}>
      {Array.from({ length: 6 }).map((_, i) => (
        <input
          key={i}
          ref={(el) => { inputs.current[i] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digits[i] || ""}
          disabled={disabled}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKey(i, e)}
          className={`w-12 h-14 text-center text-2xl font-black rounded-xl border-2 outline-none
            transition-all duration-200 bg-white disabled:opacity-40
            ${digits[i]
              ? "border-[#00a650] text-[#1a3d2b] shadow-sm shadow-[#00a650]/20"
              : "border-gray-200 text-gray-300 focus:border-[#00a650]"
            }`}
          style={{ fontFamily: "'Georgia', serif" }}
        />
      ))}
    </div>
  );
}

// ─── Countdown timer ─────────────────────────
function Countdown({ seconds, onDone }: { seconds: number; onDone: () => void }) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    setLeft(seconds);
    const id = setInterval(() => setLeft((l) => {
      if (l <= 1) { clearInterval(id); onDone(); return 0; }
      return l - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [seconds]);
  const m = Math.floor(left / 60);
  const s = left % 60;
  return (
    <span className="font-mono text-[#00a650] font-bold">
      {m}:{String(s).padStart(2, "0")}
    </span>
  );
}

// ─── Main Login Component ─────────────────────
export default function Login() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [canResend, setCanResend] = useState(false);
  const [resendKey, setResendKey] = useState(0);

  // ── Step 1: request OTP ──────────────────
  const requestOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setSuccess("");
    if (!email.trim()) { setError("Please enter your email address."); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/request_otp/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(data.message ?? "OTP sent! Check your inbox.");
        setStep("otp");
        setCanResend(false);
        setResendKey((k) => k + 1);
      } else {
        setError(data.email?.[0] ?? data.detail ?? "Something went wrong.");
      }
    } catch {
      setError("Network error — please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // ── Step 2: verify OTP ───────────────────
  const verifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (otp.replace(/\D/g, "").length < 6) { setError("Please enter all 6 digits."); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/verify_otp/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), otp: otp.replace(/\D/g, "") }),
      });
      const data = await res.json();
      if (res.ok) {
        saveTokens(data.access, data.refresh, data.user);
        setSuccess("Verified! Redirecting to dashboard…");
        setTimeout(() => router.push("/admin/dashboard"), 900);
      } else if (res.status === 429) {
        setError(data.error ?? "Too many attempts. Please wait 5 minutes before retrying.");
      } else {
        setError(data.error ?? "Invalid or expired OTP.");
      }
    } catch {
      setError("Network error — please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // ── Resend ───────────────────────────────
  const resend = async () => {
    setError(""); setOtp("");
    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/request_otp/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      if (res.ok) {
        setSuccess("New OTP sent!");
        setCanResend(false);
        setResendKey((k) => k + 1);
      }
    } catch { setError("Failed to resend. Try again."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex">
      {/* ── LEFT PANEL — brand / image ── */}
      <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between overflow-hidden bg-[#0d2618]">
        {/* Background image */}
        <Image
          src="/police.jpg"
          alt="Peace Anchor Network field operations"
          fill className="object-cover opacity-25"
          sizes="55vw"
        />

        {/* Decorative circles */}
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#00a650]/20 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-64 h-64 rounded-full bg-[#fff200]/8 blur-2xl pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-full"
          style={{ background: "radial-gradient(ellipse at 20% 80%, rgba(0,166,80,0.15) 0%, transparent 60%)" }} />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full justify-between p-12">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20">
              <span className="text-lg">⚓</span>
            </div>
            <div>
              <div className="text-white font-bold text-base leading-tight"
                style={{ fontFamily: "'Georgia', serif" }}>Peace Anchor</div>
              <div className="text-[#00a650] text-xs font-black tracking-widest uppercase">Network</div>
            </div>
          </div>

          {/* Centre text */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-[#00a650]" />
              <span className="text-[#00a650] text-xs font-black uppercase tracking-widest">Admin Portal</span>
            </div>
            <h1 className="text-white text-4xl xl:text-5xl font-bold leading-tight mb-5"
              style={{ fontFamily: "'Georgia', serif" }}>
              Anchoring<br />
              <span className="text-[#00a650]">Peace.</span><br />
              Ending<br />
              <span className="text-[#fff200]">Hunger.</span>
            </h1>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Secure admin access for Peace Anchor Network staff. This portal is restricted to
              authorised personnel only.
            </p>
          </div>

          {/* Security note */}
          <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
            <svg className="w-5 h-5 text-[#00a650] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <div>
              <p className="text-white/70 text-xs font-semibold mb-0.5">OTP-Protected Access</p>
              <p className="text-white/40 text-xs leading-relaxed">
                No passwords. A 6-digit one-time code is sent to your registered email for every login — valid for 5 minutes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL — form ── */}
      <div className="flex-1 flex items-center justify-center bg-white px-6 py-12 lg:px-16">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 mb-10">
            <span className="text-2xl">⚓</span>
            <div>
              <div className="text-[#1a3d2b] font-bold text-base" style={{ fontFamily: "'Georgia', serif" }}>Peace Anchor Network</div>
              <div className="text-[#00a650] text-xs font-black tracking-widest uppercase">Admin Portal</div>
            </div>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-8">
            {["Email", "Verify OTP"].map((label, i) => {
              const isActive = (step === "email" && i === 0) || (step === "otp" && i === 1);
              const isDone = step === "otp" && i === 0;
              return (
                <div key={label} className="flex items-center gap-2">
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                    isActive ? "bg-[#00a650] text-white" :
                    isDone ? "bg-[#e8f7ef] text-[#00a650]" :
                    "bg-gray-100 text-gray-400"
                  }`}>
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${
                      isDone ? "bg-[#00a650] text-white" : isActive ? "bg-white text-[#00a650]" : "bg-gray-200 text-gray-400"
                    }`}>
                      {isDone ? "✓" : i + 1}
                    </span>
                    {label}
                  </div>
                  {i < 1 && <div className={`h-px w-6 transition-colors duration-300 ${step === "otp" ? "bg-[#00a650]" : "bg-gray-200"}`} />}
                </div>
              );
            })}
          </div>

          {/* ── STEP 1: Email ── */}
          {step === "email" && (
            <div>
              <h2 className="text-[#1a3d2b] text-3xl font-bold mb-2" style={{ fontFamily: "'Georgia', serif" }}>
                Sign In
              </h2>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                Enter your registered admin email. We'll send a one-time code to verify it's you.
              </p>

              <form onSubmit={requestOTP} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@peaceanchor.org"
                    required
                    disabled={loading}
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 text-[#1a3d2b] text-sm
                      focus:outline-none focus:border-[#00a650] focus:ring-2 focus:ring-[#00a650]/15
                      disabled:opacity-50 transition-all placeholder-gray-300"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                    <svg className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-red-600 text-xs leading-relaxed">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 bg-[#00a650] hover:bg-[#008c44]
                    disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm
                    py-4 rounded-xl transition-all duration-200 active:scale-[0.98] shadow-md shadow-[#00a650]/25"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending OTP…
                    </>
                  ) : (
                    <>
                      Request One-Time Code
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* ── STEP 2: OTP ── */}
          {step === "otp" && (
            <div>
              <h2 className="text-[#1a3d2b] text-3xl font-bold mb-2" style={{ fontFamily: "'Georgia', serif" }}>
                Enter Your Code
              </h2>
              <p className="text-gray-400 text-sm mb-1 leading-relaxed">
                A 6-digit code was sent to
              </p>
              <p className="text-[#00a650] font-bold text-sm mb-7 flex items-center gap-2">
                {email}
                <button
                  onClick={() => { setStep("email"); setError(""); setSuccess(""); setOtp(""); }}
                  className="text-gray-400 hover:text-gray-600 transition-colors text-xs underline font-normal"
                >
                  change
                </button>
              </p>

              {success && (
                <div className="flex items-center gap-2 bg-[#e8f7ef] border border-[#c3e8d4] rounded-xl px-4 py-3 mb-5">
                  <svg className="w-4 h-4 text-[#00a650] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-[#1a7a4a] text-xs font-semibold">{success}</p>
                </div>
              )}

              <form onSubmit={verifyOTP} className="flex flex-col gap-6">
                <OTPInput value={otp} onChange={setOtp} disabled={loading} />

                {error && (
                  <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                    <svg className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-red-600 text-xs leading-relaxed">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || otp.replace(/\D/g, "").length < 6}
                  className="flex items-center justify-center gap-2 bg-[#00a650] hover:bg-[#008c44]
                    disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm
                    py-4 rounded-xl transition-all duration-200 active:scale-[0.98] shadow-md shadow-[#00a650]/25"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Verifying…
                    </>
                  ) : (
                    <>
                      Verify & Enter Dashboard
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </button>

                {/* Resend row */}
                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                  {canResend ? (
                    <button
                      type="button"
                      onClick={resend}
                      disabled={loading}
                      className="text-[#00a650] font-bold hover:underline disabled:opacity-50"
                    >
                      Resend Code
                    </button>
                  ) : (
                    <>
                      <span>Resend in</span>
                      <Countdown key={resendKey} seconds={300} onDone={() => setCanResend(true)} />
                    </>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* Footer */}
          <p className="mt-12 text-center text-xs text-gray-300">
            © {new Date().getFullYear()} Peace Anchor Network · Admin Portal
          </p>
        </div>
      </div>
    </div>
  );
}