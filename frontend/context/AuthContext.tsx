"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

const ADMIN_USER = "admin";
const ADMIN_PASS = "pan@2026"; // change as needed
const SESSION_KEY = "pan_admin_session";

interface AuthContextValue {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    try {
      const session = sessionStorage.getItem(SESSION_KEY);
      if (session === "true") setIsAuthenticated(true);
    } catch { /* noop */ }
  }, []);

  const login = (username: string, password: string): boolean => {
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      setIsAuthenticated(true);
      try { sessionStorage.setItem(SESSION_KEY, "true"); } catch { /* noop */ }
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    try { sessionStorage.removeItem(SESSION_KEY); } catch { /* noop */ }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}