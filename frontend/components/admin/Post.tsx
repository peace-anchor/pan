"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useNews, CATEGORIES, extractYouTubeId } from "@/context/NewsContext";
import type { MediaType } from "@/context/NewsContext";

/* ─── Blank form state ─── */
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

/* ─── YouTube embed preview ─── */
function YouTubePreview({ url }: { url: string }) {
  const id = extractYouTubeId(url);
  if (!id) {
    return (
      <div className="mt-3 flex items-center gap-2 text-red-500 text-[11px]">
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Could not parse YouTube URL. Accepted formats: youtube.com/watch?v=... or youtu.be/...
      </div>
    );
  }
  return (
    <div className="mt-3 aspect-video w-full max-w-md border border-gray-200 overflow-hidden">
      <iframe
        src={`https://www.youtube.com/embed/${id}`}
        title="Preview"
        className="w-full h-full"
        allowFullScreen
      />
    </div>
  );
}

/* ─── Image preview ─── */
function ImagePreview({ src }: { src: string }) {
  if (!src) return null;
  return (
    <div className="mt-3 aspect-video w-full max-w-md border border-gray-200 bg-gray-100 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Preview" className="w-full h-full object-cover" />
    </div>
  );
}

/* ─── Character counter ─── */
function CharCount({ value, max }: { value: string; max: number }) {
  const len = value.length;
  const warn = len > max * 0.9;
  return (
    <span className={`text-[10px] ${warn ? "text-amber-500 font-bold" : "text-gray-400"}`}>
      {len}/{max}
    </span>
  );
}

