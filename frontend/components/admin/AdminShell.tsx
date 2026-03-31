"use client";

import { useAuth } from "@/context/AuthContext";
import Login from "./Login";
import Dashboard from "./Dashboard";

export default function AdminShell() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Dashboard /> : <Login />;
}