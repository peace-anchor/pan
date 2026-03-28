"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

/* ─── Types ─── */
export type MediaType = "image" | "youtube" | "none";

export interface NewsPost {
  id: string;
  title: string;
  body: string;
  category: string;
  mediaType: MediaType;
  mediaUrl: string;       // image URL (uploaded) or YouTube URL
  imageBase64?: string;   // base64 of locally uploaded image
  publishedAt: string;    // ISO string
  updatedAt: string;      // ISO string
  author: string;
  featured: boolean;
}

/* ─── Seed data ─── */
const SEED_POSTS: NewsPost[] = [
  {
    id: "seed-1",
    title: "PAN Facilitates Cross-Community Peace Dialogue in Bay Region",
    body: "Peace Anchor Network successfully convened a multi-day dialogue forum in the Bay region...",
    category: "Peacebuilding",
    mediaType: "none",
    mediaUrl: "",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    author: "PAN Communications",
    featured: true,
  },
  {
    id: "seed-2",
    title: "Humanitarian Access Secured for 12,000 Displaced Families in Hirshabelle",
    body: "Following weeks of access negotiations, PAN has successfully facilitated humanitarian access...",
    category: "Humanitarian Access",
    mediaType: "youtube",
    mediaUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(),
    author: "PAN Field Team",
    featured: false,
  },
  {
    id: "seed-3",
    title: "Checkpoint Training Program Reaches 350 Security Personnel",
    body: "PAN's checkpoint management training program has now reached 350 security personnel...",
    category: "Capacity Building",
    mediaType: "none",
    mediaUrl: "",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    author: "PAN Programs Department",
    featured: false,
  },
];

/* ─── Context ─── */
interface NewsContextValue {
  posts: NewsPost[];
  addPost: (post: Omit<NewsPost, "id" | "publishedAt" | "updatedAt">) => void;
  updatePost: (id: string, updates: Partial<NewsPost>) => void;
  deletePost: (id: string) => void;
}

const NewsContext = createContext<NewsContextValue | null>(null);

const STORAGE_KEY = "pan_news_posts";

export function NewsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<NewsPost[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setPosts(JSON.parse(stored));
      } else {
        setPosts(SEED_POSTS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_POSTS));
      }
    } catch {
      setPosts(SEED_POSTS);
    }
  }, []);

  /**
   * Persist helper:
   * Updated to accept either a new array or a transformation function (prev => next)
   */
  const persist = useCallback((update: NewsPost[] | ((prev: NewsPost[]) => NewsPost[])) => {
    setPosts((prev) => {
      const next = typeof update === "function" ? update(prev) : update;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.error("Failed to save to localStorage", e);
      }
      return next;
    });
  }, []);

  const addPost = useCallback(
    (post: Omit<NewsPost, "id" | "publishedAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const newPost: NewsPost = {
        ...post,
        id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        publishedAt: now,
        updatedAt: now,
      };
      persist((prev: NewsPost[]) => [newPost, ...prev]);
    },
    [persist]
  );

  const updatePost = useCallback(
    (id: string, updates: Partial<NewsPost>) => {
      persist((prev: NewsPost[]) =>
        prev.map((p: NewsPost) =>
          p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
        )
      );
    },
    [persist]
  );

  const deletePost = useCallback(
    (id: string) => {
      persist((prev: NewsPost[]) => prev.filter((p: NewsPost) => p.id !== id));
    },
    [persist]
  );

  return (
    <NewsContext.Provider value={{ posts, addPost, updatePost, deletePost }}>
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const ctx = useContext(NewsContext);
  if (!ctx) throw new Error("useNews must be used inside <NewsProvider>");
  return ctx;
}

/* ─── Utility helpers ─── */
export function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function formatFullDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function extractYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export const CATEGORIES = [
  "Peacebuilding",
  "Civilian Protection",
  "Humanitarian Access",
  "Mine Action",
  "Community Engagement",
  "Capacity Building",
  "Field Update",
  "Partnership",
  "Data & Research",
  "Announcement",
];