import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import ImageCropEditor from "../Components/ImageCropEditor";
import PortfolioEditor from "../Components/PortfolioEditor";
import { uploadPortfolioImage } from "../lib/storage";
import { useContentStore } from "../store/zustand/useContentStore";
import { FaLock, FaKey, FaSignOutAlt, FaPlus, FaTrash, FaCheck, FaBookOpen, FaHammer, FaNewspaper, FaUpload, FaExclamationCircle, FaTimes, FaEdit } from "react-icons/fa";

export default function AdminPage() {
  const {
    isAuthenticated,
    login,
    logout,
    posts,
    addPost,
    updatePost,
    deletePost,
    dailyUpdates,
    addDailyUpdate,
    deleteDailyUpdate,
    status,
    updateStatus
  } = useContentStore();

  const navigate = useNavigate();

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Tabs: 'daily' | 'post' | 'status'
  const [activeTab, setActiveTab] = useState("daily");
  const [toast, setToast] = useState(null);
  const [loadingAction, setLoadingAction] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [editingPostId, setEditingPostId] = useState(null);
  const [editingPostSlug, setEditingPostSlug] = useState("");
  const [imageSource, setImageSource] = useState(null);
  const [imageUploadError, setImageUploadError] = useState("");

  // Daily log form state
  const [dailyText, setDailyText] = useState("");
  const [dailyTag, setDailyTag] = useState("AI Systems");

  // Status form state
  const [statusForm, setStatusForm] = useState({
    activeStatus: status.activeStatus || "Building & Researching",
    buildingTitle: status.buildingTitle || "",
    buildingDesc: status.buildingDesc || "",
    researchTopic: status.researchTopic || "",
    readingTitle: status.readingTitle || "",
    readingAuthor: status.readingAuthor || "",
    readingNote: status.readingNote || "",
    readingCover: status.readingCover || "",
    metricBadge: status.metricBadge || ""
  });

  // Full article form state
  const [postForm, setPostForm] = useState({
    title: "",
    category: "Projects",
    categoryDisplay: "Major Projects · AI",
    image: "",
    snapshot1: "",
    snapshot2: "",
    snapshot3: "",
    excerpt: "",
    github: "",
    live: "",
    tags: "AI, Python, FastAPI"
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const showFailure = (error, fallback) => {
    showToast(error?.message || fallback, "error");
  };

  const handleImageSelected = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setImageUploadError("Please choose an image file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setImageUploadError("Images must be 10 MB or smaller.");
      return;
    }
    setImageUploadError("");
    setImageSource({ url: URL.createObjectURL(file), name: file.name });
  };

  const handleImageSaved = async (blob) => {
    const imageUrl = await uploadPortfolioImage(blob);
    setPostForm((current) => ({ ...current, image: imageUrl }));
    if (imageSource?.url) URL.revokeObjectURL(imageSource.url);
    setImageSource(null);
    showToast("Featured image uploaded successfully.");
  };

  const closeImageEditor = () => {
    if (imageSource?.url) URL.revokeObjectURL(imageSource.url);
    setImageSource(null);
  };

  useEffect(() => {
    if (isAuthenticated) {
      useContentStore.getState().loadContent().catch(() => {
        setErrorMsg("Could not load content from the backend.");
      });
    }
  }, [isAuthenticated]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      setErrorMsg("");
      setEmail("");
      setPassword("");
      showToast("Welcome back, Piyush!");
    } catch (error) {
      setErrorMsg(error.message || "Unable to sign in.");
    }
  };

  const handlePostDaily = async (e) => {
    e.preventDefault();
    if (!dailyText.trim()) return;
    setLoadingAction("daily-create");
    try {
      await addDailyUpdate({ text: dailyText.trim(), tag: dailyTag.trim() });
      setDailyText("");
      showToast("Daily update posted live to the home page!");
    } catch (error) {
      showFailure(error, "Could not publish the daily update.");
    } finally {
      setLoadingAction("");
    }
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    setLoadingAction("status-save");
    try {
      await updateStatus(statusForm);
      showToast("Currently Building & Reading widget updated!");
    } catch (error) {
      showFailure(error, "Could not update the status widget.");
    } finally {
      setLoadingAction("");
    }
  };

  const handleDeleteDailyUpdate = async (id) => {
    setLoadingAction(`daily-delete-${id}`);
    try {
      await deleteDailyUpdate(id);
      showToast("Daily update deleted.");
    } catch (error) {
      showFailure(error, "Could not delete the daily update.");
    } finally {
      setLoadingAction("");
    }
  };

  const handleDeletePost = async (id) => {
    setLoadingAction(`post-delete-${id}`);
    try {
      await deletePost(id);
      showToast("Post deleted successfully.");
    } catch (error) {
      showFailure(error, "Could not delete the post.");
    } finally {
      setLoadingAction("");
    }
  };

  const startEditingPost = (post) => {
    const snapshot = post.snapshot || [];
    setEditingPostId(post.id);
    setEditingPostSlug(post.sourceSlug || "");
    setPostForm({
      title: post.title || "",
      category: post.category || "Projects",
      categoryDisplay: post.categoryDisplay || post.category || "Projects",
      image: post.image || post.image_url || "",
      snapshot1: snapshot[0] || "",
      snapshot2: snapshot[1] || "",
      snapshot3: snapshot[2] || "",
      excerpt: post.excerpt || "",
      github: post.github || post.github_url || "",
      live: post.live || post.live_url || "",
      tags: Array.isArray(post.tags) ? post.tags.join(", ") : ""
    });
    setActiveTab("post");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEditingPost = () => {
    setEditingPostId(null);
    setEditingPostSlug("");
    setPostForm({
      title: "", category: "Projects", categoryDisplay: "Major Projects Â· AI", image: "",
      snapshot1: "", snapshot2: "", snapshot3: "", excerpt: "", github: "", live: "", tags: "AI, Python, FastAPI"
    });
  };

  const requestDelete = (target) => setDeleteTarget(target);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    try {
      if (target.type === "daily") {
        await handleDeleteDailyUpdate(target.id);
      } else {
        await handleDeletePost(target.id);
      }
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!postForm.title.trim() || !postForm.excerpt.trim()) {
      alert("Please provide at least a title and excerpt.");
      return;
    }

    const snapshot = [postForm.snapshot1, postForm.snapshot2, postForm.snapshot3].filter(Boolean);
    const tags = postForm.tags.split(",").map((t) => t.trim()).filter(Boolean);

    const slug = postForm.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    setLoadingAction("post-create");
    try {
      const payload = {
        title: postForm.title,
        slug: editingPostSlug || slug,
        category: postForm.category,
        image_url: postForm.image || null,
        content: snapshot.join("\n"),
        excerpt: postForm.excerpt,
        tags,
        github_url: postForm.github || "",
        live_url: postForm.live || "",
        metadata: {
          categoryDisplay: postForm.categoryDisplay || postForm.category,
          snapshot,
          path: editingPostId ? undefined : `/blog/${slug}`
        }
      };
      if (editingPostId) {
        await updatePost(editingPostId, payload);
      } else {
        await addPost(payload);
      }
    } catch (error) {
      showFailure(error, "Could not publish the post.");
      return;
    } finally {
      setLoadingAction("");
    }

    setPostForm({
      title: "",
      category: "Projects",
      categoryDisplay: "Major Projects · AI",
      image: "",
      snapshot1: "",
      snapshot2: "",
      snapshot3: "",
      excerpt: "",
      github: "",
      live: "",
      tags: "AI, Python, FastAPI"
    });

    showToast(editingPostId ? "Post updated successfully." : "Post published successfully.");
    cancelEditingPost();
  };

  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col justify-between">
      {imageSource && <ImageCropEditor image={imageSource.url} onCancel={closeImageEditor} onSave={handleImageSaved} />}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 px-4 flex items-center justify-center">
          <div className="w-full max-w-md rounded-xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-red-50 text-red-600 mb-3">
                  <FaTrash size={14} />
                </span>
                <h2 className="text-lg font-bold text-[#333333]">Delete this {deleteTarget.type === "post" ? "post" : "daily update"}?</h2>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  This action cannot be undone. <span className="font-semibold text-[#333333]">{deleteTarget.title}</span> will be removed from the home page.
                </p>
              </div>
              <button type="button" onClick={() => setDeleteTarget(null)} className="text-gray-400 hover:text-gray-700" aria-label="Close delete confirmation">
                <FaTimes />
              </button>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button type="button" onClick={() => setDeleteTarget(null)} className="px-4 py-2 rounded text-xs font-semibold text-gray-600 border border-gray-300 hover:bg-gray-50">
                Keep it
              </button>
              <button
                type="button"
                disabled={loadingAction === `${deleteTarget.type}-delete-${deleteTarget.id}`}
                onClick={confirmDelete}
                className="inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loadingAction === `${deleteTarget.type}-delete-${deleteTarget.id}` ? <><span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Deleting...</> : <><FaTrash size={11} /> Delete permanently</>}
              </button>
            </div>
          </div>
        </div>
      )}
      <div>
        <Header />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          {/* Toast Alert */}
          {toast && (
            <div className={`mb-6 border px-4 py-3 rounded flex items-center justify-between shadow-sm animate-fade-in ${toast.type === "error" ? "bg-red-50 border-red-300 text-red-800" : "bg-white border-[#F15A23] text-[#333333]"}`}>
              <span className="flex items-center gap-2 font-medium text-sm">
                {toast.type === "error" ? <FaExclamationCircle className="text-red-600" /> : <FaCheck className="text-[#F15A23]" />}
                {toast.message}
              </span>
              <button
                onClick={() => setToast(null)}
                className={`font-bold text-xs ${toast.type === "error" ? "text-red-700" : "text-[#F15A23]"}`}
              >
                ✕
              </button>
            </div>
          )}

          {!isAuthenticated ? (
            /* Login Gate */
            <div className="max-w-md mx-auto my-12 border border-gray-200 rounded-lg p-8 bg-[#fafbfc] shadow-sm">
              <div className="text-center mb-6">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#F15A23]/10 text-[#F15A23] flex items-center justify-center mb-3">
                  <FaLock size={20} />
                </div>
                <h1 className="text-2xl font-bold text-[#333333]">Admin Portal</h1>
                <p className="text-xs text-[#666666] mt-1">
                  Authenticate to publish daily thoughts, update your status, or create new blog articles.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">
                    Email address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded focus:border-[#F15A23] focus:outline-none text-sm"
                    />
                    <FaKey className="absolute left-3 top-3 text-gray-400 text-xs" />
                  </div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#555555] mt-4 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Your Supabase account password"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:border-[#F15A23] focus:outline-none text-sm"
                  />
                  {errorMsg && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errorMsg}</p>
                  )}
                  <p className="text-[11px] text-gray-400 mt-1.5">
                    Use the admin account configured in Supabase Auth.
                  </p>
                </div>

                <button type="submit" className="btn-accent w-full justify-center py-2.5">
                  Unlock Dashboard
                </button>
              </form>
            </div>
          ) : (
            /* Authenticated Admin Dashboard */
            <div>
              {/* Top Banner */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-200 pb-5 mb-8 gap-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#333333] mt-1">
                    Publishing Desk
                  </h1>
                </div>

                <div className="flex items-center gap-3">
                  <Link to="/" className="text-xs text-[#555555] hover:text-[#F15A23]">
                    ← View Live Site
                  </Link>
                  <button
                    onClick={logout}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded text-xs font-semibold text-[#555555]"
                  >
                    <FaSignOutAlt size={12} /> Logout
                  </button>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-2 border-b border-gray-200 mb-8 overflow-x-auto text-xs font-bold uppercase tracking-wider pb-px">
                <button
                  onClick={() => setActiveTab("daily")}
                  className={`pb-3 px-3 transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === "daily"
                      ? "border-[#F15A23] text-[#F15A23]"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <FaPlus size={10} /> Daily Micro-Update
                </button>
                <button
                  onClick={() => setActiveTab("status")}
                  className={`pb-3 px-3 transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === "status"
                      ? "border-[#F15A23] text-[#F15A23]"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <FaHammer size={10} /> Building & Reading Status
                </button>
                <button
                  onClick={() => setActiveTab("post")}
                  className={`pb-3 px-3 transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === "post"
                      ? "border-[#F15A23] text-[#F15A23]"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <FaNewspaper size={10} /> New Article / Project
                </button>
                <button
                  onClick={() => setActiveTab("portfolio")}
                  className={`pb-3 px-3 transition-colors border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === "portfolio"
                      ? "border-[#F15A23] text-[#F15A23]"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <FaEdit size={10} /> Portfolio Pages
                </button>
              </div>

              {/* Tab 1: Post Daily Update */}
              {activeTab === "daily" && (
                <div className="space-y-8">
                  <div className="border border-gray-200 rounded-lg p-6 bg-[#fafbfc]">
                    <h2 className="text-base font-bold text-[#333333] mb-1">
                      Post Quick Daily Update
                    </h2>
                    <p className="text-xs text-gray-500 mb-4">
                      Write a quick thought, engineering milestone, or personal reflection. Appears live in the "Daily Dispatch" section on the right side of the home page.
                    </p>

                    <form onSubmit={handlePostDaily} className="space-y-4">
                      <div>
                        <textarea
                          rows={4}
                          required
                          value={dailyText}
                          onChange={(e) => setDailyText(e.target.value)}
                          placeholder="What did you build, test, read, or think today? (e.g. Tested QLoRA fine-tuning on SageMaker, reduced memory by 60%)..."
                          className="w-full p-3 border border-gray-300 rounded focus:border-[#F15A23] focus:outline-none text-sm"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <label className="text-xs font-semibold text-[#555555]">
                            Category / Tag:
                          </label>
                          <select
                            value={dailyTag}
                            onChange={(e) => setDailyTag(e.target.value)}
                            className="text-xs border border-gray-300 rounded px-2.5 py-1.5 focus:border-[#F15A23] focus:outline-none"
                          >
                            <option value="AI Systems">AI Systems</option>
                            <option value="Agentic AI">Agentic AI</option>
                            <option value="Production RAG">Production RAG</option>
                            <option value="Computer Vision">Computer Vision</option>
                            <option value="Philosophy">Philosophy</option>
                            <option value="Daily Note">Daily Note</option>
                          </select>
                        </div>

                        <button type="submit" disabled={loadingAction === "daily-create"} className="btn-accent py-2 px-5 self-end disabled:opacity-60 disabled:cursor-not-allowed">
                          {loadingAction === "daily-create" ? <><span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Publishing...</> : <><FaPlus size={11} /> Publish Daily Update</>}
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* List of Previous Daily Updates */}
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#555555] mb-3">
                      Existing Daily Updates ({dailyUpdates.length})
                    </h3>
                    <div className="divide-y divide-gray-100 border border-gray-200 rounded-lg bg-white overflow-hidden">
                      {dailyUpdates.map((item) => (
                        <div key={item.id} className="p-4 flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-semibold text-[#888888]">{item.date}</span>
                              {item.tag && (
                                <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono">
                                  {item.tag}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-[#444444]">{item.text}</p>
                          </div>
                          <button
                            onClick={() => requestDelete({ type: "daily", id: item.id, title: item.text })}
                            disabled={loadingAction === `daily-delete-${item.id}`}
                            className="text-gray-400 hover:text-red-600 p-1 disabled:opacity-50"
                            title="Delete update"
                          >
                            <FaTrash size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Edit Currently Building & Reading Status */}
              {activeTab === "status" && (
                <div className="border border-gray-200 rounded-lg p-6 bg-[#fafbfc]">
                  <h2 className="text-base font-bold text-[#333333] mb-1">
                    Edit "Currently Building & Reading" Status
                  </h2>
                  <p className="text-xs text-gray-500 mb-6">
                    Update what visitors see in your live status widget on the home page.
                  </p>

                  <form onSubmit={handleUpdateStatus} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">
                          Live Status Badge
                        </label>
                        <input
                          type="text"
                          value={statusForm.activeStatus}
                          onChange={(e) => setStatusForm({ ...statusForm, activeStatus: e.target.value })}
                          placeholder="e.g. Building & Researching"
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">
                          Production Scale Metric
                        </label>
                        <input
                          type="text"
                          value={statusForm.metricBadge}
                          onChange={(e) => setStatusForm({ ...statusForm, metricBadge: e.target.value })}
                          placeholder="e.g. ~8,000 monthly users on AskOllie"
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#F15A23] mb-3">
                        Currently Building
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            Project Title
                          </label>
                          <input
                            type="text"
                            value={statusForm.buildingTitle}
                            onChange={(e) => setStatusForm({ ...statusForm, buildingTitle: e.target.value })}
                            placeholder="e.g. Agentic Voice Orchestrator"
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            Short Description
                          </label>
                          <input
                            type="text"
                            value={statusForm.buildingDesc}
                            onChange={(e) => setStatusForm({ ...statusForm, buildingDesc: e.target.value })}
                            placeholder="e.g. Stateful outbound calling with FastAPI, LangGraph, Twilio & Vapi AI."
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            Current Research Topic
                          </label>
                          <input
                            type="text"
                            value={statusForm.researchTopic}
                            onChange={(e) => setStatusForm({ ...statusForm, researchTopic: e.target.value })}
                            placeholder="e.g. Speculative decoding & KV Cache optimization"
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#F15A23] mb-3">
                        Currently Reading
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            Book Title
                          </label>
                          <input
                            type="text"
                            value={statusForm.readingTitle}
                            onChange={(e) => setStatusForm({ ...statusForm, readingTitle: e.target.value })}
                            placeholder="e.g. White Nights"
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            Author
                          </label>
                          <input
                            type="text"
                            value={statusForm.readingAuthor}
                            onChange={(e) => setStatusForm({ ...statusForm, readingAuthor: e.target.value })}
                            placeholder="e.g. Fyodor Dostoevsky"
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="block text-xs font-semibold text-[#555555] mb-1">
                          Book Cover Image URL
                        </label>
                        <input
                          type="text"
                          value={statusForm.readingCover}
                          onChange={(e) => setStatusForm({ ...statusForm, readingCover: e.target.value })}
                          placeholder="https://..."
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555555] mb-1">
                          Short Takeaway / Note
                        </label>
                        <textarea
                          rows={2}
                          value={statusForm.readingNote}
                          onChange={(e) => setStatusForm({ ...statusForm, readingNote: e.target.value })}
                          placeholder="A quick 1-sentence note or feeling about this book..."
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                        />
                      </div>
                    </div>

                    <button type="submit" disabled={loadingAction === "status-save"} className="btn-accent py-2.5 px-6 disabled:opacity-60 disabled:cursor-not-allowed">
                      {loadingAction === "status-save" ? <><span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Saving...</> : "Save & Update Widget"}
                    </button>
                  </form>
                </div>
              )}

              {/* Tab 3: New Article / Project */}
              {activeTab === "post" && (
                <div className="space-y-8">
                  <div className="border border-gray-200 rounded-lg p-6 bg-[#fafbfc]">
                    <h2 className="text-base font-bold text-[#333333] mb-1">
                      {editingPostId ? "Edit Published Post" : "Publish Major Project or Case Study"}
                    </h2>
                    <p className="text-xs text-gray-500 mb-6">
                      {editingPostId ? "Update the published content shown in your home stream." : "Adds an editorial post with Anand Ranganathan's signature date badge, featured media banner, and snapshot callout to the main home stream."}
                    </p>

                    <form onSubmit={handleCreatePost} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">
                          Post Title
                        </label>
                        <input
                          type="text"
                          required
                          value={postForm.title}
                          onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                          placeholder="e.g. Autonomous Multi-Agent Workflows on AWS"
                          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            Category
                          </label>
                          <select
                            value={postForm.category}
                            onChange={(e) => setPostForm({ ...postForm, category: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                          >
                            <option value="Projects">Projects</option>
                            <option value="Experience">Experience</option>
                            <option value="Bookshelf">Bookshelf</option>
                            <option value="Research">Research & Talks</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            Category Label Display
                          </label>
                          <input
                            type="text"
                            value={postForm.categoryDisplay}
                            onChange={(e) => setPostForm({ ...postForm, categoryDisplay: e.target.value })}
                            placeholder="e.g. Major Projects · Agentic AI"
                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="border border-gray-200 rounded bg-white p-4">
                        <label className="block text-xs font-semibold text-[#555555] mb-2">Featured Image</label>
                        <input id="featured-image-upload" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleImageSelected} className="sr-only" />
                        <label htmlFor="featured-image-upload" className="inline-flex items-center gap-2 px-3 py-2 rounded border border-gray-300 text-xs font-semibold text-gray-700 hover:border-[#F15A23] hover:text-[#F15A23] cursor-pointer">
                          <FaUpload /> Upload and edit image
                        </label>
                        {postForm.image && (
                          <img src={postForm.image} alt="Featured preview" className="mt-3 h-32 w-full max-w-sm object-cover rounded border border-gray-200" />
                        )}
                        {imageUploadError && <p className="text-xs text-red-600 mt-2">{imageUploadError}</p>}
                        <p className="text-[11px] text-gray-400 mt-2">JPEG, PNG, WebP, or GIF · maximum 10 MB · crop is saved as a web-ready JPEG.</p>
                      </div>

                      <div className="border border-gray-200 p-4 rounded bg-white space-y-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#F15A23]">
                          Snapshot Highlights (Bullet Points)
                        </label>
                        <input
                          type="text"
                          value={postForm.snapshot1}
                          onChange={(e) => setPostForm({ ...postForm, snapshot1: e.target.value })}
                          placeholder="Bullet point 1: Key metric or architecture achievement..."
                          className="w-full px-3 py-1.5 border border-gray-300 rounded text-xs focus:border-[#F15A23] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={postForm.snapshot2}
                          onChange={(e) => setPostForm({ ...postForm, snapshot2: e.target.value })}
                          placeholder="Bullet point 2: Engineering highlight or latency metric..."
                          className="w-full px-3 py-1.5 border border-gray-300 rounded text-xs focus:border-[#F15A23] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={postForm.snapshot3}
                          onChange={(e) => setPostForm({ ...postForm, snapshot3: e.target.value })}
                          placeholder="Bullet point 3: Tech stack integration..."
                          className="w-full px-3 py-1.5 border border-gray-300 rounded text-xs focus:border-[#F15A23] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#555555] mb-1">
                          Excerpt & Overview
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={postForm.excerpt}
                          onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
                          placeholder="Detailed overview of what you built, trade-offs, and lessons learned..."
                          className="w-full p-3 border border-gray-300 rounded text-sm focus:border-[#F15A23] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            GitHub Repository
                          </label>
                          <input
                            type="text"
                            value={postForm.github}
                            onChange={(e) => setPostForm({ ...postForm, github: e.target.value })}
                            placeholder="https://github.com/..."
                            className="w-full px-3 py-2 border border-gray-300 rounded text-xs focus:border-[#F15A23] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            Live Demo URL
                          </label>
                          <input
                            type="text"
                            value={postForm.live}
                            onChange={(e) => setPostForm({ ...postForm, live: e.target.value })}
                            placeholder="https://..."
                            className="w-full px-3 py-2 border border-gray-300 rounded text-xs focus:border-[#F15A23] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#555555] mb-1">
                            Tech Tags (comma separated)
                          </label>
                          <input
                            type="text"
                            value={postForm.tags}
                            onChange={(e) => setPostForm({ ...postForm, tags: e.target.value })}
                            placeholder="FastAPI, LangGraph, Qdrant"
                            className="w-full px-3 py-2 border border-gray-300 rounded text-xs focus:border-[#F15A23] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <button type="submit" disabled={loadingAction === "post-create"} className="btn-accent py-2.5 px-6 disabled:opacity-60 disabled:cursor-not-allowed">
                          {loadingAction === "post-create" ? <><span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" /> {editingPostId ? "Saving..." : "Publishing..."}</> : (editingPostId ? "Save Changes" : "Publish to Home Stream")}
                        </button>
                        {editingPostId && (
                          <button type="button" onClick={cancelEditingPost} className="px-4 py-2.5 text-xs font-semibold text-gray-600 border border-gray-300 rounded hover:bg-gray-50">
                            Cancel Edit
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  {/* Existing Posts Management */}
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#555555] mb-3">
                      Published Posts on Home Stream ({posts.length})
                    </h3>
                    <div className="divide-y divide-gray-100 border border-gray-200 rounded-lg bg-white overflow-hidden">
                      {posts.map((p) => (
                        <div key={p.id} className="p-4 flex items-center justify-between gap-4">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-[#F15A23] block">
                              {p.month} · {p.categoryDisplay}
                            </span>
                            <h4 className="text-sm font-bold text-[#333333]">{p.title}</h4>
                          </div>
                          <div className="flex items-center gap-1">
                            <button type="button" onClick={() => startEditingPost(p)} className="text-gray-400 hover:text-[#F15A23] p-2" title="Edit post">
                              <FaEdit size={12} />
                            </button>
                            <button
                              onClick={() => requestDelete({ type: "post", id: p.id, title: p.title })}
                              disabled={loadingAction === `post-delete-${p.id}`}
                              className="text-gray-400 hover:text-red-600 p-2 disabled:opacity-50"
                              title="Delete post"
                            >
                              <FaTrash size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "portfolio" && (
                <PortfolioEditor showToast={showToast} showFailure={showFailure} />
              )}
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
