"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const API = process.env.NEXT_PUBLIC_API_URL;

interface Category {
  id: number;
  name: string;
}

interface NewsItem {
  id: number;
  title: string;
  body: string;
  author: string;
  category: number;
  featured: boolean;
  image_base64?: string;
  media_url?: string;
  published_at: string;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function readTime(body: string) {
  const words = body.trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function excerpt(body: string, max = 140) {
  return body.length > max ? body.slice(0, max).trimEnd() + "…" : body;
}

// Article Modal
function ArticleModal({ item, catName, onClose }: {
  item: NewsItem;
  catName: string;
  onClose: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const imgSrc = item.image_base64 ? `data:image/jpeg;base64,${item.image_base64}` : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm overflow-y-auto py-8 px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center text-white"
        >
          ✕
        </button>

        <div className="px-7 md:px-10 py-8">
          <div className="flex flex-wrap items-center gap-2 mb-5 text-xs">
            <span className="font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#e8f7ef] text-[#00a650]">
              {catName}
            </span>
            {item.featured && (
              <span className="font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#fff200] text-[#1a3d2b]">
                ★ Featured
              </span>
            )}
            <span className="text-gray-400">{formatDate(item.published_at)}</span>
            <span className="text-gray-400">·</span>
            <span className="text-gray-400">{readTime(item.body)}</span>
          </div>

          <h2 className="text-[#1a3d2b] text-2xl md:text-3xl font-bold leading-snug mb-3 font-serif">
            {item.title}
          </h2>

          <div className="flex items-center gap-2 mb-7 pb-6 border-b border-gray-100">
            <div className="w-7 h-7 rounded-full bg-[#1a3d2b] flex items-center justify-center text-white text-xs font-bold">
              {item.author.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm text-gray-500">
              by <span className="font-semibold text-[#1a3d2b]">{item.author}</span>
            </span>
          </div>

          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
            {item.body}
          </div>

          {item.media_url && (
            <a
              href={item.media_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-[#00a650] font-bold text-sm hover:underline"
            >
              View Media / Source →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function News() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState<number | "all">("all");
  const [search, setSearch] = useState("");
  const [openItem, setOpenItem] = useState<NewsItem | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [newsRes, catRes] = await Promise.all([
          fetch(`${API}/news/`),
          fetch(`${API}/categories/`),
        ]);
        if (!newsRes.ok || !catRes.ok) throw new Error("Load failed");
        const [newsData, catData] = await Promise.all([newsRes.json(), catRes.json()]);
        setNews(newsData);
        setCategories(catData);
      } catch {
        setError("Could not load articles. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const getCatName = (id: number) => categories.find((c) => c.id === id)?.name ?? "";

  const filtered = news.filter((n) => {
    const matchCat = activeCategory === "all" || n.category === activeCategory;
    const q = search.toLowerCase();
    const matchSearch = !search || n.title.toLowerCase().includes(q) || 
                        n.author.toLowerCase().includes(q) || n.body.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const hero = filtered.find((n) => n.featured) || filtered[0];
  const grid = filtered.filter((n) => n !== hero);
  const imgSrc = (item: NewsItem) => item.image_base64 ? `data:image/jpeg;base64,${item.image_base64}` : null;

  return (
    <main className="bg-white min-h-screen">
      {/* Search & Filter Bar */}
      <div className="sticky top-16 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-5 py-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#00a650]"
            />
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                ✕
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                activeCategory === "all" ? "bg-[#1a3d2b] text-white" : "bg-gray-100 text-gray-500"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition whitespace-nowrap ${
                  activeCategory === cat.id ? "bg-[#00a650] text-white" : "bg-gray-100 text-gray-500"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-12">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl px-5 py-4 mb-8 text-red-600 text-sm">
            {error}
          </div>
        )}

        {loading && (
          <div className="space-y-8">
            <div className="animate-pulse bg-gray-100 rounded-3xl h-80" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse bg-gray-100 rounded-3xl h-96" />
              ))}
            </div>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center text-5xl">
              📰
            </div>
            <p className="text-[#1a3d2b] font-bold text-xl font-serif">
              {search ? "No results found" : "No articles yet"}
            </p>
            <p className="text-gray-400 text-sm max-w-xs">
              {search ? "Try a different search term." : "Check back soon for new stories."}
            </p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="space-y-12">
            {/* Hero Card */}
            {hero && (
              <button
                onClick={() => setOpenItem(hero)}
                className="group w-full text-left rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all bg-white"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative h-64 lg:h-auto min-h-[280px] bg-[#1a3d2b]">
                    {imgSrc(hero) ? (
                      <Image src={imgSrc(hero)!} alt={hero.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#1a3d2b] to-[#00a650] flex items-center justify-center text-7xl opacity-20">
                        📰
                      </div>
                    )}
                  </div>

                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-2 mb-5 text-xs">
                      <span className="font-black uppercase px-3 py-1 rounded-full bg-[#e8f7ef] text-[#00a650]">
                        {getCatName(hero.category)}
                      </span>
                      <span className="text-gray-400">{formatDate(hero.published_at)}</span>
                    </div>

                    <h2 className="text-[#1a3d2b] text-2xl lg:text-3xl font-bold leading-snug mb-4 group-hover:text-[#00a650] transition-colors font-serif">
                      {hero.title}
                    </h2>

                    <p className="text-gray-500 text-sm leading-relaxed mb-7 line-clamp-4">
                      {excerpt(hero.body, 220)}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#1a3d2b] flex items-center justify-center text-white text-xs font-bold">
                          {hero.author.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-semibold text-[#1a3d2b]">{hero.author}</span>
                      </div>
                      <div className="text-[#00a650] font-bold text-sm">Read Story →</div>
                    </div>
                  </div>
                </div>
              </button>
            )}

            {/* Grid */}
            {grid.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {grid.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setOpenItem(item)}
                    className="group w-full text-left bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all"
                  >
                    <div className="relative h-48 bg-[#f0faf5]">
                      {imgSrc(item) ? (
                        <Image src={imgSrc(item)!} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-[#e8f7ef] to-[#f0faf5] flex items-center justify-center text-5xl opacity-30">
                          📰
                        </div>
                      )}
                      <div className="absolute bottom-3 left-3">
                        <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-white/90 text-[#1a3d2b]">
                          {getCatName(item.category)}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3 text-xs text-gray-400">
                        <span>{formatDate(item.published_at)}</span>
                        <span>·</span>
                        <span>{readTime(item.body)}</span>
                      </div>

                      <h3 className="text-[#1a3d2b] font-bold text-lg leading-snug mb-3 group-hover:text-[#00a650] transition-colors line-clamp-3 font-serif">
                        {item.title}
                      </h3>

                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                        {excerpt(item.body)}
                      </p>

                      <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-50">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#1a3d2b] flex items-center justify-center text-white text-[10px] font-bold">
                            {item.author.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-xs font-semibold text-gray-500">{item.author}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {openItem && (
        <ArticleModal item={openItem} catName={getCatName(openItem.category)} onClose={() => setOpenItem(null)} />
      )}
    </main>
  );
}