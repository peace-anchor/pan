"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

/* ─── Types ─── */
export interface AdminUser {
  email: string;
  loggedInAt: string;
}

interface AuthContextValue {
  user: AdminUser | null;
  isLoading: boolean;
  requestOtp: (email: string) => Promise<{ success: boolean; message: string }>;
  verifyOtp: (email: string, otp: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const AUTH_KEY = "pan_admin_session";
const OTP_KEY = "pan_admin_otp";

/* ─── Authorised admin emails ─── */
const AUTHORISED_EMAILS = [
  "admin@peaceanchor.org",
  "info@peaceanchor.org",
  // Add more authorised emails here
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /* Load session on mount */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AdminUser;
        // Session valid for 8 hours
        const elapsed = Date.now() - new Date(parsed.loggedInAt).getTime();
        if (elapsed < 8 * 60 * 60 * 1000) {
          setUser(parsed);
        } else {
          localStorage.removeItem(AUTH_KEY);
        }
      }
    } catch {
      // ignore
    }
    setIsLoading(false);
  }, []);

  /**
   * requestOtp:
   * In production, replace this with a real API call that sends an OTP
   * via email (e.g. via SendGrid / Resend).
   * Here we simulate it and store the OTP in localStorage.
   */
  const requestOtp = useCallback(async (email: string): Promise<{ success: boolean; message: string }> => {
    const normalised = email.toLowerCase().trim();

    if (!AUTHORISED_EMAILS.includes(normalised)) {
      return { success: false, message: "This email address is not authorised to access the admin panel." };
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = Date.now() + 10 * 60 * 1000; // 10 minutes

    try {
      localStorage.setItem(OTP_KEY, JSON.stringify({ email: normalised, otp, expires }));
    } catch {
      return { success: false, message: "Unable to generate OTP. Please try again." };
    }

    // ── In production, send OTP via email API here ──
    // await fetch("/api/send-otp", { method: "POST", body: JSON.stringify({ email, otp }) })

    console.info(`[DEV] OTP for ${normalised}: ${otp}`); // Remove in production

    return {
      success: true,
      message: `A one-time password has been sent to ${email}. It expires in 10 minutes.`,
    };
  }, []);

  /**
   * verifyOtp:
   * Validates the OTP against what was stored.
   */
  const verifyOtp = useCallback(async (email: string, otp: string): Promise<{ success: boolean; message: string }> => {
    const normalised = email.toLowerCase().trim();

    try {
      const stored = localStorage.getItem(OTP_KEY);
      if (!stored) return { success: false, message: "No OTP found. Please request a new one." };

      const { email: storedEmail, otp: storedOtp, expires } = JSON.parse(stored);

      if (storedEmail !== normalised) {
        return { success: false, message: "OTP does not match this email address." };
      }
      if (Date.now() > expires) {
        localStorage.removeItem(OTP_KEY);
        return { success: false, message: "This OTP has expired. Please request a new one." };
      }
      if (otp.trim() !== storedOtp) {
        return { success: false, message: "Incorrect OTP. Please check and try again." };
      }

      // ── Success ──
      const adminUser: AdminUser = { email: normalised, loggedInAt: new Date().toISOString() };
      localStorage.setItem(AUTH_KEY, JSON.stringify(adminUser));
      localStorage.removeItem(OTP_KEY);
      setUser(adminUser);

      return { success: true, message: "Login successful." };
    } catch {
      return { success: false, message: "Verification failed. Please try again." };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(OTP_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, requestOtp, verifyOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}