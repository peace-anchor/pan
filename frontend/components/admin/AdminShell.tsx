"use client";

import { useAuth } from "@/context/AuthContext";
import Login from "./Login";
import Dashboard from "./Dashboard";

export default function AdminShell() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#09145c] flex items-center justify-center">
        <svg className="w-6 h-6 animate-spin text-[#c8922a]" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </div>
    );
  }

  return isAuthenticated ? <Dashboard /> : <Login />;
}