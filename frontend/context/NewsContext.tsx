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
  mediaUrl: string;
  imageBase64?: string;
  publishedAt: string;
  updatedAt: string;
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
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export function formatFullDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export function extractYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

const generateId = () =>
  `post_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

/* ─────────────────────────────────────────────
   SEED DATA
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

export const STORAGE_KEY = "pan_news_posts";

/* ─────────────────────────────────────────────
   STORAGE HELPERS
───────────────────────────────────────────── */
function readFromStorage(): NewsPost[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: NewsPost[] = JSON.parse(raw);
    return parsed.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  } catch {
    return [];
  }
}

function writeToStorage(posts: NewsPost[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch { /* storage quota */ }
}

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

  /* ── Initial load ── */
  useEffect(() => {
    const stored = readFromStorage();
    if (stored.length > 0) {
      setPosts(stored);
    } else {
      writeToStorage(SEED_POSTS);
      setPosts(SEED_POSTS);
    }
  }, []);

  /* ── Cross-tab / same-tab sync ─────────────────────────────────────────
     The native `storage` event fires in every tab EXCEPT the one that
     wrote the data. A custom `pan_news_sync` event covers the writing tab
     itself. Together they keep every open page in sync instantly.
  ─────────────────────────────────────────────────────────────────────── */
  useEffect(() => {
    const sync = () => setPosts(readFromStorage());

    // Other tabs
    const onStorageEvent = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) sync();
    };

    window.addEventListener("storage", onStorageEvent);
    window.addEventListener("pan_news_sync", sync);

    return () => {
      window.removeEventListener("storage", onStorageEvent);
      window.removeEventListener("pan_news_sync", sync);
    };
  }, []);

  /* ── Write helper ── */
  const persist = useCallback((next: NewsPost[]) => {
    const sorted = [...next].sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
    writeToStorage(sorted);
    // Notify THIS tab (storage event won't fire here)
    window.dispatchEvent(new Event("pan_news_sync"));
  }, []);

  /* ── CRUD — always read fresh from storage first ── */
  const createPost = useCallback(
    (data: Omit<NewsPost, "id" | "publishedAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const post: NewsPost = { ...data, id: generateId(), publishedAt: now, updatedAt: now };
      persist([post, ...readFromStorage()]);
    },
    [persist]
  );

  const updatePost = useCallback(
    (id: string, data: Partial<Omit<NewsPost, "id" | "publishedAt">>) => {
      persist(
        readFromStorage().map((p) =>
          p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
        )
      );
    },
    [persist]
  );

  const deletePost = useCallback(
    (id: string) => {
      persist(readFromStorage().filter((p) => p.id !== id));
    },
    [persist]
  );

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