/* ─── Inner component with search params ─── */
function PostEditorInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  const { posts, addPost, updatePost } = useNews();

  const [form, setForm] = useState({ ...BLANK });
  const [saving, setSaving] = useState(false);
  const [savedState, setSavedState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  /* Load existing post if editing */
  useEffect(() => {
    if (editId) {
      const post = posts.find((p) => p.id === editId);
      if (post) {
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
      }
    } else {
      setForm({ ...BLANK });
    }
    setTimeout(() => titleRef.current?.focus(), 100);
  }, [editId]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Validate */
  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = "A headline is required.";
    else if (form.title.trim().length < 10) e.title = "Headline must be at least 10 characters.";
    if (!form.body.trim()) e.body = "Story body is required.";
    else if (form.body.trim().length < 50) e.body = "Story must be at least 50 characters.";
    if (form.mediaType === "youtube" && form.mediaUrl && !extractYouTubeId(form.mediaUrl)) {
      e.mediaUrl = "Invalid YouTube URL.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* Handle image upload */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: "Image must be under 5MB." }));
      return;
    }
    setErrors((prev) => { const n = { ...prev }; delete n.image; return n; });
    const reader = new FileReader();
    reader.onload = () => {
      setForm((f) => ({ ...f, imageBase64: reader.result as string, mediaUrl: "", mediaType: "image" }));
    };
    reader.readAsDataURL(file);
  };

  /* Handle drag-drop */
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: "Image must be under 5MB." }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((f) => ({ ...f, imageBase64: reader.result as string, mediaUrl: "", mediaType: "image" }));
    };
    reader.readAsDataURL(file);
  };

  /* Submit */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSavedState("saving");
    setSaving(true);

    await new Promise((r) => setTimeout(r, 700));

    const payload = {
      title: form.title.trim(),
      body: form.body.trim(),
      category: form.category,
      mediaType: form.mediaType,
      mediaUrl: form.mediaType === "youtube"
        ? form.mediaUrl.trim()
        : (form.mediaType === "image" && !form.imageBase64)
        ? form.mediaUrl.trim()
        : "",
      imageBase64: form.mediaType === "image" ? form.imageBase64 : undefined,
      author: form.author.trim() || "PAN Communications",
      featured: form.featured,
    };

    try {
      if (editId) {
        updatePost(editId, payload);
      } else {
        addPost(payload);
      }
      setSavedState("saved");
      setTimeout(() => router.push("/dashboard/posts"), 1000);
    } catch {
      setSavedState("error");
      setSaving(false);
    }
  };

  const inputBase = "w-full bg-white border border-gray-200 px-4 py-3 text-[13px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#09145c] focus:ring-1 focus:ring-[#09145c] transition-colors duration-150";

  const isEditing = !!editId;

  return (
    <div className="p-6 sm:p-8 max-w-6xl mx-auto">

      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/dashboard/posts" className="text-gray-400 hover:text-[#09145c] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <p className="text-[10px] font-black tracking-[0.38em] uppercase text-[#09145c]">
              {isEditing ? "Edit Story" : "New Story"}
            </p>
          </div>
          <h1
            className="text-[#09145c] text-2xl font-extrabold leading-tight"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
            {isEditing ? "Edit & Update Post" : "Publish a New Post"}
          </h1>
        </div>

        {/* Save button — top */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={saving}
          className={`hidden sm:flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] px-5 py-2.5 transition-all duration-200 ${
            savedState === "saved"
              ? "bg-green-600 text-white"
              : savedState === "error"
              ? "bg-red-600 text-white"
              : "bg-[#09145c] text-white hover:bg-[#0d1e85] disabled:opacity-60"
          }`}
        >
          {savedState === "saving" && (
            <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          )}
          {savedState === "saved" && (
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          )}
          {savedState === "idle" && (isEditing ? "Save Changes" : "Publish Story")}
          {savedState === "saving" && "Saving..."}
          {savedState === "saved" && "Published!"}
          {savedState === "error" && "Error — retry"}
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid lg:grid-cols-[1fr_300px] gap-8">

          {/* ── MAIN COLUMN ── */}
          <div className="space-y-6">

            {/* Headline */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[10px] font-black tracking-[0.22em] uppercase text-gray-500">
                  Headline <span className="text-red-500">*</span>
                </label>
                <CharCount value={form.title} max={120} />
              </div>
              <input
                ref={titleRef}
                type="text"
                value={form.title}
                onChange={(e) => { setForm((f) => ({ ...f, title: e.target.value })); if (errors.title) setErrors((p) => { const n = { ...p }; delete n.title; return n; }); }}
                placeholder="Enter a compelling headline..."
                className={`${inputBase} text-[16px] font-semibold ${errors.title ? "border-red-400 ring-1 ring-red-400" : ""}`}
              />
              {errors.title && <p className="text-red-500 text-[11px] mt-1">{errors.title}</p>}
            </div>

            {/* Body */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[10px] font-black tracking-[0.22em] uppercase text-gray-500">
                  Story Body <span className="text-red-500">*</span>
                </label>
                <CharCount value={form.body} max={5000} />
              </div>
              <textarea
                value={form.body}
                onChange={(e) => { setForm((f) => ({ ...f, body: e.target.value })); if (errors.body) setErrors((p) => { const n = { ...p }; delete n.body; return n; }); }}
                rows={14}
                placeholder={"Write the full story here.\n\nPress Enter twice to create a new paragraph. Each paragraph will be displayed separately on the public site."}
                className={`${inputBase} resize-y min-h-[280px] leading-relaxed ${errors.body ? "border-red-400 ring-1 ring-red-400" : ""}`}
              />
              {errors.body && <p className="text-red-500 text-[11px] mt-1">{errors.body}</p>}
              <p className="text-gray-400 text-[10px] mt-1">Separate paragraphs with a blank line. Displayed in Source Serif 4 on the public site.</p>
            </div>

            {/* ── MEDIA SECTION ── */}
            <div className="border border-gray-200">
              <div className="bg-gray-50 border-b border-gray-200 px-5 py-3 flex items-center justify-between">
                <p className="text-[10px] font-black tracking-[0.28em] uppercase text-gray-600">Media Attachment</p>
                <span className="text-[9px] text-gray-400 font-semibold uppercase tracking-wide">Optional</span>
              </div>

              <div className="p-5 space-y-5">
                {/* Type selector */}
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { key: "none", label: "No Media", icon: "📄" },
                    { key: "image", label: "Image", icon: "🖼️" },
                    { key: "youtube", label: "YouTube", icon: "▶️" },
                  ] as { key: MediaType; label: string; icon: string }[]).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, mediaType: opt.key, mediaUrl: "", imageBase64: "" }))}
                      className={`py-3 flex flex-col items-center gap-1 text-[10px] font-black uppercase tracking-[0.12em] border transition-colors duration-150 ${
                        form.mediaType === opt.key
                          ? "bg-[#09145c] text-white border-[#09145c]"
                          : "bg-white text-gray-500 border-gray-200 hover:border-[#09145c]/30 hover:text-[#09145c]"
                      }`}
                    >
                      <span className="text-lg">{opt.icon}</span>
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* IMAGE */}
                {form.mediaType === "image" && (
                  <div className="space-y-4">
                    {/* Upload zone */}
                    <div>
                      <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-2">
                        Upload Image <span className="text-gray-400 font-normal normal-case tracking-normal">(JPG, PNG, WebP — max 5MB)</span>
                      </label>
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        onDrop={handleDrop}
                        onDragOver={(e) => e.preventDefault()}
                        className="border-2 border-dashed border-gray-200 hover:border-[#09145c]/40 transition-colors cursor-pointer p-6 text-center bg-white group"
                      >
                        {form.imageBase64 ? (
                          <ImagePreview src={form.imageBase64} />
                        ) : (
                          <>
                            <svg className="w-10 h-10 text-gray-200 group-hover:text-[#09145c]/30 mx-auto mb-3 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="text-[13px] font-semibold text-gray-400">Click to upload or drag & drop an image</p>
                            <p className="text-[10px] text-gray-300 mt-1">Max file size: 5MB</p>
                          </>
                        )}
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                      {errors.image && <p className="text-red-500 text-[11px] mt-1">{errors.image}</p>}
                      {form.imageBase64 && (
                        <button
                          type="button"
                          onClick={() => { setForm((f) => ({ ...f, imageBase64: "", mediaUrl: "" })); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                          className="mt-2 text-[11px] text-red-500 hover:text-red-700 font-bold transition-colors"
                        >
                          × Remove image
                        </button>
                      )}
                    </div>

                    {/* OR — URL */}
                    {!form.imageBase64 && (
                      <div>
                        <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                          Or paste an image URL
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

                {/* YOUTUBE */}
                {form.mediaType === "youtube" && (
                  <div>
                    <label className="block text-[10px] font-black tracking-[0.2em] uppercase text-gray-500 mb-1.5">
                      YouTube Video URL
                    </label>
                    <input
                      type="url"
                      value={form.mediaUrl}
                      onChange={(e) => { setForm((f) => ({ ...f, mediaUrl: e.target.value })); if (errors.mediaUrl) setErrors((p) => { const n = { ...p }; delete n.mediaUrl; return n; }); }}
                      placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                      className={`${inputBase} ${errors.mediaUrl ? "border-red-400" : ""}`}
                    />
                    {errors.mediaUrl && <p className="text-red-500 text-[11px] mt-1">{errors.mediaUrl}</p>}
                    {form.mediaUrl && <YouTubePreview url={form.mediaUrl} />}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* ── SIDEBAR ── */}
          <div className="space-y-4">

            {/* Publish / Save */}
            <div className="border border-gray-200">
              <div className="bg-[#09145c] px-4 py-3">
                <p className="text-white text-[10px] font-black tracking-[0.28em] uppercase">
                  {isEditing ? "Update Post" : "Publish"}
                </p>
              </div>
              <div className="p-4">
                <button
                  type="submit"
                  disabled={saving}
                  className={`w-full flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] py-3 transition-all duration-200 ${
                    savedState === "saved"
                      ? "bg-green-600 text-white"
                      : savedState === "error"
                      ? "bg-red-600 text-white"
                      : "bg-[#09145c] text-white hover:bg-[#0d1e85] disabled:opacity-60"
                  }`}
                >
                  {savedState === "saving" && (
                    <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  )}
                  {savedState === "idle" && (isEditing ? "Save Changes" : "Publish Story")}
                  {savedState === "saving" && "Saving..."}
                  {savedState === "saved" && "✓ Published — redirecting..."}
                  {savedState === "error" && "Error — try again"}
                </button>
                <p className="text-gray-400 text-[10px] text-center mt-2">
                  {isEditing ? "Changes appear immediately on the public site." : "Post appears immediately on the public News section."}
                </p>
              </div>
            </div>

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
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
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
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    className={`relative w-10 h-5 rounded-full transition-colors duration-200 flex-shrink-0 ${form.featured ? "bg-[#09145c]" : "bg-gray-200"}`}
                    onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${form.featured ? "translate-x-5" : "translate-x-0.5"}`} />
                  </div>
                  <div>
                    <p className="text-[12px] font-bold text-gray-700">{form.featured ? "Featured story" : "Regular story"}</p>
                    <p className="text-[10px] text-gray-400">Featured posts appear prominently at the top of News.</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Checklist */}
            <div className="border border-gray-200 bg-gray-50 p-4">
              <p className="text-[10px] font-black tracking-[0.24em] uppercase text-gray-500 mb-3">Pre-publish Checklist</p>
              <div className="space-y-2">
                {[
                  { label: "Headline written", ok: form.title.trim().length >= 10 },
                  { label: "Body content filled", ok: form.body.trim().length >= 50 },
                  { label: "Category selected", ok: !!form.category },
                  { label: "Author set", ok: !!form.author.trim() },
                  { label: "Media (optional)", ok: form.mediaType !== "none" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={`w-4 h-4 flex items-center justify-center flex-shrink-0 ${item.ok ? "bg-green-600" : "bg-gray-200"}`}>
                      {item.ok && (
                        <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-[11px] ${item.ok ? "text-gray-700" : "text-gray-400"}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cancel */}
            <Link
              href="/dashboard/posts"
              className="flex items-center justify-center gap-2 border border-gray-200 text-gray-500 text-[11px] font-black uppercase tracking-[0.14em] px-4 py-2.5 hover:border-gray-400 hover:text-gray-700 transition-colors"
            >
              Cancel & go back
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

/* ── Exported page with Suspense boundary for useSearchParams ── */
export default function PostPage() {
  return (
    <Suspense fallback={
      <div className="p-8 flex items-center justify-center">
        <svg className="w-5 h-5 animate-spin text-[#09145c]" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </div>
    }>
      <PostEditorInner />
    </Suspense>
  );
}