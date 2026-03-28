"use client";

import { useState, useRef } from "react";
import {
  useNews,
  formatRelativeTime,
  formatFullDate,
  extractYouTubeId,
  CATEGORIES,
} from "@/context/NewsContext";
import type { NewsPost, MediaType } from "@/context/NewsContext";

/* ─── Blank form ─── */
const BLANK = {
  title: "",
  body: "",
  category: CATEGORIES[0],
  mediaType: "none" as MediaType,
  mediaUrl: "",
  imageBase64: "",
  author: "PAN Communications",
  featured: false,
};

/* ── YouTube preview ── */
function YouTubePreview({ url }: { url: string }) {
  const id = extractYouTubeId(url);
  if (!id) return (
    <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      Could not parse YouTube URL — check the link format.
    </p>
  );
  return (
    <div className="mt-3 aspect-video w-full max-w-sm border border-gray-200">
      <iframe
        src={`https://www.youtube.com/embed/${id}`}
        title="YouTube preview"
        className="w-full h-full"
        allowFullScreen
      />
    </div>
  );
}

/* ── Image preview ── */
function ImagePreview({ src }: { src: string }) {
  if (!src) return null;
  return (
    <div className="mt-3 w-full max-w-sm aspect-video border border-gray-200 overflow-hidden bg-gray-100">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Preview" className="w-full h-full object-cover" />
    </div>
  );
}

