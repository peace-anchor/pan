"use client";

import { useState, useMemo } from "react";
import { useNews } from "@/context/NewsContext";
import {
  formatRelativeTime,
  formatFullDate,
  extractYouTubeId,
} from "@/utils/news";
import type { NewsPost } from "@/types/news";

const PAGE_SIZE = 6;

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
    <span className="inline-block bg-[#09145c]/10 text-[#09145c] text-[9px] font-black tracking-[0.22em] uppercase px-2.5 py-1">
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
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg,white 0,white 1px,transparent 1px,transparent 48px),repeating-linear-gradient(0deg,white 0,white 1px,transparent 1px,transparent 48px)",
            }}
          />
          <span
            className="text-white/20 text-7xl font-black leading-none select-none"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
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
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.12em]">
            {post.author}
          </span>
          <span className="text-gray-200">·</span>
          <time className="text-[11px] text-gray-400" title={formatFullDate(post.publishedAt)}>
            {formatRelativeTime(post.publishedAt)}
          </time>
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
        <div className="w-full h-28 bg-gradient-to-br from-[#09145c]/10 to-[#09145c]/5 flex items-center justify-center flex-shrink-0">
          <span
            className="text-[#09145c]/20 text-4xl font-black"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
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
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em] truncate">
            {post.author}
          </span>
          <time className="text-[10px] text-gray-400" title={formatFullDate(post.publishedAt)}>
            {formatRelativeTime(post.publishedAt)}
          </time>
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
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-3xl my-auto shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <CategoryBadge cat={post.category} />
            {post.featured && (
              <span className="bg-[#09145c] text-white text-[9px] font-black tracking-[0.22em] uppercase px-2.5 py-1">
                Featured
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {post.mediaType !== "none" && <PostMedia post={post} />}

        <div className="p-7 sm:p-10">
          <h2
            className="text-[#09145c] text-2xl sm:text-3xl font-extrabold mb-5"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
            {post.title}
          </h2>
          <div className="flex items-center gap-4 mb-7 pb-5 border-b border-gray-100 text-[11px] text-gray-500 font-bold uppercase tracking-[0.12em]">
            <span>{post.author}</span>
            <span>·</span>
            <time>{formatFullDate(post.publishedAt)}</time>
          </div>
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

/* ── Main Component ── */
export default function News() {
  const { posts, isLoading } = useNews();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPost, setSelectedPost] = useState<NewsPost | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const usedCategories = useMemo(() => {
    const cats = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...cats];
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [posts, activeCategory, searchQuery]);

  // Reset visible count when filter/search changes
  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setVisibleCount(PAGE_SIZE);
  };

  const featured = filtered.find((p) => p.featured) ?? filtered[0];
  // All non-featured posts
  const rest = filtered.filter((p) => p.id !== featured?.id);

  // First 2 sidebar cards are always shown alongside featured (count toward PAGE_SIZE)
  // Remaining cards are paginated
  const sidebarCards = rest.slice(0, 2);
  const extraCards = rest.slice(2);

  // visibleCount applies to extraCards
  const visibleExtra = extraCards.slice(0, visibleCount);
  const hasMore = extraCards.length > visibleCount;
  const remaining = Math.min(PAGE_SIZE, extraCards.length - visibleCount);

  return (
    <section id="news" className="w-full bg-white">
      {/* Header */}
      <div className="border-y border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          {/* Title — left-aligned at all breakpoints */}
          <div className="flex gap-5">
            <div className="w-1.5 h-16 bg-[#09145c] flex-shrink-0" />
            <div>
              <p className="text-[#09145c] text-[10px] font-black tracking-[0.4em] uppercase mb-1">
                Latest
              </p>
              <h2
                className="text-[#09145c] text-3xl font-extrabold"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Updates
              </h2>
            </div>
          </div>

          {/* Search — full width on mobile, fixed width on desktop */}
          <input
            type="text"
            placeholder="Search stories..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full sm:w-64 pl-4 pr-4 py-2.5 border border-gray-200 text-[12px] focus:outline-none focus:border-[#09145c]"
          />
        </div>
      </div>

      {/* Category filter tabs */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex gap-4 overflow-x-auto scrollbar-hide">
          {usedCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-3.5 text-[11px] font-black uppercase tracking-[0.14em] border-b-[3px] transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? "border-[#09145c] text-[#09145c]"
                  : "border-transparent text-gray-400 hover:text-[#09145c]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {isLoading ? (
          <div className="py-20 text-center">
            <div className="inline-flex items-center gap-2 text-gray-400 text-[12px] font-bold uppercase tracking-[0.14em]">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Loading stories…
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center text-gray-400 text-[13px]">
            No stories found matching your criteria.
          </div>
        ) : (
          <div className="space-y-10">
            {/* Featured hero row */}
            {featured && (
              <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6">
                <FeaturedCard
                  post={featured}
                  onClick={() => setSelectedPost(featured)}
                />
                <div className="flex flex-col gap-4">
                  {sidebarCards.map((post) => (
                    <NewsCard
                      key={post.id}
                      post={post}
                      onClick={() => setSelectedPost(post)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Additional cards — paginated */}
            {visibleExtra.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 border-t border-gray-100 pt-8">
                {visibleExtra.map((post) => (
                  <NewsCard
                    key={post.id}
                    post={post}
                    onClick={() => setSelectedPost(post)}
                  />
                ))}
              </div>
            )}

            {/* Show more / Show less */}
            {(hasMore || visibleCount > PAGE_SIZE) && (
              <div className="flex items-center gap-6 pt-2">
                <div className="flex-1 h-px bg-gray-200" />
                <div className="flex items-center gap-3">
                  {hasMore && (
                    <button
                      onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
                      className="flex items-center gap-2 px-5 py-2.5 border border-[#09145c] text-[#09145c] text-[11px] font-black uppercase tracking-[0.18em] hover:bg-[#09145c] hover:text-white transition-colors duration-200"
                    >
                      <span>Show {remaining} more</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  )}
                  {visibleCount > PAGE_SIZE && (
                    <button
                      onClick={() => setVisibleCount(PAGE_SIZE)}
                      className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-gray-400 text-[11px] font-black uppercase tracking-[0.18em] hover:border-gray-400 hover:text-gray-600 transition-colors duration-200"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
                      </svg>
                      <span>Show less</span>
                    </button>
                  )}
                </div>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
            )}
          </div>
        )}
      </div>

      {selectedPost && (
        <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </section>
  );
}