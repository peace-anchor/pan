"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // slight delay for UX feel
    await new Promise(r => setTimeout(r, 600));
    const ok = login(username.trim(), password);
    if (!ok) {
      setError("Invalid credentials. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#09145c] flex flex-col">
      {/* top bar */}
      <div className="border-b border-white/10 px-8 py-4 flex items-center gap-3">
        <div className="relative w-8 h-8 flex-shrink-0">
          <Image src="/pann.PNG" alt="PAN" fill className="object-contain" />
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
          {/* label */}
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
              Manage news posts and field updates.
            </p>
          </div>

          {/* form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* username */}
            <div>
              <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-white/50 mb-2">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-3.5 h-3.5 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="admin"
                  autoComplete="username"
                  required
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 text-[13px] pl-10 pr-4 py-3.5 focus:outline-none focus:border-[#c8922a] focus:ring-1 focus:ring-[#c8922a] transition-colors"
                />
              </div>
            </div>

            {/* password */}
            <div>
              <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-white/50 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-3.5 h-3.5 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 text-[13px] pl-10 pr-12 py-3.5 focus:outline-none focus:border-[#c8922a] focus:ring-1 focus:ring-[#c8922a] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPass ? (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* error */}
            {error && (
              <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 px-4 py-3">
                <svg className="w-3.5 h-3.5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-400 text-[11px] font-semibold">{error}</p>
              </div>
            )}

            {/* submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c8922a] text-white text-[12px] font-black uppercase tracking-[0.2em] py-4 hover:bg-[#b07d24] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Authenticating...
                </>
              ) : "Sign In"}
            </button>
          </form>

          {/* hint */}
          <p className="text-white/20 text-[10px] text-center mt-8 tracking-wide">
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