/* ── Post row in admin list ── */
function AdminPostRow({
  post,
  onEdit,
  onDelete,
  onToggleFeatured,
}: {
  post: NewsPost;
  onEdit: () => void;
  onDelete: () => void;
  onToggleFeatured: () => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="flex items-start gap-4 p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors group">
      {/* Media type indicator */}
      <div className="w-8 h-8 bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-gray-400 text-sm">
        {post.mediaType === "youtube" && (
          <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
        )}
        {post.mediaType === "image" && (
          <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        )}
        {post.mediaType === "none" && (
          <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="text-[9px] font-black tracking-[0.2em] uppercase bg-[#09145c]/8 text-[#09145c] px-2 py-0.5">
            {post.category}
          </span>
          {post.featured && (
            <span className="text-[9px] font-black tracking-[0.2em] uppercase bg-amber-100 text-amber-700 px-2 py-0.5">
              Featured
            </span>
          )}
        </div>
        <p className="text-[#09145c] text-[13px] font-bold truncate">{post.title}</p>
        <div className="flex flex-wrap items-center gap-3 mt-1">
          <span className="text-[10px] text-gray-400">{post.author}</span>
          <span className="text-gray-200">·</span>
          <time className="text-[10px] text-gray-400" title={formatFullDate(post.publishedAt)}>
            Published {formatRelativeTime(post.publishedAt)}
          </time>
          {post.updatedAt !== post.publishedAt && (
            <>
              <span className="text-gray-200">·</span>
              <span className="text-[10px] text-[#09145c]/60 italic">
                Updated {formatRelativeTime(post.updatedAt)}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Featured toggle */}
        <button
          onClick={onToggleFeatured}
          title={post.featured ? "Remove featured" : "Set as featured"}
          className={`w-7 h-7 flex items-center justify-center transition-colors ${
            post.featured ? "text-amber-500 hover:text-gray-400" : "text-gray-300 hover:text-amber-500"
          }`}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </button>
        {/* Edit */}
        <button
          onClick={onEdit}
          className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-[#09145c] transition-colors"
          title="Edit post"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        {/* Delete */}
        {confirmDelete ? (
          <div className="flex items-center gap-1">
            <button
              onClick={onDelete}
              className="text-[10px] font-black uppercase tracking-wider bg-red-500 text-white px-2 py-1 hover:bg-red-600 transition-colors"
            >
              Confirm
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-[10px] font-black uppercase tracking-wider bg-gray-200 text-gray-600 px-2 py-1 hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-red-500 transition-colors"
            title="Delete post"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   ADMIN NEWS MANAGER
══════════════════════════════════════════════════ */
export default function AdminNewsManager() {
  const { posts, addPost, updatePost, deletePost } = useNews();
  const [view, setView] = useState<"list" | "compose" | "edit">("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...BLANK });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const inputBase =
    "w-full bg-white border border-gray-200 px-4 py-3 text-[13px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#09145c] focus:ring-1 focus:ring-[#09145c] transition-colors duration-150";

  /* ── Load post into edit form ── */
  const startEdit = (post: NewsPost) => {
    setForm({
      title: post.title,
      body: post.body,
      category: post.category,
      mediaType: post.mediaType,
      mediaUrl: post.mediaUrl,
      imageBase64: post.imageBase64 ?? "",
      author: post.author,
      featured: post.featured,
    });
    setEditingId(post.id);
    setView("edit");
    setSaved(false);
  };

  /* ── Handle image upload ── */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be under 5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((f) => ({
        ...f,
        imageBase64: reader.result as string,
        mediaUrl: "",
        mediaType: "image",
      }));
    };
    reader.readAsDataURL(file);
  };

  /* ── Submit ── */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));

    const payload = {
      title: form.title.trim(),
      body: form.body.trim(),
      category: form.category,
      mediaType: form.mediaType,
      mediaUrl: form.mediaType === "youtube" ? form.mediaUrl.trim() : form.mediaType === "image" && !form.imageBase64 ? form.mediaUrl.trim() : "",
      imageBase64: form.mediaType === "image" ? form.imageBase64 : undefined,
      author: form.author.trim() || "PAN Communications",
      featured: form.featured,
    };

    if (view === "edit" && editingId) {
      updatePost(editingId, payload);
    } else {
      addPost(payload);
    }

    setSaving(false);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setView("list");
      setForm({ ...BLANK });
      setEditingId(null);
    }, 1200);
  };

  /* ── Reset form ── */
  const resetForm = () => {
    setForm({ ...BLANK });
    setEditingId(null);
    setSaved(false);
    setView("list");
  };

  /* ── COMPOSE / EDIT FORM ── */
  const PostForm = (
    <form onSubmit={handleSubmit} className="space-y-0">
      {/* Form header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        <div>
          <p className="text-[#09145c] text-[10px] font-black tracking-[0.35em] uppercase">
            {view === "edit" ? "Edit Story" : "New Story"}
          </p>
          <p className="text-gray-400 text-[11px] mt-0.5">
            {view === "edit" ? "Changes will update immediately on the public site." : "Published posts appear instantly on the public News section."}
          </p>
        </div>
        <button
          type="button"
          onClick={resetForm}
          className="text-[11px] font-bold text-gray-400 hover:text-gray-700 uppercase tracking-wide transition-colors"
        >
          ← Back to list
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_280px] gap-8">

        {/* Main fields */}
        <div className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-[10px] font-black tracking-[0.22em] uppercase text-gray-500 mb-1.5">
              Headline <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Enter story headline..."
              required
              className={inputBase + " text-[15px] font-semibold"}
            />
          </div>

          {/* Body */}
          <div>
            <label className="block text-[10px] font-black tracking-[0.22em] uppercase text-gray-500 mb-1.5">
              Story Body <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.body}
              onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
              rows={10}
              required
              placeholder="Write the full story content here. Press Enter twice to create a new paragraph."
              className={inputBase + " resize-y min-h-[200px]"}
            />
            <p className="text-[10px] text-gray-400 mt-1">
              {form.body.length > 0 && `${form.body.length} characters · `}
              Separate paragraphs with a blank line.
            </p>
          </div>

          {/* ── Media section ── */}
          <div className="border border-gray-200 bg-gray-50">
            <div className="px-5 py-3 border-b border-gray-200 bg-gray-100">
              <p className="text-[10px] font-black tracking-[0.28em] uppercase text-gray-600">Media Attachment</p>
            </div>
            <div className="p-5 space-y-4">

              {/* Media type selector */}
              <div className="flex gap-3">
                {(["none", "image", "youtube"] as MediaType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, mediaType: type, mediaUrl: "", imageBase64: "" }))}
                    className={`flex-1 py-2.5 text-[11px] font-black uppercase tracking-[0.14em] border transition-colors duration-150 ${
                      form.mediaType === type
                        ? "bg-[#09145c] text-white border-[#09145c]"
                        : "bg-white text-gray-500 border-gray-200 hover:border-[#09145c]/30"
                    }`}
                  >
                    {type === "none" && "No Media"}
                    {type === "image" && "📷 Image"}
                    {type === "youtube" && "▶ YouTube"}
                  </button>
                ))}
              </div>

              {/* Image upload */}
              {form.mediaType === "image" && (
                <div>
                  <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-2">
                    Upload Image (max 5MB)
                  </label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 hover:border-[#09145c]/40 transition-colors cursor-pointer p-6 text-center bg-white"
                  >
                    {form.imageBase64 ? (
                      <ImagePreview src={form.imageBase64} />
                    ) : (
                      <div>
                        <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-[12px] text-gray-400">Click to upload image</p>
                        <p className="text-[10px] text-gray-300 mt-0.5">JPG, PNG, WebP — max 5MB</p>
                      </div>
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                  {form.imageBase64 && (
                    <button
                      type="button"
                      onClick={() => { setForm((f) => ({ ...f, imageBase64: "", mediaUrl: "" })); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                      className="mt-2 text-[11px] text-red-500 hover:text-red-700 font-bold transition-colors"
                    >
                      × Remove image
                    </button>
                  )}
                  {/* OR image URL */}
                  {!form.imageBase64 && (
                    <div className="mt-3">
                      <label className="block text-[10px] font-black tracking-[0.18em] uppercase text-gray-400 mb-1.5">
                        Or paste image URL
                      </label>
                      <input
                        type="url"
                        value={form.mediaUrl}
                        onChange={(e) => setForm((f) => ({ ...f, mediaUrl: e.target.value }))}
                        placeholder="https://example.com/image.jpg"
                        className={inputBase}
                      />
                      {form.mediaUrl && <ImagePreview src={form.mediaUrl} />}
                    </div>
                  )}
                </div>
              )}

              {/* YouTube URL */}
              {form.mediaType === "youtube" && (
                <div>
                  <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                    YouTube Video URL
                  </label>
                  <input
                    type="url"
                    value={form.mediaUrl}
                    onChange={(e) => setForm((f) => ({ ...f, mediaUrl: e.target.value }))}
                    placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                    className={inputBase}
                  />
                  {form.mediaUrl && <YouTubePreview url={form.mediaUrl} />}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Settings sidebar */}
        <div className="space-y-4">
          {/* Publish / Save button */}
          <button
            type="submit"
            disabled={saving || saved || !form.title.trim() || !form.body.trim()}
            className={`w-full py-3.5 text-[12px] font-black uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-all duration-200 ${
              saved
                ? "bg-green-600 text-white"
                : saving
                ? "bg-[#09145c]/60 text-white cursor-not-allowed"
                : "bg-[#09145c] text-white hover:bg-[#0d1e85]"
            }`}
          >
            {saved ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {view === "edit" ? "Updated!" : "Published!"}
              </>
            ) : saving ? (
              <>
                <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving...
              </>
            ) : (
              view === "edit" ? "Save Changes" : "Publish Story"
            )}
          </button>

          {/* Category */}
          <div className="border border-gray-200">
            <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5">
              <p className="text-[10px] font-black tracking-[0.28em] uppercase text-gray-500">Category</p>
            </div>
            <div className="p-4">
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className={inputBase}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Author */}
          <div className="border border-gray-200">
            <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5">
              <p className="text-[10px] font-black tracking-[0.28em] uppercase text-gray-500">Author / Byline</p>
            </div>
            <div className="p-4">
              <input
                type="text"
                value={form.author}
                onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                placeholder="e.g. PAN Field Team"
                className={inputBase}
              />
            </div>
          </div>

          {/* Featured toggle */}
          <div className="border border-gray-200">
            <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5">
              <p className="text-[10px] font-black tracking-[0.28em] uppercase text-gray-500">Visibility</p>
            </div>
            <div className="p-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div
                  className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${form.featured ? "bg-[#09145c]" : "bg-gray-200"}`}
                  onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}
                >
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${form.featured ? "translate-x-5" : "translate-x-0.5"}`} />
                </div>
                <span className="text-[12px] font-semibold text-gray-700">
                  {form.featured ? "Featured story" : "Regular story"}
                </span>
              </label>
              <p className="text-[10px] text-gray-400 mt-1.5">
                Featured stories appear prominently at the top of the News section.
              </p>
            </div>
          </div>

          {/* Info panel */}
          <div className="bg-[#09145c]/4 border border-[#09145c]/15 p-4">
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-[#09145c] mb-2">Publishing Note</p>
            <p className="text-gray-500 text-[11px] leading-relaxed">
              Stories are published immediately and visible to all site visitors. The timestamp
              and "Updated" indicator update automatically when edits are saved.
            </p>
          </div>

          {/* Edit meta */}
          {view === "edit" && editingId && (() => {
            const p = posts.find((x) => x.id === editingId);
            if (!p) return null;
            return (
              <div className="border border-gray-200 divide-y divide-gray-100">
                <div className="px-4 py-3">
                  <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em] font-bold">Published</p>
                  <p className="text-[11px] text-gray-600 mt-0.5">{formatFullDate(p.publishedAt)}</p>
                </div>
                <div className="px-4 py-3">
                  <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em] font-bold">Last Updated</p>
                  <p className="text-[11px] text-gray-600 mt-0.5">{formatFullDate(p.updatedAt)}</p>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </form>
  );

  /* ── LIST VIEW ── */
  return (
    <div className="bg-white border border-gray-200">

      {/* Admin panel header */}
      <div className="bg-[#09145c] px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-white font-black text-[14px] tracking-[0.08em]">News Manager</p>
          <p className="text-white/50 text-[11px] mt-0.5">
            {posts.length} {posts.length === 1 ? "story" : "stories"} published
          </p>
        </div>
        {view === "list" && (
          <button
            onClick={() => { setForm({ ...BLANK }); setView("compose"); setSaved(false); }}
            className="flex items-center gap-2 bg-white text-[#09145c] text-[11px] font-black uppercase tracking-[0.14em] px-4 py-2.5 hover:bg-gray-100 transition-colors duration-150"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            New Story
          </button>
        )}
      </div>

      <div className="p-6">
        {view === "list" ? (
          <div>
            {posts.length === 0 ? (
              <div className="py-16 text-center border border-dashed border-gray-200">
                <svg className="w-10 h-10 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-400 text-[13px] font-semibold">No stories yet</p>
                <p className="text-gray-300 text-[12px] mt-1">Click "New Story" to publish your first update.</p>
              </div>
            ) : (
              <div className="border border-gray-200 divide-y divide-gray-100">
                {posts.map((post) => (
                  <AdminPostRow
                    key={post.id}
                    post={post}
                    onEdit={() => startEdit(post)}
                    onDelete={() => deletePost(post.id)}
                    onToggleFeatured={() => updatePost(post.id, { featured: !post.featured })}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          PostForm
        )}
      </div>
    </div>
  );
}