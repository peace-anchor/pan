"use client";

import { useState } from "react";
// 1. Hook from Context
import { useNews } from "@/context/NewsContext";
// 2. Helpers from Utils
import { formatRelativeTime, formatFullDate } from "@/utils/news";
// 3. Types from Types
import type { NewsPost } from "@/types/news";

interface Props {
  onEdit: (post: NewsPost) => void;
}

export default function PostsList({ onEdit }: Props) {
  const { posts, deletePost } = useNews();
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.author.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    deletePost(id);
    setConfirmDelete(null);
  };

  if (posts.length === 0) {
    return (
      <div className="py-24 text-center border border-dashed border-gray-200">
        <div className="w-12 h-12 bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        </div>
        <p className="text-gray-400 text-[13px] font-semibold">No posts yet</p>
        <p className="text-gray-300 text-[12px] mt-1">Create your first post above</p>
      </div>
    );
  }

  return (
    <div>
      {/* Search */}
      <div className="relative mb-4">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search posts…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 text-[12px] focus:outline-none focus:border-[#09145c] focus:ring-1 focus:ring-[#09145c] transition-colors"
        />
      </div>

      <div className="text-[11px] text-gray-400 mb-3">
        {filtered.length} of {posts.length} posts
      </div>

      <div className="space-y-2">
        {filtered.map((post) => (
          <div
            key={post.id}
            className="border border-gray-200 bg-white hover:border-[#09145c]/20 transition-colors"
          >
            <div className="px-5 py-4 flex items-start gap-4">
              {/* featured indicator */}
              <div className="flex-shrink-0 mt-1">
                {post.featured ? (
                  <div className="w-2 h-2 rounded-full bg-[#c8922a]" title="Featured" />
                ) : (
                  <div className="w-2 h-2 rounded-full bg-gray-200" />
                )}
              </div>

              {/* content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-[9px] font-black tracking-[0.18em] uppercase bg-[#09145c]/8 text-[#09145c] px-2 py-0.5">
                    {post.category}
                  </span>
                  {post.featured && (
                    <span className="text-[9px] font-black tracking-[0.18em] uppercase bg-[#c8922a]/10 text-[#c8922a] px-2 py-0.5">
                      Featured
                    </span>
                  )}
                  {post.mediaType !== "none" && (
                    <span className="text-[9px] font-black tracking-[0.18em] uppercase bg-gray-100 text-gray-500 px-2 py-0.5">
                      {post.mediaType}
                    </span>
                  )}
                </div>
                <p className="text-[#09145c] font-bold text-[13px] leading-snug truncate">{post.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[11px] text-gray-400">{post.author}</span>
                  <span className="text-gray-200">·</span>
                  <time className="text-[11px] text-gray-400" title={formatFullDate(post.publishedAt)}>
                    {formatRelativeTime(post.publishedAt)}
                  </time>
                  {post.updatedAt !== post.publishedAt && (
                    <>
                      <span className="text-gray-200">·</span>
                      <span className="text-[10px] text-[#09145c]/50 italic">
                        edited {formatRelativeTime(post.updatedAt)}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => onEdit(post)}
                  className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#09145c] hover:bg-[#09145c]/8 px-3 py-2 transition-colors border border-[#09145c]/20 hover:border-[#09145c]/40"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </button>

                {confirmDelete === post.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="text-[10px] font-black uppercase tracking-[0.1em] bg-red-600 text-white px-3 py-2 hover:bg-red-700 transition-colors"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => setConfirmDelete(null)}
                      className="text-[10px] font-black uppercase tracking-[0.1em] text-gray-400 hover:text-gray-600 px-2 py-2 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmDelete(post.id)}
                    className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-red-500 hover:bg-red-50 px-3 py-2 transition-colors border border-red-200 hover:border-red-300"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}