"use client";

import { useState, useMemo } from "react";
import { useNews, formatRelativeTime, formatFullDate, extractYouTubeId, CATEGORIES } from "@/context/NewsContext";
import type { NewsPost } from "@/context/NewsContext";

/* ── Media renderer ── */
function PostMedia({ post }: { post: NewsPost }) {
  if (post.mediaType === "youtube") {
    const vid = extractYouTubeId(post.mediaUrl);
    if (!vid) return null;
    return (
      <div className="relative w-full aspect-video bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${vid}`}
          title={post.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }
  if (post.mediaType === "image") {
    const src = post.imageBase64 || post.mediaUrl;
    if (!src) return null;
    return (
      <div className="w-full aspect-video bg-gray-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={post.title} className="w-full h-full object-cover" />
      </div>
    );
  }
  return null;
}

/* ── Category badge ── */
function CategoryBadge({ cat }: { cat: string }) {
  return (
    <span className="inline-block bg-[#09145c]/8 text-[#09145c] text-[9px] font-black tracking-[0.22em] uppercase px-2.5 py-1">
      {cat}
    </span>
  );
}

/* ── Featured card (large) ── */
function FeaturedCard({ post, onClick }: { post: NewsPost; onClick: () => void }) {
  const hasMedia = post.mediaType !== "none";
  return (
    <button
      onClick={onClick}
      className="w-full text-left group border border-gray-200 bg-white hover:border-[#09145c]/30 transition-colors duration-200"
    >
      {hasMedia && (
        <div className="overflow-hidden">
          <PostMedia post={post} />
        </div>
      )}
      {!hasMedia && (
        <div className="w-full h-48 bg-[#09145c] relative overflow-hidden flex items-end p-6">
          <div className="absolute inset-0 opacity-[0.06]"
            style={{ backgroundImage: "repeating-linear-gradient(90deg,white 0,white 1px,transparent 1px,transparent 48px),repeating-linear-gradient(0deg,white 0,white 1px,transparent 1px,transparent 48px)" }} />
          <span className="text-white/20 text-7xl font-black leading-none select-none"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
            PAN
          </span>
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="bg-[#09145c] text-white text-[9px] font-black tracking-[0.22em] uppercase px-2.5 py-1">
            Featured
          </span>
          <CategoryBadge cat={post.category} />
        </div>
        <h3
          className="text-[#09145c] text-xl font-extrabold leading-snug mb-3 group-hover:underline decoration-[#09145c]/30 underline-offset-2"
          style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
        >
          {post.title}
        </h3>
        <p className="text-gray-500 text-[13px] leading-relaxed line-clamp-3">
          {post.body.split("\n")[0]}
        </p>
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.12em]">{post.author}</span>
          <span className="text-gray-200">·</span>
          <time className="text-[11px] text-gray-400" title={formatFullDate(post.publishedAt)}>
            {formatRelativeTime(post.publishedAt)}
          </time>
          {post.updatedAt !== post.publishedAt && (
            <>
              <span className="text-gray-200">·</span>
              <span className="text-[10px] text-gray-400 italic">
                Updated {formatRelativeTime(post.updatedAt)}
              </span>
            </>
          )}
        </div>
      </div>
    </button>
  );
}

/* ── Regular card ── */
function NewsCard({ post, onClick }: { post: NewsPost; onClick: () => void }) {
  const hasMedia = post.mediaType !== "none";
  return (
    <button
      onClick={onClick}
      className="w-full text-left group border border-gray-200 bg-white hover:border-[#09145c]/30 transition-colors duration-200 flex flex-col"
    >
      {hasMedia && (
        <div className="overflow-hidden flex-shrink-0">
          <PostMedia post={post} />
        </div>
      )}
      {!hasMedia && (
        <div className="w-full h-28 bg-gradient-to-br from-[#09145c]/8 to-[#09145c]/3 flex items-center justify-center flex-shrink-0">
          <span className="text-[#09145c]/20 text-4xl font-black"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
            PAN
          </span>
        </div>
      )}
      <div className="p-5 flex flex-col flex-1">
        <CategoryBadge cat={post.category} />
        <h3
          className="text-[#09145c] text-[14px] font-extrabold leading-snug mt-2 mb-2 group-hover:underline decoration-[#09145c]/30 underline-offset-2"
          style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
        >
          {post.title}
        </h3>
        <p className="text-gray-500 text-[12px] leading-relaxed line-clamp-3 flex-1">
          {post.body.split("\n")[0]}
        </p>
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em] truncate">{post.author}</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <time className="text-[10px] text-gray-400" title={formatFullDate(post.publishedAt)}>
              {formatRelativeTime(post.publishedAt)}
            </time>
            {post.updatedAt !== post.publishedAt && (
              <span className="text-[9px] text-[#09145c]/50 italic whitespace-nowrap">· edited</span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}

/* ── Full post modal ── */
function PostModal({ post, onClose }: { post: NewsPost; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center p-4 sm:p-8 overflow-y-auto"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white w-full max-w-3xl my-auto shadow-2xl">
        {/* Modal header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <CategoryBadge cat={post.category} />
            {post.featured && (
              <span className="bg-[#09145c] text-white text-[9px] font-black tracking-[0.22em] uppercase px-2.5 py-1">
                Featured
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 transition-colors rounded"
            aria-label="Close"
          >
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Media */}
        {post.mediaType !== "none" && (
          <PostMedia post={post} />
        )}

        {/* Content */}
        <div className="p-7 sm:p-10">
          <h2
            className="text-[#09145c] text-2xl sm:text-3xl font-extrabold leading-tight mb-5"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
            {post.title}
          </h2>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-7 pb-5 border-b border-gray-100">
            <div className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.12em]">{post.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <time className="text-[11px] text-gray-500">
                Published: {formatFullDate(post.publishedAt)}
              </time>
            </div>
            {post.updatedAt !== post.publishedAt && (
              <div className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span className="text-[11px] text-[#09145c] font-semibold">
                  Last updated: {formatFullDate(post.updatedAt)}
                </span>
              </div>
            )}
          </div>

          {/* Body */}
          <div className="space-y-4">
            {post.body.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="text-gray-700 text-[14px] leading-[1.95]"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   PUBLIC NEWS COMPONENT
══════════════════════════════════════════════════ */
export default function News() {
  const { posts } = useNews();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPost, setSelectedPost] = useState<NewsPost | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const usedCategories = useMemo(() => {
    const cats = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...cats];
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q) || p.author.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [posts, activeCategory, searchQuery]);

  const featured = filtered.find((p) => p.featured) ?? filtered[0];
  const rest = filtered.filter((p) => p.id !== featured?.id);

  return (
    <section id="news" className="w-full bg-white">

      {/* ── Section header ── */}
      <div className="border-y border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className="w-1.5 h-16 bg-[#09145c] flex-shrink-0 mt-1" />
              <div>
                <p className="text-[#09145c] text-[10px] font-black tracking-[0.4em] uppercase mb-1">
                  Latest Updates
                </p>
                <h2
                  className="text-[#09145c] text-3xl md:text-4xl font-extrabold leading-tight"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  News & Field Updates
                </h2>
                <p className="text-gray-500 text-[13px] mt-2">
                  Stories, field reports, and programme updates from PAN's operations across Somalia.
                </p>
              </div>
            </div>
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search stories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 text-[12px] focus:outline-none focus:border-[#09145c] focus:ring-1 focus:ring-[#09145c] transition-colors bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Category filter ── */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex overflow-x-auto scrollbar-hide gap-0">
            {usedCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-3.5 text-[11px] font-black uppercase tracking-[0.14em] border-b-[3px] transition-colors duration-150 whitespace-nowrap ${
                  activeCategory === cat
                    ? "border-[#09145c] text-[#09145c]"
                    : "border-transparent text-gray-400 hover:text-[#09145c] hover:border-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── News grid ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-12">
        {filtered.length === 0 ? (
          <div className="py-24 text-center border border-dashed border-gray-200">
            <div className="w-12 h-12 bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <p className="text-gray-400 text-[13px] font-semibold">No stories found</p>
            <p className="text-gray-300 text-[12px] mt-1">Try a different category or search term</p>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Featured */}
            {featured && (
              <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6 items-stretch">
                <FeaturedCard post={featured} onClick={() => setSelectedPost(featured)} />

                {/* Side stack */}
                {rest.length > 0 && (
                  <div className="flex flex-col gap-4">
                    {/* Timestamp ticker for the featured */}
                    <div className="bg-[#09145c] px-5 py-3 flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                      <p className="text-white/70 text-[11px] font-bold tracking-[0.15em] uppercase">
                        Latest update: <span className="text-white">{formatRelativeTime(posts[0]?.updatedAt ?? posts[0]?.publishedAt)}</span>
                      </p>
                    </div>
                    {rest.slice(0, 2).map((post) => (
                      <NewsCard key={post.id} post={post} onClick={() => setSelectedPost(post)} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Remaining grid */}
            {rest.length > 2 && (
              <>
                <div className="border-t border-gray-100 pt-8">
                  <p className="text-[10px] font-black tracking-[0.3em] uppercase text-gray-400 mb-5">More Stories</p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {rest.slice(2).map((post) => (
                      <NewsCard key={post.id} post={post} onClick={() => setSelectedPost(post)} />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* ── Post count strip ── */}
      <div className="border-t border-gray-200 bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          <p className="text-gray-400 text-[11px]">
            Showing <span className="font-bold text-[#09145c]">{filtered.length}</span> of{" "}
            <span className="font-bold text-[#09145c]">{posts.length}</span> stories
          </p>
          <div className="flex items-center gap-2 text-[11px] text-gray-400">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            Live updates enabled
          </div>
        </div>
      </div>

      {/* ── Modal ── */}
      {selectedPost && (
        <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </section>
  );
}