"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type {
  NewsPost,
  CreateNewsPayload,
  UpdateNewsPayload,
  CategoryPayload,
  NewsContextValue,
  CategoryDeleteResult,
} from "@/types/news";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

const NewsContext = createContext<NewsContextValue | null>(null);

export function NewsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [categories, setCategories] = useState<CategoryPayload[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(false);

  // ─── helpers ────────────────────────────────────────────────────────────────

  const authHeaders = (): Record<string, string> => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  // ─── Posts ───────────────────────────────────────────────────────────────────

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/news/`);
      const data = await res.json();
      // Map backend snake_case / mixed fields → our camelCase NewsPost shape
      const mapped: NewsPost[] = (data.results ?? data).map((p: Record<string, unknown>) => ({
        id: String(p.id),
        title: p.title as string,
        body: p.body as string,
        author: p.author as string,
        category: (p.categoryName ?? p.category) as string,
        categoryId: p.category as number,
        featured: p.featured as boolean,
        mediaType: (p.mediaType ?? "none") as NewsPost["mediaType"],
        mediaUrl: (p.mediaUrl ?? "") as string,
        imageBase64: (p.imageBase64 ?? "") as string,
        publishedAt: p.publishedAt as string,
        updatedAt: p.updatedAt as string,
      }));
      setPosts(mapped);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createPost = useCallback(async (data: CreateNewsPayload) => {
    const res = await fetch(`${API_BASE}/news/`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(JSON.stringify(err));
    }
    await fetchPosts();
  }, [fetchPosts]);

  const updatePost = useCallback(async (id: string, data: UpdateNewsPayload) => {
    const res = await fetch(`${API_BASE}/news/${id}/`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(JSON.stringify(err));
    }
    await fetchPosts();
  }, [fetchPosts]);

  const deletePost = useCallback(async (id: string) => {
    const res = await fetch(`${API_BASE}/news/${id}/`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(JSON.stringify(err));
    }
    await fetchPosts();
  }, [fetchPosts]);

  // ─── Categories ──────────────────────────────────────────────────────────────

  const fetchCategories = useCallback(async () => {
    setCategoriesLoading(true);
    try {
      const res = await fetch(`${API_BASE}/categories/`);
      const data = await res.json();
      setCategories(data.results ?? data);
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  const createCategory = useCallback(async (name: string) => {
    const res = await fetch(`${API_BASE}/categories/`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ name }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(JSON.stringify(err));
    }
    await fetchCategories();
  }, [fetchCategories]);

  const updateCategory = useCallback(async (id: number, name: string) => {
    const res = await fetch(`${API_BASE}/categories/${id}/`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ name }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(JSON.stringify(err));
    }
    await fetchCategories();
  }, [fetchCategories]);

  const deleteCategory = useCallback(async (id: number): Promise<CategoryDeleteResult> => {
    const res = await fetch(`${API_BASE}/categories/${id}/`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (res.status === 204) return { ok: true };
    const err = await res.json().catch(() => ({}));
    return { ok: false, error: err.error ?? "Failed to delete category." };
  }, [fetchCategories]);

  // ─── Init ────────────────────────────────────────────────────────────────────

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, [fetchPosts, fetchCategories]);

  return (
    <NewsContext.Provider
      value={{
        posts,
        categories,
        isLoading,
        categoriesLoading,
        fetchPosts,
        fetchCategories,
        createPost,
        updatePost,
        deletePost,
        createCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
}

export function useNews(): NewsContextValue {
  const ctx = useContext(NewsContext);
  if (!ctx) throw new Error("useNews must be used inside <NewsProvider>");
  return ctx;
}