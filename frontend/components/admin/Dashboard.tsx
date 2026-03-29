"use client";

import Link from "next/link";
import { useNews, formatRelativeTime } from "@/context/NewsContext";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { posts, deletePost, updatePost } = useNews();
  const { user } = useAuth();

  const featured = posts.filter((p) => p.featured);
  const recent = posts.slice(0, 5);

  const stats = [
    { label: "Total Stories", value: posts.length, icon: "📰" },
    { label: "Featured", value: featured.length, icon: "⭐" },
    { label: "With Media", value: posts.filter((p) => p.mediaType !== "none").length, icon: "🎬" },
    { label: "Categories", value: new Set(posts.map((p) => p.category)).size, icon: "🏷️" },
  ];

  return (
    <div className="p-6 sm:p-8 max-w-6xl mx-auto">

      {/* Welcome */}
      <div className="mb-8">
        <p className="text-[10px] font-black tracking-[0.38em] uppercase text-[#09145c] mb-1">Welcome back</p>
        <h1
          className="text-[#09145c] text-2xl font-extrabold leading-tight"
          style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
        >
          Content Dashboard
        </h1>
        <p className="text-gray-500 text-[13px] mt-1">
          Signed in as <span className="font-bold text-[#09145c]">{user?.email}</span>
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white px-5 py-5 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p
                  className="text-[#09145c] text-3xl font-black leading-none"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  {s.value}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400 mt-1">{s.label}</p>
              </div>
              <span className="text-xl">{s.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        <Link
          href="/dashboard/post"
          className="flex items-center justify-between bg-[#09145c] text-white px-6 py-4 group hover:bg-[#0d1e85] transition-colors"
        >
          <div>
            <p className="text-[12px] font-black uppercase tracking-[0.14em]">Publish New Story</p>
            <p className="text-white/50 text-[11px] mt-0.5">Create and publish a news post</p>
          </div>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </Link>
        <Link
          href="/dashboard/posts"
          className="flex items-center justify-between border border-[#09145c] text-[#09145c] px-6 py-4 group hover:bg-[#09145c] hover:text-white transition-colors"
        >
          <div>
            <p className="text-[12px] font-black uppercase tracking-[0.14em]">Manage All Posts</p>
            <p className="text-[#09145c]/50 text-[11px] mt-0.5 group-hover:text-white/50">Edit, feature, or delete stories</p>
          </div>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Recent posts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-[10px] font-black tracking-[0.32em] uppercase text-[#09145c]">Recent Posts</p>
          <Link href="/dashboard/posts" className="text-[11px] font-bold text-gray-400 hover:text-[#09145c] transition-colors uppercase tracking-wide">
            View all →
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="border border-dashed border-gray-200 py-12 text-center">
            <p className="text-gray-400 text-[13px]">No posts yet. Publish your first story.</p>
          </div>
        ) : (
          <div className="border border-gray-200 divide-y divide-gray-100">
            {recent.map((post) => (
              <div key={post.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors">
                {/* Type icon */}
                <div className="w-8 h-8 bg-gray-100 flex items-center justify-center text-sm flex-shrink-0">
                  {post.mediaType === "youtube" ? "▶" : post.mediaType === "image" ? "🖼" : "📄"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#09145c] text-[12px] font-bold truncate">{post.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[9px] font-black tracking-[0.18em] uppercase bg-[#09145c]/8 text-[#09145c] px-1.5 py-0.5">
                      {post.category}
                    </span>
                    {post.featured && (
                      <span className="text-[9px] font-black tracking-[0.15em] uppercase bg-amber-100 text-amber-700 px-1.5 py-0.5">
                        Featured
                      </span>
                    )}
                    <span className="text-[10px] text-gray-400">{formatRelativeTime(post.publishedAt)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => updatePost(post.id, { featured: !post.featured })}
                    title={post.featured ? "Unfeature" : "Feature"}
                    className={`w-7 h-7 flex items-center justify-center transition-colors ${post.featured ? "text-amber-500" : "text-gray-300 hover:text-amber-400"}`}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </button>
                  <Link
                    href={`/dashboard/post?edit=${post.id}`}
                    className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-[#09145c] transition-colors"
                    title="Edit"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}