"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useNews } from "@/context/NewsContext";
import NewsEditor from "./NewsEditor";
import PostsList from "@/components/admin/PostList";
import CategoriesManager from "@/components/admin/CategoriesManager";
import type { NewsPost } from "@/types/news";

type View = "list" | "create" | "edit" | "categories";

export default function Dashboard() {
  const { logout, user } = useAuth();
  const { posts, categories } = useNews();
  const [view, setView] = useState<View>("list");
  const [editingPost, setEditingPost] = useState<NewsPost | null>(null);

  const handleEdit = (post: NewsPost) => {
    setEditingPost(post);
    setView("edit");
  };

  const handleDone = () => {
    setView("list");
    setEditingPost(null);
  };

  const totalPosts = posts.length;
  const featuredCount = posts.filter((p) => p.featured).length;
  const recentCount = posts.filter(
    (p) => Date.now() - new Date(p.publishedAt).getTime() < 7 * 86400000
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ── Top nav ── */}
      <header className="bg-[#09145c] border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-3">
          {/* brand */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="relative w-7 h-7 flex-shrink-0">
              <Image src="/pann.PNG" alt="PAN" fill sizes="28px" className="object-contain" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-[10px] sm:text-[11px] font-black tracking-[0.14em] sm:tracking-[0.18em] uppercase leading-none truncate">
                Peace Anchor Network
              </p>
              <p className="text-white/40 text-[8px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.24em] uppercase mt-0.5 hidden xs:block">
                CMS Dashboard
              </p>
            </div>
          </div>

          {/* right */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {user?.full_name && (
              <span className="hidden sm:flex items-center gap-1.5 text-white/40 text-[10px] font-bold tracking-[0.1em] uppercase">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {user.full_name}
              </span>
            )}

            <Link
              href="/"
              target="_blank"
              className="hidden sm:flex items-center gap-1.5 text-white/50 hover:text-white text-[10px] font-bold tracking-[0.14em] uppercase transition-colors"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Site
            </Link>
            <Link
              href="/"
              target="_blank"
              className="sm:hidden flex items-center text-white/50 hover:text-white transition-colors p-1"
              aria-label="View Site"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
            <div className="w-px h-5 bg-white/10" />
            <button
              onClick={logout}
              className="flex items-center gap-1.5 text-white/50 hover:text-red-400 text-[10px] font-bold tracking-[0.14em] uppercase transition-colors"
            >
              <svg className="w-3.5 h-3.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-5 sm:py-8">
        {/* Page title + stats */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="w-1 h-9 sm:h-10 bg-[#09145c] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[9px] sm:text-[10px] font-black tracking-[0.3em] sm:tracking-[0.38em] uppercase text-[#09145c] mb-0.5">
                Content Management
              </p>
              <h1
                className="text-[#09145c] text-xl sm:text-2xl font-extrabold leading-tight"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                News & Field Updates
              </h1>
            </div>
          </div>

          {/* stat cards */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {[
              {
                label: "Total Posts",
                value: totalPosts,
                icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z",
              },
              {
                label: "Featured",
                value: featuredCount,
                icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
              },
              {
                label: "This Week",
                value: recentCount,
                icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
              },
              {
                label: "Categories",
                value: categories.length,
                icon: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-gray-200 px-3 py-3 sm:px-5 sm:py-4"
              >
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <p className="text-[8px] sm:text-[9px] font-black tracking-[0.16em] sm:tracking-[0.22em] uppercase text-gray-400 leading-tight">
                    <span className="sm:hidden">
                      {stat.label === "Total Posts" ? "Posts"
                        : stat.label === "This Week" ? "Week"
                        : stat.label === "Categories" ? "Cats"
                        : stat.label}
                    </span>
                    <span className="hidden sm:inline">{stat.label}</span>
                  </p>
                  <div className="w-6 h-6 sm:w-7 sm:h-7 bg-[#09145c]/6 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#09145c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                    </svg>
                  </div>
                </div>
                <p
                  className="text-[#09145c] text-2xl sm:text-3xl font-extrabold leading-none"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Panel ── */}
        <div className="bg-white border border-gray-200">
          {/* Panel header tabs */}
          <div className="border-b border-gray-200 flex items-center justify-between px-3 sm:px-6 py-3 sm:py-4 overflow-x-auto">
            <div className="flex gap-0 flex-shrink-0">
              {[
                { id: "list" as View, label: "All Posts" },
                { id: "create" as View, label: "New Post" },
                { id: "categories" as View, label: "Categories" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setView(tab.id);
                    if (tab.id !== "edit") setEditingPost(null);
                  }}
                  className={`px-3 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.12em] sm:tracking-[0.14em] border-b-[3px] transition-colors -mb-[1px] whitespace-nowrap ${
                    view === tab.id || (view === "edit" && tab.id === "list")
                      ? "border-[#09145c] text-[#09145c]"
                      : "border-transparent text-gray-400 hover:text-[#09145c]"
                  }`}
                >
                  {tab.label}
                  {tab.id === "list" && totalPosts > 0 && (
                    <span className="ml-1.5 sm:ml-2 bg-[#09145c]/10 text-[#09145c] text-[8px] sm:text-[9px] font-black px-1 sm:px-1.5 py-0.5">
                      {totalPosts}
                    </span>
                  )}
                  {tab.id === "categories" && categories.length > 0 && (
                    <span className="ml-1.5 sm:ml-2 bg-[#09145c]/10 text-[#09145c] text-[8px] sm:text-[9px] font-black px-1 sm:px-1.5 py-0.5">
                      {categories.length}
                    </span>
                  )}
                </button>
              ))}

              {view === "edit" && (
                <div className="px-3 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.12em] sm:tracking-[0.14em] border-b-[3px] border-[#c8922a] text-[#c8922a] -mb-[1px] whitespace-nowrap">
                  Editing
                </div>
              )}
            </div>
          </div>

          {/* Panel body */}
          <div className="p-4 sm:p-6">
            {view === "list" && <PostsList onEdit={handleEdit} />}

            {view === "create" && (
              <div>
                <div className="mb-4 sm:mb-6">
                  <p className="text-[10px] font-black tracking-[0.3em] uppercase text-[#09145c] mb-1">
                    New Post
                  </p>
                  <p className="text-gray-500 text-[12px] sm:text-[13px]">
                    Fill in the fields below. The post will be saved to the site immediately.
                  </p>
                </div>
                <NewsEditor onDone={handleDone} />
              </div>
            )}

            {view === "edit" && editingPost && (
              <div>
                <div className="mb-4 sm:mb-6 flex flex-wrap items-center gap-2 sm:gap-3">
                  <button
                    onClick={handleDone}
                    className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 hover:text-[#09145c] transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to all posts
                  </button>
                  <span className="text-gray-200 hidden sm:inline">·</span>
                  <p className="text-[11px] font-bold text-[#c8922a] uppercase tracking-[0.12em] truncate max-w-[180px] sm:max-w-none">
                    {editingPost.title.slice(0, 40)}{editingPost.title.length > 40 ? "…" : ""}
                  </p>
                </div>
                <NewsEditor editing={editingPost} onDone={handleDone} />
              </div>
            )}

            {view === "categories" && <CategoriesManager />}
          </div>
        </div>
      </main>
    </div>
  );
}