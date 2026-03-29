"use client";

import { useState } from "react";
import Link from "next/link";
import { useNews, formatRelativeTime, formatFullDate } from "@/context/NewsContext";

export default function PostsPage() {
  const { posts, deletePost, updatePost } = useNews();
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "title">("newest");

  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];

  const filtered = posts
    .filter((p) => {
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.author.toLowerCase().includes(search.toLowerCase());
      const matchCat = filterCat === "All" || p.category === filterCat;
      return matchSearch && matchCat;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      if (sortBy === "oldest") return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      return a.title.localeCompare(b.title);
    });

  return (
    <div className="p-6 sm:p-8 max-w-6xl mx-auto">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] font-black tracking-[0.38em] uppercase text-[#09145c] mb-1">Content Management</p>
          <h1
            className="text-[#09145c] text-2xl font-extrabold"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
            All Posts
          </h1>
          <p className="text-gray-500 text-[12px] mt-1">
            {posts.length} {posts.length === 1 ? "story" : "stories"} published
          </p>
        </div>
        <Link
          href="/dashboard/post"
          className="flex items-center gap-2 bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.14em] px-5 py-2.5 hover:bg-[#0d1e85] transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          New Post
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Search */}
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 text-[12px] focus:outline-none focus:border-[#09145c] focus:ring-1 focus:ring-[#09145c] bg-white transition-colors"
          />
        </div>
        {/* Category */}
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="border border-gray-200 px-3 py-2.5 text-[12px] text-gray-600 focus:outline-none focus:border-[#09145c] bg-white"
        >
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="border border-gray-200 px-3 py-2.5 text-[12px] text-gray-600 focus:outline-none focus:border-[#09145c] bg-white"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="title">A → Z</option>
        </select>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="border border-dashed border-gray-200 py-16 text-center">
          <svg className="w-10 h-10 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-gray-400 text-[13px] font-semibold">No posts match your search</p>
          <p className="text-gray-300 text-[12px] mt-1">Try adjusting the filters above</p>
        </div>
      ) : (
        <div className="border border-gray-200">
          {/* Column headers */}
          <div className="hidden sm:grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 items-center px-5 py-3 bg-gray-50 border-b border-gray-200">
            <div className="w-8" />
            <p className="text-[9px] font-black tracking-[0.25em] uppercase text-gray-400">Title</p>
            <p className="text-[9px] font-black tracking-[0.25em] uppercase text-gray-400 w-24 text-center">Category</p>
            <p className="text-[9px] font-black tracking-[0.25em] uppercase text-gray-400 w-28 text-right">Published</p>
            <p className="text-[9px] font-black tracking-[0.25em] uppercase text-gray-400 w-20 text-center">Actions</p>
          </div>

          <div className="divide-y divide-gray-100">
            {filtered.map((post) => (
              <div
                key={post.id}
                className={`flex sm:grid sm:grid-cols-[auto_1fr_auto_auto_auto] gap-4 items-start sm:items-center px-5 py-4 hover:bg-gray-50/60 transition-colors group ${confirmDeleteId === post.id ? "bg-red-50/30" : ""}`}
              >
                {/* Media icon */}
                <div className="w-8 h-8 bg-gray-100 flex items-center justify-center text-sm flex-shrink-0">
                  {post.mediaType === "youtube" ? (
                    <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  ) : post.mediaType === "image" ? (
                    <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  )}
                </div>

                {/* Title + meta */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                    <p className="text-[#09145c] text-[13px] font-bold truncate max-w-[300px]">{post.title}</p>
                    {post.featured && (
                      <span className="text-[8px] font-black tracking-[0.15em] uppercase bg-amber-100 text-amber-700 border border-amber-200 px-1.5 py-0.5">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-[10px]">
                    By {post.author}
                    {post.updatedAt !== post.publishedAt && (
                      <span className="ml-2 text-[#09145c]/50 italic">· edited {formatRelativeTime(post.updatedAt)}</span>
                    )}
                  </p>
                </div>

                {/* Category */}
                <div className="hidden sm:block w-24 text-center">
                  <span className="text-[8px] font-black tracking-[0.15em] uppercase bg-[#09145c]/8 text-[#09145c] px-2 py-0.5">
                    {post.category}
                  </span>
                </div>

                {/* Date */}
                <div className="hidden sm:block w-28 text-right">
                  <time className="text-[10px] text-gray-400" title={formatFullDate(post.publishedAt)}>
                    {formatRelativeTime(post.publishedAt)}
                  </time>
                </div>

                {/* Actions */}
                <div className="w-20 flex items-center justify-end gap-1.5 flex-shrink-0">
                  {/* Feature star */}
                  <button
                    onClick={() => updatePost(post.id, { featured: !post.featured })}
                    title={post.featured ? "Unfeature" : "Set as featured"}
                    className={`w-7 h-7 flex items-center justify-center transition-colors ${post.featured ? "text-amber-400 hover:text-gray-300" : "text-gray-200 hover:text-amber-400"}`}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </button>

                  {/* Edit */}
                  <Link
                    href={`/dashboard/post?edit=${post.id}`}
                    className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-[#09145c] transition-colors"
                    title="Edit post"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </Link>

                  {/* Delete */}
                  {confirmDeleteId === post.id ? (
                    <div className="flex items-center gap-1 absolute right-4 bg-white border border-gray-200 shadow-lg px-3 py-2 z-10">
                      <p className="text-[10px] text-gray-600 font-bold mr-1">Delete?</p>
                      <button
                        onClick={() => { deletePost(post.id); setConfirmDeleteId(null); }}
                        className="text-[10px] font-black uppercase tracking-wider bg-red-500 text-white px-2 py-1 hover:bg-red-600 transition-colors"
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => setConfirmDeleteId(null)}
                        className="text-[10px] font-black uppercase tracking-wider bg-gray-200 text-gray-600 px-2 py-1 hover:bg-gray-300 transition-colors"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmDeleteId(post.id)}
                      className="w-7 h-7 flex items-center justify-center text-gray-200 hover:text-red-500 transition-colors"
                      title="Delete post"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer count */}
      <div className="mt-4 flex items-center justify-between text-[11px] text-gray-400">
        <span>Showing {filtered.length} of {posts.length} posts</span>
        {search || filterCat !== "All" ? (
          <button
            onClick={() => { setSearch(""); setFilterCat("All"); }}
            className="hover:text-[#09145c] transition-colors font-bold"
          >
            Clear filters ×
          </button>
        ) : null}
      </div>
    </div>
  );
}