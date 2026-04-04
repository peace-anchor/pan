"use client";

import { useState } from "react";
import { useNews } from "@/context/NewsContext";
import type { CategoryPayload } from "@/types/news";

export default function CategoriesManager() {
  const { categories, categoriesLoading, createCategory, updateCategory, deleteCategory } = useNews();

  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState("");

  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [deleteError, setDeleteError] = useState<Record<number, string>>({});
  const [deleting, setDeleting] = useState<number | null>(null);

  // ─── Create ───────────────────────────────────────────────────────────────

  const handleCreate = async () => {
    const name = newName.trim();
    if (!name) { setCreateError("Name is required."); return; }
    setCreating(true);
    setCreateError("");
    try {
      await createCategory(name);
      setNewName("");
    } catch (err) {
      let msg = "Failed to create category.";
      if (err instanceof Error) {
        try { msg = Object.values(JSON.parse(err.message)).flat().join(" "); }
        catch { msg = err.message; }
      }
      setCreateError(msg);
    } finally {
      setCreating(false);
    }
  };

  // ─── Edit ─────────────────────────────────────────────────────────────────

  const startEdit = (cat: CategoryPayload) => {
    setEditingId(cat.id);
    setEditName(cat.name);
    setEditError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditError("");
  };

  const handleUpdate = async (id: number) => {
    const name = editName.trim();
    if (!name) { setEditError("Name is required."); return; }
    setEditSaving(true);
    setEditError("");
    try {
      await updateCategory(id, name);
      setEditingId(null);
    } catch (err) {
      let msg = "Failed to update.";
      if (err instanceof Error) {
        try { msg = Object.values(JSON.parse(err.message)).flat().join(" "); }
        catch { msg = err.message; }
      }
      setEditError(msg);
    } finally {
      setEditSaving(false);
    }
  };

  // ─── Delete ───────────────────────────────────────────────────────────────

  const handleDelete = async (id: number) => {
    setDeleting(id);
    setDeleteError((prev) => { const n = { ...prev }; delete n[id]; return n; });
    const result = await deleteCategory(id);
    setDeleting(null);
    if (result.ok) {
      setConfirmDeleteId(null);
    } else {
      setDeleteError((prev) => ({ ...prev, [id]: result.error ?? "Failed to delete." }));
      setConfirmDeleteId(null);
    }
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="max-w-xl">
      {/* Header */}
      <div className="mb-5">
        <p className="text-[10px] font-black tracking-[0.3em] uppercase text-[#09145c] mb-1">
          Categories
        </p>
        <p className="text-gray-500 text-[13px]">
          Manage the categories used to classify news posts.
        </p>
      </div>

      {/* Create new */}
      <div className="mb-6">
        <label className="block text-[9px] font-black tracking-[0.28em] uppercase text-gray-500 mb-1.5">
          New Category
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => { setNewName(e.target.value); setCreateError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            placeholder="e.g. Field Update"
            className={`flex-1 border text-[13px] px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#09145c] transition-colors ${createError ? "border-red-400" : "border-gray-200 focus:border-[#09145c]"}`}
          />
          <button
            onClick={handleCreate}
            disabled={creating}
            className="bg-[#09145c] text-white text-[11px] font-black uppercase tracking-[0.14em] px-5 py-2.5 hover:bg-[#0b1a70] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {creating ? (
              <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            )}
            Add
          </button>
        </div>
        {createError && <p className="text-[11px] text-red-500 mt-1">{createError}</p>}
      </div>

      {/* List */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-[9px] font-black tracking-[0.28em] uppercase text-gray-400">
            All Categories
          </p>
          {!categoriesLoading && (
            <span className="text-[9px] font-black bg-[#09145c]/8 text-[#09145c] px-2 py-0.5">
              {categories.length}
            </span>
          )}
        </div>

        {categoriesLoading ? (
          <div className="py-10 text-center text-gray-400 text-[12px] border border-dashed border-gray-200">
            Loading…
          </div>
        ) : categories.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-gray-200">
            <p className="text-gray-400 text-[13px] font-semibold">No categories yet</p>
            <p className="text-gray-300 text-[12px] mt-1">Add one above to get started</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {categories.map((cat) => (
              <div key={cat.id} className="border border-gray-200 bg-white">
                {editingId === cat.id ? (
                  /* ── Edit row ── */
                  <div className="px-4 py-3 space-y-2">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => { setEditName(e.target.value); setEditError(""); }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleUpdate(cat.id);
                        if (e.key === "Escape") cancelEdit();
                      }}
                      autoFocus
                      className={`w-full border text-[13px] px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#09145c] transition-colors ${editError ? "border-red-400" : "border-gray-200 focus:border-[#09145c]"}`}
                    />
                    {editError && <p className="text-[11px] text-red-500">{editError}</p>}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdate(cat.id)}
                        disabled={editSaving}
                        className="bg-[#09145c] text-white text-[10px] font-black uppercase tracking-[0.14em] px-4 py-2 hover:bg-[#0b1a70] transition-colors disabled:opacity-60"
                      >
                        {editSaving ? "Saving…" : "Save"}
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="text-gray-400 hover:text-gray-600 text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-2 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  /* ── Display row ── */
                  <div className="px-4 py-3 flex items-center gap-3">
                    {/* colour dot */}
                    <div className="w-2 h-2 rounded-full bg-[#09145c]/30 flex-shrink-0" />

                    {/* name */}
                    <p className="flex-1 text-[#09145c] font-bold text-[13px] leading-none">
                      {cat.name}
                    </p>

                    {/* delete error inline */}
                    {deleteError[cat.id] && (
                      <p className="text-[10px] text-red-500 max-w-[180px] text-right leading-tight">
                        {deleteError[cat.id]}
                      </p>
                    )}

                    {/* actions */}
                    {confirmDeleteId === cat.id ? (
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <span className="text-[10px] text-gray-500 mr-1">Delete?</span>
                        <button
                          onClick={() => handleDelete(cat.id)}
                          disabled={deleting === cat.id}
                          className="text-[10px] font-black uppercase tracking-[0.1em] bg-red-600 text-white px-3 py-1.5 hover:bg-red-700 transition-colors disabled:opacity-60"
                        >
                          {deleting === cat.id ? "…" : "Yes"}
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-[10px] font-bold uppercase tracking-[0.1em] text-gray-400 hover:text-gray-600 px-2 py-1.5 transition-colors"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button
                          onClick={() => startEdit(cat)}
                          className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#09145c] hover:bg-[#09145c]/8 px-2.5 py-1.5 transition-colors border border-[#09145c]/20 hover:border-[#09145c]/40"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </button>
                        <button
                          onClick={() => { setConfirmDeleteId(cat.id); setDeleteError((p) => { const n = {...p}; delete n[cat.id]; return n; }); }}
                          className="flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.14em] text-red-500 hover:bg-red-50 px-2.5 py-1.5 transition-colors border border-red-200 hover:border-red-300"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}