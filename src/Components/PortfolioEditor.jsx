import { useEffect, useMemo, useState } from "react";
import { FaEdit, FaPlus, FaSave, FaTrash } from "react-icons/fa";
import ImageUploadField from "./ImageUploadField";
import {
  createPortfolioItem,
  deletePortfolioItem,
  fetchPortfolioSection,
  updatePortfolioItem
} from "../lib/api";

const sectionLabels = {
  major_projects: "Projects",
  experiences: "Experience",
  books: "Bookshelf"
};

const emptyForms = {
  major_projects: { title: "", description: "", tech: "", image: "", imageClassName: "", github: "", live: "", videoLink: "" },
  experiences: { company: "", url: "", role: "", period: "", location: "", cursorLogo: "", summary: "", highlights: "", stack: "" },
  books: { title: "", author: "", cover: "", description: "", category: "", amazonLink: "", keyPoints: "" }
};

const splitLines = (value) => value.split("\n").map((item) => item.trim()).filter(Boolean);
const splitComma = (value) => value.split(",").map((item) => item.trim()).filter(Boolean);
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function formFromItem(section, item) {
  const payload = item?.payload || {};
  if (section === "major_projects") return { ...emptyForms.major_projects, ...payload, tech: (payload.tech || []).join(", ") };
  if (section === "experiences") return { ...emptyForms.experiences, ...payload, highlights: (payload.highlights || []).join("\n"), stack: (payload.stack || []).join(", ") };
  return { ...emptyForms.books, ...payload, keyPoints: (payload.keyPoints || []).join("\n") };
}

function payloadFromForm(section, form) {
  if (section === "major_projects") return { ...form, tech: splitComma(form.tech) };
  if (section === "experiences") return { ...form, highlights: splitLines(form.highlights), stack: splitComma(form.stack), showcase: { screens: [] } };
  return { ...form, keyPoints: splitLines(form.keyPoints) };
}

