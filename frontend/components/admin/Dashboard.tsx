"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

// ─── Config ──────────────────────────────────
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

// ─── Types ───────────────────────────────────
interface Category { id: number; name: string; }
interface NewsItem {
  id: number;
  title: string;
  body: string;
  author: string;
  category: number;
  featured: boolean;
  media_type?: string;
  media_url?: string;
  image_base64?: string;
  published_at: string;
  updated_at: string;
}
interface User { email: string; full_name: string; }

// ─── Auth helpers ─────────────────────────────
function getAccess() { return typeof window !== "undefined" ? localStorage.getItem("pan_access") ?? "" : ""; }
function getUser(): User | null {
  try { return JSON.parse(localStorage.getItem("pan_user") ?? "null"); } catch { return null; }
}
function logout(router: ReturnType<typeof useRouter>) {
  localStorage.removeItem("pan_access");
  localStorage.removeItem("pan_refresh");
  localStorage.removeItem("pan_user");
  router.push("/admin/login");
}

async function authFetch(input: string, init: RequestInit = {}) {
  const token = getAccess();
  return fetch(input, {
    ...init,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...(init.headers ?? {}) },
  });
}

// ─── Confirm dialog ───────────────────────────
function Confirm({ message, onConfirm, onCancel }: { message: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-7 border border-gray-100">
        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
          <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-[#1a3d2b] font-bold text-lg mb-2" style={{ fontFamily: "'Georgia', serif" }}>Are you sure?</h3>
        <p className="text-gray-500 text-sm mb-6">{message}</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors">Cancel</button>
          <button onClick={onConfirm} className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-sm transition-colors">Delete</button>
        </div>
      </div>
    </div>
  );
}

// ─── Toast ────────────────────────────────────
function Toast({ message, type, onClose }: { message: string; type: "success" | "error"; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, []);
  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-lg border text-sm font-semibold
      ${type === "success" ? "bg-[#e8f7ef] border-[#c3e8d4] text-[#1a7a4a]" : "bg-red-50 border-red-200 text-red-700"}`}>
      {type === "success"
        ? <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        : <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      }
      {message}
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100">✕</button>
    </div>
  );
}

// ─── News Form ────────────────────────────────
const BLANK: Omit<NewsItem, "id" | "published_at" | "updated_at"> = {
  title: "", body: "", author: "", category: 0,
  featured: false, media_type: "", media_url: "", image_base64: "",
};

function NewsForm({
  initial, categories, onSave, onCancel, loading,
}: {
  initial?: Partial<NewsItem>;
  categories: Category[];
  onSave: (data: typeof BLANK) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState({ ...BLANK, ...initial });
  const [imgPreview, setImgPreview] = useState(initial?.image_base64 ?? "");
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (k: keyof typeof BLANK, v: unknown) => setForm((f) => ({ ...f, [k]: v }));

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) { alert("Image must be under 3 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(",")[1];
      set("image_base64", base64);
      set("media_type", "image");
      setImgPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (!form.category) return;
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest">Title *</label>
        <input value={form.title} onChange={(e) => set("title", e.target.value)} required
          placeholder="Article headline…"
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-[#00a650] transition-all" />
      </div>

      {/* Author + Category row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest">Author *</label>
          <input value={form.author} onChange={(e) => set("author", e.target.value)} required
            placeholder="Full name"
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-[#00a650] transition-all" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest">Category *</label>
          <select value={form.category} onChange={(e) => set("category", Number(e.target.value))} required
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm bg-white focus:outline-none focus:border-[#00a650] transition-all appearance-none">
            <option value={0}>Select category…</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest">Body *</label>
        <textarea value={form.body} onChange={(e) => set("body", e.target.value)} required rows={8}
          placeholder="Write the article content here…"
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm resize-none focus:outline-none focus:border-[#00a650] transition-all" />
      </div>

      {/* Image upload */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest">Cover Image</label>
        <div
          onClick={() => fileRef.current?.click()}
          className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-xl p-6 cursor-pointer hover:border-[#00a650] transition-colors group"
        >
          {imgPreview ? (
            <div className="relative w-full h-40 rounded-lg overflow-hidden">
              <Image src={imgPreview.startsWith("data:") ? imgPreview : `data:image/jpeg;base64,${imgPreview}`}
                alt="Preview" fill className="object-cover" />
              <button type="button" onClick={(e) => { e.stopPropagation(); set("image_base64", ""); setImgPreview(""); if (fileRef.current) fileRef.current.value = ""; }}
                className="absolute top-2 right-2 bg-white/90 rounded-full w-7 h-7 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors text-xs font-bold">✕</button>
            </div>
          ) : (
            <>
              <svg className="w-8 h-8 text-gray-300 group-hover:text-[#00a650] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-xs text-gray-400 font-semibold">Click to upload image (max 3 MB)</span>
            </>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
      </div>

      {/* Media URL */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-black text-[#1a3d2b] uppercase tracking-widest">Media URL <span className="font-normal normal-case text-gray-400">(optional video/link)</span></label>
        <input value={form.media_url ?? ""} onChange={(e) => set("media_url", e.target.value)}
          placeholder="https://…"
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-[#00a650] transition-all" />
      </div>

      {/* Featured toggle */}
      <label className="flex items-center gap-3 cursor-pointer select-none">
        <div
          onClick={() => set("featured", !form.featured)}
          className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${form.featured ? "bg-[#00a650]" : "bg-gray-200"}`}
        >
          <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${form.featured ? "translate-x-5" : "translate-x-0"}`} />
        </div>
        <span className="text-sm font-semibold text-[#1a3d2b]">Feature this article</span>
        <span className="text-xs text-gray-400">(shown prominently on the homepage)</span>
      </label>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 transition-colors">
          Cancel
        </button>
        <button type="submit" disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#00a650] hover:bg-[#008c44] disabled:opacity-60 text-white font-bold text-sm transition-colors shadow-md shadow-[#00a650]/25">
          {loading ? <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Saving…</> : "Save Article"}
        </button>
      </div>
    </form>
  );
}

// ─── Main Dashboard ────────────────────────────
export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<"news" | "categories">("news");

  // News state
  const [news, setNews] = useState<NewsItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [newsLoading, setNewsLoading] = useState(true);

  // UI state
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<NewsItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ type: "news" | "cat"; id: number; label: string } | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<number | "">("");

  // Category form
  const [newCatName, setNewCatName] = useState("");
  const [catSaving, setCatSaving] = useState(false);

  // ── Auth check ──────────────────────────────
  useEffect(() => {
    const u = getUser();
    if (!u || !getAccess()) { router.push("/admin/dashboard"); return; }
    setUser(u);
  }, []);

  // ── Load data ───────────────────────────────
  const loadNews = useCallback(async () => {
    setNewsLoading(true);
    try {
      const [nr, cr] = await Promise.all([
        authFetch(`${API}/news/`),
        authFetch(`${API}/categories/`),
      ]);
      if (nr.status === 401 || cr.status === 401) { logout(router); return; }
      setNews(await nr.json());
      setCategories(await cr.json());
    } catch { showToast("Failed to load data.", "error"); }
    finally { setNewsLoading(false); }
  }, []);

  useEffect(() => { loadNews(); }, [loadNews]);

  const showToast = (message: string, type: "success" | "error") => setToast({ message, type });

  // ── Save news ────────────────────────────────
  const saveNews = async (data: typeof BLANK) => {
    setSaving(true);
    try {
      const isEdit = !!editItem;
      const res = await authFetch(
        isEdit ? `${API}/news/${editItem!.id}/` : `${API}/news/`,
        { method: isEdit ? "PUT" : "POST", body: JSON.stringify(data) }
      );
      if (res.status === 401) { logout(router); return; }
      if (res.ok) {
        showToast(isEdit ? "Article updated!" : "Article published!", "success");
        setShowForm(false); setEditItem(null); loadNews();
      } else {
        const err = await res.json();
        showToast(Object.values(err).flat().join(" ") as string, "error");
      }
    } catch { showToast("Save failed. Try again.", "error"); }
    finally { setSaving(false); }
  };

  // ── Delete news ──────────────────────────────
  const deleteNews = async (id: number) => {
    const res = await authFetch(`${API}/news/${id}/`, { method: "DELETE" });
    if (res.status === 401) { logout(router); return; }
    if (res.ok || res.status === 204) { showToast("Article deleted.", "success"); loadNews(); }
    else showToast("Delete failed.", "error");
    setDeleteTarget(null);
  };

  // ── Category CRUD ────────────────────────────
  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setCatSaving(true);
    try {
      const res = await authFetch(`${API}/categories/`, { method: "POST", body: JSON.stringify({ name: newCatName.trim() }) });
      if (res.ok) { showToast("Category added!", "success"); setNewCatName(""); loadNews(); }
      else showToast("Failed to add category.", "error");
    } finally { setCatSaving(false); }
  };

  const deleteCategory = async (id: number) => {
    const res = await authFetch(`${API}/categories/${id}/`, { method: "DELETE" });
    if (res.ok || res.status === 204) { showToast("Category deleted.", "success"); loadNews(); }
    else {
      const err = await res.json();
      showToast(err.error ?? "Delete failed.", "error");
    }
    setDeleteTarget(null);
  };

  // ── Filtered news ────────────────────────────
  const filtered = news.filter((n) => {
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.author.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === "" || n.category === filterCat;
    return matchSearch && matchCat;
  });

  const getCatName = (id: number) => categories.find((c) => c.id === id)?.name ?? "—";

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#f7faf8] flex flex-col">

      {/* ── TOPBAR ── */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1a3d2b] rounded-lg flex items-center justify-center text-base">⚓</div>
            <div>
              <div className="text-[#1a3d2b] font-bold text-sm leading-tight" style={{ fontFamily: "'Georgia', serif" }}>PAN Admin</div>
              <div className="text-[#00a650] text-[10px] font-black tracking-widest uppercase">Dashboard</div>
            </div>
          </div>

          {/* User + logout */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-bold text-[#1a3d2b]">{user.full_name}</span>
              <span className="text-[10px] text-gray-400">{user.email}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#00a650]/15 flex items-center justify-center text-[#00a650] font-black text-sm">
              {user.full_name.charAt(0)}
            </div>
            <button
              onClick={() => logout(router)}
              className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-red-500 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto px-5 lg:px-8 py-8">

        {/* ── PAGE HEADER ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-[#1a3d2b] text-2xl font-bold" style={{ fontFamily: "'Georgia', serif" }}>
              Content Management
            </h1>
            <p className="text-gray-400 text-sm mt-0.5">
              {news.length} article{news.length !== 1 ? "s" : ""} · {categories.length} categories
            </p>
          </div>
          {activeTab === "news" && !showForm && (
            <button
              onClick={() => { setEditItem(null); setShowForm(true); }}
              className="inline-flex items-center gap-2 bg-[#00a650] hover:bg-[#008c44] text-white font-bold text-sm px-5 py-2.5 rounded-full transition-all shadow-md shadow-[#00a650]/20"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              New Article
            </button>
          )}
        </div>

        {/* ── TABS ── */}
        {!showForm && (
          <div className="flex gap-1 bg-white border border-gray-100 rounded-2xl p-1.5 mb-6 w-fit shadow-sm">
            {(["news", "categories"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                  activeTab === tab
                    ? "bg-[#1a3d2b] text-white shadow-sm"
                    : "text-gray-500 hover:text-[#1a3d2b]"
                }`}
              >
                {tab === "news" ? "📰 Articles" : "🏷️ Categories"}
              </button>
            ))}
          </div>
        )}

        {/* ── NEWS FORM ── */}
        {showForm && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 mb-8">
            <div className="flex items-center gap-3 mb-6 pb-5 border-b border-gray-100">
              <div className="w-9 h-9 rounded-xl bg-[#e8f7ef] flex items-center justify-center text-base">✍️</div>
              <div>
                <h2 className="text-[#1a3d2b] font-bold text-lg" style={{ fontFamily: "'Georgia', serif" }}>
                  {editItem ? "Edit Article" : "New Article"}
                </h2>
                <p className="text-gray-400 text-xs">{editItem ? "Update the article details below" : "Fill in the details to publish a new article"}</p>
              </div>
            </div>
            <NewsForm
              initial={editItem ?? undefined}
              categories={categories}
              onSave={saveNews}
              onCancel={() => { setShowForm(false); setEditItem(null); }}
              loading={saving}
            />
          </div>
        )}

        {/* ── NEWS LIST ── */}
        {activeTab === "news" && !showForm && (
          <div>
            {/* Search + filter */}
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <div className="relative flex-1">
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  value={search} onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search articles…"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#00a650] bg-white transition-all"
                />
              </div>
              <select
                value={filterCat} onChange={(e) => setFilterCat(e.target.value === "" ? "" : Number(e.target.value))}
                className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-[#00a650] appearance-none min-w-[160px]"
              >
                <option value="">All categories</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            {/* Articles */}
            {newsLoading ? (
              <div className="flex items-center justify-center py-20">
                <svg className="w-8 h-8 animate-spin text-[#00a650]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 text-gray-300">
                <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-sm font-semibold">No articles found</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filtered.map((item) => (
                  <div key={item.id}
                    className="bg-white rounded-2xl border border-gray-100 px-5 py-4 flex items-start gap-4 hover:shadow-md hover:border-[#00a650]/20 transition-all duration-200 group">
                    {/* Thumbnail */}
                    <div className="w-14 h-14 rounded-xl flex-shrink-0 overflow-hidden bg-[#f0faf5] flex items-center justify-center">
                      {item.image_base64 ? (
                        <Image
                          src={`data:image/jpeg;base64,${item.image_base64}`}
                          alt={item.title} width={56} height={56} className="object-cover w-full h-full"
                        />
                      ) : (
                        <span className="text-2xl">📰</span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="text-[#1a3d2b] font-bold text-sm leading-snug truncate"
                          style={{ fontFamily: "'Georgia', serif" }}>
                          {item.title}
                        </h3>
                        {item.featured && (
                          <span className="flex-shrink-0 text-[10px] font-black bg-[#fff200] text-[#1a3d2b] px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-400 flex-wrap">
                        <span className="bg-[#f0faf5] text-[#1a7a4a] font-semibold px-2 py-0.5 rounded-full">
                          {getCatName(item.category)}
                        </span>
                        <span>by {item.author}</span>
                        <span>{new Date(item.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-1">{item.body}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => { setEditItem(item); setShowForm(true); }}
                        className="w-8 h-8 rounded-lg bg-gray-50 hover:bg-[#e8f7ef] hover:text-[#00a650] flex items-center justify-center text-gray-400 transition-all"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setDeleteTarget({ type: "news", id: item.id, label: `"${item.title}"` })}
                        className="w-8 h-8 rounded-lg bg-gray-50 hover:bg-red-50 hover:text-red-500 flex items-center justify-center text-gray-400 transition-all"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── CATEGORIES ── */}
        {activeTab === "categories" && !showForm && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Add new */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
              <h2 className="text-[#1a3d2b] font-bold text-lg mb-5" style={{ fontFamily: "'Georgia', serif" }}>
                Add Category
              </h2>
              <form onSubmit={addCategory} className="flex gap-3">
                <input
                  value={newCatName} onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="Category name…" required
                  className="flex-1 px-4 py-2.5 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-[#00a650] transition-all"
                />
                <button type="submit" disabled={catSaving}
                  className="px-5 py-2.5 bg-[#00a650] hover:bg-[#008c44] text-white font-bold text-sm rounded-xl disabled:opacity-60 transition-colors shadow-sm">
                  {catSaving ? "…" : "Add"}
                </button>
              </form>
            </div>

            {/* List */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7">
              <h2 className="text-[#1a3d2b] font-bold text-lg mb-5" style={{ fontFamily: "'Georgia', serif" }}>
                All Categories
              </h2>
              {categories.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-8">No categories yet.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {categories.map((cat) => {
                    const count = news.filter((n) => n.category === cat.id).length;
                    return (
                      <div key={cat.id} className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#f7faf8] hover:bg-[#f0faf5] transition-colors group">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">🏷️</span>
                          <div>
                            <p className="text-[#1a3d2b] font-semibold text-sm">{cat.name}</p>
                            <p className="text-gray-400 text-xs">{count} article{count !== 1 ? "s" : ""}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setDeleteTarget({ type: "cat", id: cat.id, label: `category "${cat.name}"` })}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── CONFIRM DIALOG ── */}
      {deleteTarget && (
        <Confirm
          message={`This will permanently delete ${deleteTarget.label}. This action cannot be undone.`}
          onConfirm={() => {
            if (deleteTarget.type === "news") deleteNews(deleteTarget.id);
            else deleteCategory(deleteTarget.id);
          }}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {/* ── TOAST ── */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}