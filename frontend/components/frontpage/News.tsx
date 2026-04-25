"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL;

// ─── Types ────────────────────────────────────
interface Category { id: number; name: string; }
interface NewsItem {
  id: number;
  title: string;
  body: string;
  author: string;
  category: number;
  category_name?: string;
  featured: boolean;
  media_type?: string;
  media_url?: string;
  image_base64?: string;
  published_at: string;
}

// ─── Helpers ─────────────────────────────────
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
}
function readTime(body: string) {
  const words = body.trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}
function excerpt(body: string, max = 140) {
  return body.length > max ? body.slice(0, max).trimEnd() + "…" : body;
}
function imgSrc(item: NewsItem) {
  if (item.image_base64) return `data:image/jpeg;base64,${item.image_base64}`;
  return null;
}

// ─── Fade-in hook ─────────────────────────────
function useFade(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return { ref, v };
}
function FadeIn({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const { ref, v } = useFade();
  return (
    <div ref={ref} className={className} style={{
      opacity: v ? 1 : 0,
      transform: v ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>{children}</div>
  );
}

// ─── Article Modal ────────────────────────────
function ArticleModal({ item, catName, onClose }: {
  item: NewsItem; catName: string; onClose: () => void;
}) {
  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, []);

  const src = imgSrc(item);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm overflow-y-auto py-8 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative animate-[modalIn_0.3s_ease_both]">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Cover image */}
        {src ? (
          <div className="relative w-full h-56 md:h-72">
            <Image src={src} alt={item.title} fill className="object-cover" sizes="700px" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        ) : (
          <div className="w-full h-32 bg-gradient-to-br from-[#1a3d2b] to-[#00a650] flex items-center justify-center">
            <span className="text-5xl opacity-30">📰</span>
          </div>
        )}

        {/* Content */}
        <div className="px-7 md:px-10 py-8">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#e8f7ef] text-[#00a650]">
              {catName}
            </span>
            {item.featured && (
              <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#fff200] text-[#1a3d2b]">
                ★ Featured
              </span>
            )}
            <span className="text-xs text-gray-400">{formatDate(item.published_at)}</span>
            <span className="text-xs text-gray-400">·</span>
            <span className="text-xs text-gray-400">{readTime(item.body)}</span>
          </div>

          <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold leading-snug mb-3"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
            {item.title}
          </h2>

          <div className="flex items-center gap-2 mb-7 pb-6 border-b border-gray-100">
            <div className="w-7 h-7 rounded-full bg-[#1a3d2b] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {item.author.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm text-gray-500">by <span className="font-semibold text-[#1a3d2b]">{item.author}</span></span>
          </div>

          {/* Body */}
          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed text-[15px]"
            style={{ whiteSpace: "pre-wrap" }}>
            {item.body}
          </div>

          {/* Media link */}
          {item.media_url && (
            <a href={item.media_url} target="_blank" rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-[#00a650] font-bold text-sm hover:underline">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Media / Source
            </a>
          )}
        </div>
      </div>

      <style jsx global>{`
        @keyframes modalIn {
          from { opacity: 0; transform: translateY(24px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

// ─── Skeleton loader ─────────────────────────
function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse bg-gray-100 rounded-xl ${className}`} />;
}

// ─── Main News Page ───────────────────────────
export default function News() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState<number | "all">("all");
  const [search, setSearch] = useState("");
  const [openItem, setOpenItem] = useState<NewsItem | null>(null);

  // Load
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [nr, cr] = await Promise.all([
          fetch(`${API}/news/`),
          fetch(`${API}/categories/`),
        ]);
        if (!nr.ok || !cr.ok) throw new Error("Load failed");
        const [nd, cd] = await Promise.all([nr.json(), cr.json()]);
        setNews(nd);
        setCategories(cd);
      } catch {
        setError("Could not load articles. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const getCatName = (id: number) => categories.find((c) => c.id === id)?.name ?? "";

  // Filter
  const filtered = news.filter((n) => {
    const matchCat = activeCategory === "all" || n.category === activeCategory;
    const matchSearch = !search.trim() ||
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.author.toLowerCase().includes(search.toLowerCase()) ||
      n.body.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  // Split: featured hero(s) + rest
  const featured = filtered.filter((n) => n.featured);
  const hero = featured[0] ?? filtered[0] ?? null;
  const grid = filtered.filter((n) => n !== hero);

  return (
    <main className="bg-white overflow-hidden">
      {/* ── SEARCH + FILTER BAR ── */}
      <div className="sticky top-[64px] z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-4 flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, authors…"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-[#00a650] transition-all"
            />
            {search && (
              <button onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-none flex-nowrap">
            <button
              onClick={() => setActiveCategory("all")}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                activeCategory === "all"
                  ? "bg-[#1a3d2b] text-white shadow-sm"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(activeCategory === cat.id ? "all" : cat.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-[#00a650] text-white shadow-sm"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-12">

        {/* ── ERROR ── */}
        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-2xl px-5 py-4 mb-8">
            <svg className="w-5 h-5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {/* ── SKELETON ── */}
        {loading && (
          <div className="flex flex-col gap-8">
            {/* Hero skeleton */}
            <Skeleton className="w-full h-80 rounded-3xl" />
            {/* Grid skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <Skeleton className="w-full h-44" />
                  <Skeleton className="w-3/4 h-4" />
                  <Skeleton className="w-full h-3" />
                  <Skeleton className="w-1/2 h-3" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── EMPTY STATE ── */}
        {!loading && !error && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center">
              <svg className="w-10 h-10 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-[#1a3d2b] font-bold text-xl" style={{ fontFamily: "'Georgia', serif" }}>
              {search ? "No results found" : "No articles yet"}
            </p>
            <p className="text-gray-400 text-sm max-w-xs">
              {search ? `Try a different search term or clear the filter.` : "Check back soon — our team is working on new stories from the field."}
            </p>
            {search && (
              <button onClick={() => { setSearch(""); setActiveCategory("all"); }}
                className="mt-2 text-xs font-bold text-[#00a650] hover:underline">
                Clear filters
              </button>
            )}
          </div>
        )}

        {/* ── CONTENT ── */}
        {!loading && !error && filtered.length > 0 && (
          <div className="flex flex-col gap-12">

            {/* ── FEATURED HERO CARD ── */}
            {hero && (
              <FadeIn>
                <button
                  onClick={() => setOpenItem(hero)}
                  className="group w-full text-left rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 bg-white focus:outline-none focus:ring-2 focus:ring-[#00a650]/40"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Image */}
                    <div className="relative h-64 lg:h-auto min-h-[280px] overflow-hidden bg-[#1a3d2b]">
                      {imgSrc(hero) ? (
                        <Image
                          src={imgSrc(hero)!}
                          alt={hero.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width:1024px) 100vw, 50vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-[#1a3d2b] to-[#00a650] flex items-center justify-center">
                          <span className="text-7xl opacity-20">📰</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 group-hover:to-black/5 transition-all duration-500" />
                      {/* Featured badge */}
                      {hero.featured && (
                        <div className="absolute top-5 left-5">
                          <span className="inline-flex items-center gap-1.5 bg-[#fff200] text-[#1a3d2b] text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
                            ★ Featured Story
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Text */}
                    <div className="flex flex-col justify-center p-8 lg:p-12">
                      <div className="flex flex-wrap items-center gap-2 mb-5">
                        <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-[#e8f7ef] text-[#00a650]">
                          {getCatName(hero.category)}
                        </span>
                        <span className="text-xs text-gray-400">{formatDate(hero.published_at)}</span>
                        <span className="text-xs text-gray-300">·</span>
                        <span className="text-xs text-gray-400">{readTime(hero.body)}</span>
                      </div>

                      <h2 className="text-[#1a3d2b] text-2xl lg:text-3xl xl:text-4xl font-bold leading-snug mb-4 group-hover:text-[#00a650] transition-colors duration-300"
                        style={{ fontFamily: "'Georgia', serif" }}>
                        {hero.title}
                      </h2>

                      <p className="text-gray-500 text-sm leading-relaxed mb-7 line-clamp-4">
                        {excerpt(hero.body, 220)}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-[#1a3d2b] flex items-center justify-center text-white text-xs font-bold">
                            {hero.author.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-sm font-semibold text-[#1a3d2b]">{hero.author}</span>
                        </div>
                        <div className="inline-flex items-center gap-2 text-[#00a650] font-bold text-sm group-hover:gap-3 transition-all duration-200">
                          Read Story
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </FadeIn>
            )}

            {/* ── RESULTS COUNT ── */}
            {(search || activeCategory !== "all") && (
              <FadeIn>
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-gray-100" />
                  <span className="text-xs text-gray-400 font-semibold uppercase tracking-widest flex-shrink-0">
                    {filtered.length} result{filtered.length !== 1 ? "s" : ""}
                    {search ? ` for "${search}"` : ""}
                    {activeCategory !== "all" ? ` in ${getCatName(activeCategory as number)}` : ""}
                  </span>
                  <div className="h-px flex-1 bg-gray-100" />
                </div>
              </FadeIn>
            )}

            {/* ── GRID ── */}
            {grid.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {grid.map((item, i) => {
                  const src = imgSrc(item);
                  return (
                    <FadeIn key={item.id} delay={i * 55}>
                      <button
                        onClick={() => setOpenItem(item)}
                        className="group w-full text-left bg-white rounded-3xl border border-gray-100 overflow-hidden
                          hover:border-[#00a650]/25 hover:shadow-xl transition-all duration-400 focus:outline-none focus:ring-2 focus:ring-[#00a650]/30 flex flex-col h-full"
                      >
                        {/* Thumbnail */}
                        <div className="relative h-48 overflow-hidden bg-[#f0faf5] flex-shrink-0">
                          {src ? (
                            <Image
                              src={src} alt={item.title} fill
                              className="object-cover group-hover:scale-105 transition-transform duration-600"
                              sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#e8f7ef] to-[#f0faf5]">
                              <span className="text-5xl opacity-30">📰</span>
                            </div>
                          )}
                          {/* Category chip over image */}
                          <div className="absolute bottom-3 left-3">
                            <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#1a3d2b] shadow-sm">
                              {getCatName(item.category)}
                            </span>
                          </div>
                          {item.featured && (
                            <div className="absolute top-3 right-3">
                              <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-[#fff200] text-[#1a3d2b]">★</span>
                            </div>
                          )}
                        </div>

                        {/* Body */}
                        <div className="flex flex-col flex-1 p-6">
                          <div className="flex items-center gap-2 mb-3 text-xs text-gray-400">
                            <span>{formatDate(item.published_at)}</span>
                            <span>·</span>
                            <span>{readTime(item.body)}</span>
                          </div>

                          <h3 className="text-[#1a3d2b] font-bold text-lg leading-snug mb-3 group-hover:text-[#00a650] transition-colors duration-300 line-clamp-3"
                            style={{ fontFamily: "'Georgia', serif" }}>
                            {item.title}
                          </h3>

                          <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 flex-1">
                            {excerpt(item.body)}
                          </p>

                          {/* Footer */}
                          <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-50">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-[#1a3d2b] flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                                {item.author.charAt(0).toUpperCase()}
                              </div>
                              <span className="text-xs font-semibold text-gray-500 truncate max-w-[100px]">{item.author}</span>
                            </div>
                            <div className="flex items-center gap-1 text-[#00a650] text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              Read
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </button>
                    </FadeIn>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── ARTICLE MODAL ── */}
      {openItem && (
        <ArticleModal
          item={openItem}
          catName={getCatName(openItem.category)}
          onClose={() => setOpenItem(null)}
        />
      )}
    </main>
  );
}