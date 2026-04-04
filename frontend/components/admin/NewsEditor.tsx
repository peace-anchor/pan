"use client";

import { useState, useRef, useEffect } from "react";
import { useNews } from "@/context/NewsContext";
import { extractYouTubeId } from "@/utils/news";
import type { NewsPost, MediaType, NewsFormState } from "@/types/news";

interface Props {
  editing?: NewsPost | null;
  onDone: () => void;
}

const EMPTY: NewsFormState = {
  title: "",
  body: "",
  author: "",
  categoryId: "",
  featured: false,
  mediaType: "none" as MediaType,
  mediaUrl: "",
  imageBase64: "",
};

export default function NewsEditor({ editing, onDone }: Props) {
  const { createPost, updatePost, categories, categoriesLoading } = useNews();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<NewsFormState>({ ...EMPTY });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  // Seed default category once categories load
  useEffect(() => {
    if (categories.length && !editing && !form.categoryId) {
      setForm((prev) => ({ ...prev, categoryId: String(categories[0].id) }));
    }
  }, [categories, editing, form.categoryId]);

  // Populate form when editing
  useEffect(() => {
    if (editing && categories.length) {
      const matched = categories.find(
        (c) => c.id === editing.categoryId || c.name === editing.category
      );
      setForm({
        title: editing.title,
        body: editing.body,
        author: editing.author,
        categoryId: matched ? String(matched.id) : "",
        featured: editing.featured,
        mediaType: editing.mediaType,
        mediaUrl: editing.mediaUrl ?? "",
        imageBase64: editing.imageBase64 ?? "",
      });
    } else if (!editing) {
      setForm({
        ...EMPTY,
        categoryId: categories.length ? String(categories[0].id) : "",
      });
    }
    setErrors({});
    setSuccess(false);
  }, [editing, categories]);

  const set = <K extends keyof NewsFormState>(k: K, v: NewsFormState[K]) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => { const n = { ...prev }; delete n[k]; return n; });
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, imageBase64: "Image must be under 5 MB" }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set("imageBase64", reader.result as string);
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.body.trim()) e.body = "Body is required";
    if (!form.author.trim()) e.author = "Author is required";
    if (!form.categoryId) e.categoryId = "Category is required";
    if (form.mediaType === "youtube" && !extractYouTubeId(form.mediaUrl))
      e.mediaUrl = "Enter a valid YouTube URL";
    if (form.mediaType === "image" && !form.mediaUrl.trim() && !form.imageBase64)
      e.mediaUrl = "Provide an image URL or upload a file";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);

    const payload = {
      title: form.title.trim(),
      body: form.body.trim(),
      author: form.author.trim(),
      category: Number(form.categoryId),   // ← integer ID to backend
      featured: form.featured,
      mediaType: form.mediaType,
      mediaUrl:
        form.mediaType === "image"
          ? form.imageBase64 ? "" : form.mediaUrl.trim()
          : form.mediaUrl.trim(),
      imageBase64: form.mediaType === "image" ? form.imageBase64 : "",
    };

    try {
      if (editing) {
        await updatePost(editing.id, payload);
      } else {
        await createPost(payload);
      }
      setSuccess(true);
      setTimeout(() => { setSuccess(false); onDone(); }, 800);
    } catch (err) {
      let msg = "Failed to save post. Try again.";
      if (err instanceof Error) {
        try {
          const parsed = JSON.parse(err.message);
          msg = Object.values(parsed).flat().join(" ");
        } catch {
          msg = err.message;
        }
      }
      setErrors((prev) => ({ ...prev, general: msg }));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* General error */}
      {errors.general && (
        <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 px-4 py-3">
          <svg className="w-3.5 h-3.5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-red-600 text-[11px] font-semibold">{errors.general}</p>
        </div>
      )}

      {/* Title */}
      <div>
        <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-gray-500 mb-1.5">
          Headline <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="Enter news headline…"
          className={`w-full border text-[14px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#09145c] transition-colors ${errors.title ? "border-red-400" : "border-gray-200 focus:border-[#09145c]"}`}
        />
        {errors.title && <p className="text-[11px] text-red-500 mt-1">{errors.title}</p>}
      </div>

      {/* Body */}
      <div>
        <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-gray-500 mb-1.5">
          Body <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.body}
          onChange={(e) => set("body", e.target.value)}
          placeholder="Write the full story. Use double line breaks to separate paragraphs."
          rows={10}
          className={`w-full border text-[13px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#09145c] transition-colors resize-y leading-relaxed ${errors.body ? "border-red-400" : "border-gray-200 focus:border-[#09145c]"}`}
        />
        {errors.body && <p className="text-[11px] text-red-500 mt-1">{errors.body}</p>}
      </div>

      {/* Author + Category */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-gray-500 mb-1.5">
            Author <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.author}
            onChange={(e) => set("author", e.target.value)}
            placeholder="e.g. PAN Field Desk"
            className={`w-full border text-[13px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#09145c] transition-colors ${errors.author ? "border-red-400" : "border-gray-200 focus:border-[#09145c]"}`}
          />
          {errors.author && <p className="text-[11px] text-red-500 mt-1">{errors.author}</p>}
        </div>

        <div>
          <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-gray-500 mb-1.5">
            Category <span className="text-red-500">*</span>
          </label>
          {categoriesLoading ? (
            <div className="w-full border border-gray-200 text-[13px] px-4 py-3 text-gray-400">
              Loading categories…
            </div>
          ) : categories.length === 0 ? (
            <div className={`w-full border text-[13px] px-4 py-3 text-gray-400 bg-gray-50 ${errors.categoryId ? "border-red-400" : "border-gray-200"}`}>
              No categories yet — add one in the Categories tab
            </div>
          ) : (
            <select
              value={form.categoryId}
              onChange={(e) => set("categoryId", e.target.value)}
              className={`w-full border text-[13px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#09145c] focus:border-[#09145c] transition-colors bg-white appearance-none ${errors.categoryId ? "border-red-400" : "border-gray-200"}`}
            >
              <option value="" disabled>Select a category…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          )}
          {errors.categoryId && <p className="text-[11px] text-red-500 mt-1">{errors.categoryId}</p>}
        </div>
      </div>

      {/* Featured toggle */}
      <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 px-4 py-3">
        <button
          type="button"
          onClick={() => set("featured", !form.featured)}
          className={`relative w-10 h-5 rounded-full transition-colors duration-200 flex-shrink-0 ${form.featured ? "bg-[#09145c]" : "bg-gray-300"}`}
        >
          <span
            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${form.featured ? "translate-x-5" : "translate-x-0.5"}`}
          />
        </button>
        <p className="text-[12px] font-bold text-[#09145c]">Feature this post</p>
      </div>

      {/* Media */}
      <div>
        <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-gray-500 mb-2">
          Media
        </label>
        <div className="flex gap-2 mb-3">
          {(["none", "image", "youtube"] as MediaType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => { set("mediaType", t); set("mediaUrl", ""); set("imageBase64", ""); }}
              className={`flex-1 py-2.5 text-[11px] font-black uppercase tracking-[0.14em] border transition-colors ${
                form.mediaType === t
                  ? "bg-[#09145c] text-white border-[#09145c]"
                  : "bg-white text-gray-500 border-gray-200 hover:border-[#09145c]/40"
              }`}
            >
              {t === "none" ? "No Media" : t === "image" ? "Image" : "YouTube"}
            </button>
          ))}
        </div>

        {form.mediaType === "youtube" && (
          <div>
            <input
              type="text"
              value={form.mediaUrl}
              onChange={(e) => set("mediaUrl", e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className={`w-full border text-[13px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#09145c] transition-colors ${errors.mediaUrl ? "border-red-400" : "border-gray-200 focus:border-[#09145c]"}`}
            />
            {errors.mediaUrl && <p className="text-[11px] text-red-500 mt-1">{errors.mediaUrl}</p>}
          </div>
        )}

        {form.mediaType === "image" && (
          <div className="space-y-3">
            <input
              type="text"
              value={form.mediaUrl}
              onChange={(e) => { set("mediaUrl", e.target.value); set("imageBase64", ""); }}
              placeholder="Image URL or upload below"
              className={`w-full border text-[13px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#09145c] transition-colors ${errors.mediaUrl ? "border-red-400" : "border-gray-200 focus:border-[#09145c]"}`}
            />
            {errors.mediaUrl && <p className="text-[11px] text-red-500 mt-1">{errors.mediaUrl}</p>}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} className="hidden" />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full border-2 border-dashed border-gray-200 py-6 text-[12px] text-gray-400 font-bold uppercase tracking-[0.14em] hover:border-[#09145c]/30 transition-colors"
            >
              {form.imageBase64 ? "✓ Image uploaded — click to replace" : "Upload image from device"}
            </button>
            {errors.imageBase64 && <p className="text-[11px] text-red-500 mt-1">{errors.imageBase64}</p>}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
        <button
          type="submit"
          disabled={saving || success}
          className="flex items-center gap-2 bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.18em] px-7 py-3.5 hover:bg-[#0b1a70] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {success ? "✓ Saved!" : saving ? "Saving…" : editing ? "Update Post" : "Publish Post"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="text-gray-400 hover:text-gray-700 text-[11px] font-bold uppercase tracking-[0.14em] px-4 py-3.5 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}