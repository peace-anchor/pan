"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";

/* ─────────────────────────────────────────────
   TYPES
───────────────────────────────────────────── */
export type MediaType = "none" | "image" | "youtube";

export interface NewsPost {
  id: string;
  title: string;
  body: string;
  author: string;
  category: string;
  featured: boolean;
  mediaType: MediaType;
  mediaUrl: string;       // youtube url or external image url
  imageBase64?: string;   // base64 for uploaded images
  publishedAt: string;    // ISO string
  updatedAt: string;      // ISO string
}

export const CATEGORIES = [
  "Field Update",
  "Programme News",
  "Press Release",
  "Research",
  "Aid & Logistics",
  "Security",
  "Community",
] as const;

/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */
export function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs < 24) return `${hrs}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function formatFullDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

export function extractYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

const generateId = () => `post_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

/* ─────────────────────────────────────────────
   SEED DATA (shown when localStorage is empty)
───────────────────────────────────────────── */
const SEED_POSTS: NewsPost[] = [
  {
    id: "seed_1",
    title: "PAN Expands Humanitarian Corridors in Bay Region",
    body: "Peace Anchor Network has successfully negotiated access to three previously unreachable communities in the Bay Region following weeks of dialogue with local authorities and community elders.\n\nThe breakthrough allows PAN field teams to deliver food assistance, health kits, and protection monitoring services to an estimated 4,200 displaced persons who had been cut off since the onset of the dry season.\n\nThis access was achieved through sustained community engagement and a commitment to neutrality that PAN has maintained throughout its operations in South-Central Somalia.",
    author: "PAN Field Desk",
    category: "Field Update",
    featured: true,
    mediaType: "none",
    mediaUrl: "",
    publishedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: "seed_2",
    title: "Mine Risk Education Programme Reaches 12,000 in Nugaal",
    body: "PAN's mine risk education teams completed a six-week intensive campaign across 34 villages in the Nugaal region, reaching over 12,000 community members with life-saving information about unexploded ordnance and safe reporting procedures.\n\nThe programme, supported by local volunteers trained by PAN, recorded a 68% improvement in knowledge retention scores among participants.",
    author: "Protection Unit",
    category: "Programme News",
    featured: false,
    mediaType: "none",
    mediaUrl: "",
    publishedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
];

const STORAGE_KEY = "pan_news_posts";

/* ─────────────────────────────────────────────
   CONTEXT
───────────────────────────────────────────── */
interface NewsContextValue {
  posts: NewsPost[];
  createPost: (data: Omit<NewsPost, "id" | "publishedAt" | "updatedAt">) => void;
  updatePost: (id: string, data: Partial<Omit<NewsPost, "id" | "publishedAt">>) => void;
  deletePost: (id: string) => void;
}

const NewsContext = createContext<NewsContextValue | null>(null);

export function NewsProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<NewsPost[]>([]);

  /* load from storage on mount */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: NewsPost[] = JSON.parse(raw);
        setPosts(parsed.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()));
      } else {
        setPosts(SEED_POSTS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_POSTS));
      }
    } catch {
      setPosts(SEED_POSTS);
    }
  }, []);

  /* persist on every change */
  const persist = useCallback((next: NewsPost[]) => {
    const sorted = [...next].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    setPosts(sorted);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(sorted)); } catch { /* quota */ }
  }, []);

  const createPost = useCallback((data: Omit<NewsPost, "id" | "publishedAt" | "updatedAt">) => {
    const now = new Date().toISOString();
    const post: NewsPost = { ...data, id: generateId(), publishedAt: now, updatedAt: now };
    persist([post, ...posts]);
  }, [posts, persist]);

  const updatePost = useCallback((id: string, data: Partial<Omit<NewsPost, "id" | "publishedAt">>) => {
    persist(posts.map(p => p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p));
  }, [posts, persist]);

  const deletePost = useCallback((id: string) => {
    persist(posts.filter(p => p.id !== id));
  }, [posts, persist]);

  return (
    <NewsContext.Provider value={{ posts, createPost, updatePost, deletePost }}>
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const ctx = useContext(NewsContext);
  if (!ctx) throw new Error("useNews must be used within NewsProvider");
  return ctx;
}