export default function PortfolioEditor({ showToast, showFailure }) {
  const [section, setSection] = useState("major_projects");
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForms.major_projects);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadItems = async () => {
    setLoading(true);
    try {
      const result = await fetchPortfolioSection(section);
      setItems(result.items || []);
    } catch (error) {
      showFailure(error, `Could not load ${sectionLabels[section].toLowerCase()}.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setEditingId(null);
    setForm(emptyForms[section]);
    loadItems();
  }, [section]);

  const sectionDescription = useMemo(() => {
    if (section === "major_projects") return "Manage the cards shown on the Projects page.";
    if (section === "experiences") return "Manage the work history shown on the Experience page.";
    return "Manage the books and reflections shown on the Bookshelf page.";
  }, [section]);

  const startNew = () => {
    setEditingId(null);
    setForm(emptyForms[section]);
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm(formFromItem(section, item));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    const title = section === "experiences" ? form.company : form.title;
    if (!title.trim()) return;
    setSaving(true);
    try {
      const payload = payloadFromForm(section, form);
      if (editingId) {
        await updatePortfolioItem(section, editingId, { slug: slugify(title), payload, status: "published", sort_order: 0 });
        showToast(`${sectionLabels[section]} item updated successfully.`);
      } else {
        await createPortfolioItem(section, { slug: slugify(title), payload, status: "published", sort_order: items.length });
        showToast(`${sectionLabels[section]} item created successfully.`);
      }
      startNew();
      await loadItems();
    } catch (error) {
      showFailure(error, `Could not save the ${sectionLabels[section].toLowerCase()} item.`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deletePortfolioItem(section, deleteTarget.id);
      showToast(`${sectionLabels[section]} item deleted successfully.`);
      setDeleteTarget(null);
      if (editingId === deleteTarget.id) startNew();
      await loadItems();
    } catch (error) {
      showFailure(error, `Could not delete the ${sectionLabels[section].toLowerCase()} item.`);
    }
  };

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="space-y-8">
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 px-4 flex items-center justify-center">
          <div className="w-full max-w-md rounded-xl bg-white shadow-2xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-[#333333]">Delete this item?</h2>
            <p className="text-sm text-gray-600 mt-2">This will remove <span className="font-semibold text-[#333333]">{deleteTarget.title}</span> from the public page.</p>
            <div className="flex justify-end gap-3 mt-6">
              <button type="button" onClick={() => setDeleteTarget(null)} className="px-4 py-2 rounded text-xs font-semibold text-gray-600 border border-gray-300 hover:bg-gray-50">Keep it</button>
              <button type="button" onClick={handleDelete} className="inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold text-white bg-red-600 hover:bg-red-700"><FaTrash size={11} /> Delete permanently</button>
            </div>
          </div>
        </div>
      )}

      <div className="border border-gray-200 rounded-lg p-6 bg-[#fafbfc]">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-base font-bold text-[#333333]">Edit Portfolio Pages</h2>
            <p className="text-xs text-gray-500 mt-1">{sectionDescription}</p>
          </div>
          <button type="button" onClick={startNew} className="btn-accent py-2 px-4 text-xs"><FaPlus /> New {sectionLabels[section].slice(0, -1) || "Item"}</button>
        </div>

        <div className="flex gap-2 border-b border-gray-200 mb-6">
          {Object.entries(sectionLabels).map(([key, label]) => (
            <button key={key} type="button" onClick={() => setSection(key)} className={`px-3 pb-3 text-xs font-bold uppercase tracking-wider border-b-2 ${section === key ? "border-[#F15A23] text-[#F15A23]" : "border-transparent text-gray-500"}`}>
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSave} className="space-y-4 border border-gray-200 bg-white rounded p-4 mb-8">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#333333]">{editingId ? "Edit item" : "New item"}</h3>
            {editingId && <button type="button" onClick={startNew} className="text-xs text-gray-500 hover:text-[#F15A23]">Cancel edit</button>}
          </div>
          {section === "major_projects" && <>
            <input required value={form.title} onChange={(e) => setField("title", e.target.value)} placeholder="Project title" className="admin-input" />
            <textarea required rows={4} value={form.description} onChange={(e) => setField("description", e.target.value)} placeholder="Project description" className="admin-input" />
            <input value={form.tech} onChange={(e) => setField("tech", e.target.value)} placeholder="Technologies, comma separated" className="admin-input" />
            <ImageUploadField label="Project image" value={form.image} onChange={(value) => setField("image", value)} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3"><input value={form.github} onChange={(e) => setField("github", e.target.value)} placeholder="GitHub URL" className="admin-input" /><input value={form.live} onChange={(e) => setField("live", e.target.value)} placeholder="Live URL" className="admin-input" /></div>
          </>}
          {section === "experiences" && <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3"><input required value={form.company} onChange={(e) => setField("company", e.target.value)} placeholder="Company" className="admin-input" /><input required value={form.role} onChange={(e) => setField("role", e.target.value)} placeholder="Role" className="admin-input" /></div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3"><input value={form.period} onChange={(e) => setField("period", e.target.value)} placeholder="Period" className="admin-input" /><input value={form.location} onChange={(e) => setField("location", e.target.value)} placeholder="Location" className="admin-input" /><input value={form.url} onChange={(e) => setField("url", e.target.value)} placeholder="Company URL" className="admin-input" /></div>
            <ImageUploadField label="Company logo" value={form.cursorLogo} onChange={(value) => setField("cursorLogo", value)} />
            <textarea required rows={3} value={form.summary} onChange={(e) => setField("summary", e.target.value)} placeholder="Summary" className="admin-input" />
            <textarea rows={4} value={form.highlights} onChange={(e) => setField("highlights", e.target.value)} placeholder="Highlights, one per line" className="admin-input" />
            <input value={form.stack} onChange={(e) => setField("stack", e.target.value)} placeholder="Technologies, comma separated" className="admin-input" />
          </>}
          {section === "books" && <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3"><input required value={form.title} onChange={(e) => setField("title", e.target.value)} placeholder="Book title" className="admin-input" /><input value={form.author} onChange={(e) => setField("author", e.target.value)} placeholder="Author" className="admin-input" /></div>
            <ImageUploadField label="Book cover" value={form.cover} onChange={(value) => setField("cover", value)} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3"><input value={form.category} onChange={(e) => setField("category", e.target.value)} placeholder="Category" className="admin-input" /><input value={form.amazonLink} onChange={(e) => setField("amazonLink", e.target.value)} placeholder="Amazon URL" className="admin-input" /></div>
            <textarea required rows={3} value={form.description} onChange={(e) => setField("description", e.target.value)} placeholder="Description" className="admin-input" />
            <textarea rows={4} value={form.keyPoints} onChange={(e) => setField("keyPoints", e.target.value)} placeholder="Key points, one per line" className="admin-input" />
          </>}
          <button type="submit" disabled={saving} className="btn-accent py-2.5 px-5 text-xs disabled:opacity-60"><FaSave /> {saving ? "Saving..." : editingId ? "Save Changes" : "Create Item"}</button>
        </form>

        <div className="border border-gray-200 rounded bg-white divide-y divide-gray-100">
          {loading ? <div className="p-6 text-sm text-gray-500">Loading {sectionLabels[section].toLowerCase()}...</div> : items.length === 0 ? <div className="p-6 text-sm text-gray-500">No database items yet.</div> : items.map((item) => {
            const title = item.payload.title || item.payload.company || "Untitled item";
            return <div key={item.id} className="p-4 flex items-center justify-between gap-4"><div><span className="text-[10px] uppercase font-bold tracking-wider text-[#F15A23]">{sectionLabels[section]}</span><h4 className="text-sm font-bold text-[#333333]">{title}</h4></div><div className="flex items-center gap-1"><button type="button" onClick={() => startEdit(item)} className="text-gray-400 hover:text-[#F15A23] p-2" title="Edit"><FaEdit size={12} /></button><button type="button" onClick={() => setDeleteTarget({ id: item.id, title })} className="text-gray-400 hover:text-red-600 p-2" title="Delete"><FaTrash size={12} /></button></div></div>;
          })}
        </div>
      </div>
    </div>
  );
}
