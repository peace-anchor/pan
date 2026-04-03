"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";

import { NewsPost } from "@/types/news";
import { authFetch } from "./AuthContext";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

interface NewsContextValue {
  posts: NewsPost[];
  isLoading: boolean;
  fetchPosts: () => Promise<void>;
  createPost: (data: Omit<NewsPost, "id" | "publishedAt" | "updatedAt">) => Promise<void>;
  updatePost: (id: string, data: Partial<Omit<NewsPost, "id" | "publishedAt">>) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
}

const NewsContext = createContext<NewsContextValue | null>(null);

// Django REST uses trailing slashes
function newsUrl(id?: string | number) {
  return id != null
    ? `${API_BASE}/news/${id}/`
    : `${API_BASE}/news/`;
}

export function NewsProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    try {
      // Public read — no auth needed
      const res = await fetch(newsUrl());
      if (!res.ok) throw new Error(`Failed to fetch news (${res.status})`);
      const data: NewsPost[] = await res.json();
      // Sort newest first
      data.sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
      setPosts(data);
    } catch (err) {
      console.error("NewsProvider fetchPosts error:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const createPost = useCallback(
    async (data: Omit<NewsPost, "id" | "publishedAt" | "updatedAt">) => {
      const res = await authFetch(newsUrl(), {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(JSON.stringify(err));
      }
      await fetchPosts();
    },
    [fetchPosts]
  );

  const updatePost = useCallback(
    async (id: string, data: Partial<Omit<NewsPost, "id" | "publishedAt">>) => {
      const res = await authFetch(newsUrl(id), {
        method: "PUT",
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(JSON.stringify(err));
      }
      await fetchPosts();
    },
    [fetchPosts]
  );

  const deletePost = useCallback(
    async (id: string) => {
      const res = await authFetch(newsUrl(id), { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete post");
      await fetchPosts();
    },
    [fetchPosts]
  );

  return (
    <NewsContext.Provider
      value={{ posts, isLoading, fetchPosts, createPost, updatePost, deletePost }}
    >
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const ctx = useContext(NewsContext);
  if (!ctx) throw new Error("useNews must be used within a NewsProvider");
  return ctx;
}