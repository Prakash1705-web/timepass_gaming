
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Video,
  Eye,
  Clock,
  FileEdit,
  Pencil,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  Star,
  Filter,
  Play,
  ExternalLink,
  CalendarDays,
} from "lucide-react";

type VideoStatus = "Published" | "Draft" | "Scheduled";

interface VideoItem {
  id: number;
  title: string;
  description: string;
  youtubeUrl: string;
  thumbnail: string;
  category: string;
  tags: string;
  status: VideoStatus;
  featured: boolean;
  views: number;
  publishDate: string;
  createdAt: string;
}

const initialVideos: VideoItem[] = [
  {
    id: 1,
    title: "GTA 5 Ultimate Gameplay",
    description: "Exploring the latest GTA 5 missions and challenges.",
    youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600",
    category: "Gameplay",
    tags: "GTA 5, Action",
    status: "Published",
    featured: true,
    views: 12500,
    publishDate: "2026-11-28",
    createdAt: "2026-11-28",
  },
  {
    id: 2,
    title: "Top 10 Gaming Tips",
    description: "Improve your gaming skills with these tips.",
    youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    thumbnail: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600",
    category: "Tutorial",
    tags: "Tips, Gaming",
    status: "Published",
    featured: false,
    views: 8300,
    publishDate: "2026-11-25",
    createdAt: "2026-11-25",
  },
  {
    id: 3,
    title: "Minecraft Survival Series",
    description: "Starting a new survival adventure.",
    youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    thumbnail: "https://images.unsplash.com/photo-1603481546238-487240415921?w=600",
    category: "Gameplay",
    tags: "Minecraft, Survival",
    status: "Draft",
    featured: false,
    views: 0,
    publishDate: "",
    createdAt: "2026-11-30",
  },
  {
    id: 4,
    title: "BGMI Tournament Highlights",
    description: "Best moments from the latest tournament.",
    youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600",
    category: "Highlights",
    tags: "BGMI, Tournament",
    status: "Scheduled",
    featured: true,
    views: 0,
    publishDate: "2026-12-05",
    createdAt: "2026-11-30",
  },
];

const categories = [
  "Gameplay",
  "Live Streaming",
  "Tutorial",
  "Reviews",
  "Highlights",
  "Esports",
];

const emptyForm = {
  title: "",
  description: "",
  youtubeUrl: "",
  thumbnail: "",
  category: "Gameplay",
  tags: "",
  status: "Draft" as VideoStatus,
  featured: false,
  publishDate: "",
};

export default function Videos() {
  const [videos, setVideos] = useState<VideoItem[]>(initialVideos);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const [error, setError] = useState("");

  const publishedCount = videos.filter(v => v.status === "Published").length;
  const draftCount = videos.filter(v => v.status === "Draft").length;
  const scheduledCount = videos.filter(v => v.status === "Scheduled").length;
  const totalViews = videos.reduce((sum, v) => sum + v.views, 0);

  const filteredVideos = useMemo(() => {
    let result = videos.filter(video => {
      const matchesSearch =
        video.title.toLowerCase().includes(search.toLowerCase()) ||
        video.description.toLowerCase().includes(search.toLowerCase()) ||
        video.tags.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "All" || video.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" || video.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === "oldest") {
        return a.createdAt.localeCompare(b.createdAt);
      }
      if (sortBy === "views") {
        return b.views - a.views;
      }
      return b.createdAt.localeCompare(a.createdAt);
    });

    return result;
  }, [videos, search, categoryFilter, statusFilter, sortBy]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setThumbnailPreview("");
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (video: VideoItem) => {
    setEditingId(video.id);
    setForm({
      title: video.title,
      description: video.description,
      youtubeUrl: video.youtubeUrl,
      thumbnail: video.thumbnail,
      category: video.category,
      tags: video.tags,
      status: video.status,
      featured: video.featured,
      publishDate: video.publishDate,
    });
    setThumbnailPreview(video.thumbnail);
    setError("");
    setModalOpen(true);
  };

  const handleThumbnail = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Thumbnail size must be below 5 MB.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setForm(prev => ({
      ...prev,
      thumbnail: previewUrl,
    }));
    setThumbnailPreview(previewUrl);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.youtubeUrl.trim() ||
      !form.thumbnail.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^https?:\/\//i.test(form.youtubeUrl)) {
      setError("Please enter a valid YouTube URL.");
      return;
    }

    if (form.status === "Scheduled" && !form.publishDate) {
      setError("Please select a publish date for scheduled videos.");
      return;
    }

    if (editingId !== null) {
      setVideos(prev =>
        prev.map(video =>
          video.id === editingId
            ? { ...video, ...form }
            : video
        )
      );
    } else {
      const newVideo: VideoItem = {
        id: Date.now(),
        ...form,
        views: 0,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setVideos(prev => [newVideo, ...prev]);
    }

    setModalOpen(false);
    setForm(emptyForm);
    setThumbnailPreview("");
  };

  const deleteVideo = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this video?"
    );

    if (confirmed) {
      setVideos(prev => prev.filter(video => video.id !== id));
    }
  };

  const changeStatus = (id: number, status: VideoStatus) => {
    setVideos(prev =>
      prev.map(video =>
        video.id === id
          ? { ...video, status }
          : video
      )
    );
  };

  const statusStyle = (status: VideoStatus) => {
    switch (status) {
      case "Published":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "Scheduled":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      default:
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    }
  };

  return (
    <div className="min-h-screen space-y-6  text-white sm:p-3">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Videos</h1>
          <p className="mt-1 text-sm text-gray-400">
            Manage your gaming videos and publishing content.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-5 py-3 text-sm font-semibold transition hover:opacity-90"
        >
          <Plus size={18} />
          Add New Video
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Videos",
            value: videos.length,
            icon: Video,
            color: "text-violet-400",
            bg: "bg-violet-500/10",
          },
          {
            label: "Published",
            value: publishedCount,
            icon: Eye,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
          },
          {
            label: "Drafts",
            value: draftCount,
            icon: FileEdit,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10",
          },
          {
            label: "Scheduled",
            value: scheduledCount,
            icon: Clock,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[#262626] bg-[#111111] p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">{item.label}</p>
                  <h2 className="mt-2 text-3xl font-bold">
                    {item.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.bg}`}>
                  <Icon className={item.color} size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* TOTAL VIEWS */}
      <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#141722] p-4">
        <div className="rounded-xl bg-cyan-500/10 p-3">
          <Eye className="text-cyan-400" size={22} />
        </div>
        <div>
          <p className="text-xs text-gray-400">Total video views</p>
          <p className="text-xl font-bold">
            {totalViews.toLocaleString()}
          </p>
        </div>
      </div>

      {/* FILTERS */}
      <div className="space-y-4 rounded-2xl border border-white/[0.07] bg-[#141722] p-4">
        <div className="flex flex-col gap-3 xl:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search videos by title, description or tags..."
           className="w-full rounded-xl border border-[#262626] bg-[#181818] py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-500"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-300 outline-none"
            >
              <option value="All">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-300 outline-none"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
              <option value="Scheduled">Scheduled</option>
            </select>

            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-300 outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="views">Most Viewed</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Filter size={14} />
          Showing {filteredVideos.length} of {videos.length} videos
        </div>
      </div>

      {/* VIDEO TABLE */}
     
      {/* VIDEO LIST */}
      <div className="overflow-hidden rounded-2xl border border-[#262626] bg-[#111111]">
        <div className="flex items-center justify-between border-b border-white/[0.07] p-4 sm:p-5">
          <div>
            <h2 className="font-semibold">All Videos</h2>
            <p className="mt-1 text-xs text-gray-500">
              Manage your uploaded gaming content.
            </p>
          </div>
          <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-400">
            {filteredVideos.length} Results
          </span>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-[#0F121C] text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-4">Video</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Views</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Publish Date</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.06]">
              {filteredVideos.map(video => (
                <tr key={video.id} className="transition hover:bg-white/[0.025]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-800">
                        <img src={video.thumbnail} alt={video.title} className="h-full w-full object-cover" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <Play size={17} className="fill-white text-white" />
                        </div>
                      </div>
                      <div className="max-w-[250px]">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-semibold text-gray-200">{video.title}</p>
                          {video.featured && <Star size={13} className="shrink-0 fill-yellow-400 text-yellow-400" />}
                        </div>
                        <p className="mt-1 line-clamp-1 text-xs text-gray-500">{video.description}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-300">{video.category}</span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-300">
                    {video.views.toLocaleString()}
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={video.status}
                      onChange={e => changeStatus(video.id, e.target.value as VideoStatus)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium outline-none ${statusStyle(video.status)} bg-[#141722]`}
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                      <option value="Scheduled">Scheduled</option>
                    </select>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-400">
                    {video.publishDate || "Not scheduled"}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <a href={video.youtubeUrl} target="_blank" rel="noreferrer" title="Open YouTube video"
                        className="rounded-lg border border-white/10 p-2 text-gray-400 hover:bg-white/10 hover:text-white">
                        <ExternalLink size={16} />
                      </a>
                      <button onClick={() => openEditModal(video)} title="Edit video"
                        className="rounded-lg border border-white/10 p-2 text-blue-400 hover:bg-blue-500/10">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => deleteVideo(video.id)} title="Delete video"
                        className="rounded-lg border border-white/10 p-2 text-red-400 hover:bg-red-500/10">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE VIDEO CARDS */}
        <div className="grid grid-cols-1 gap-4 p-3 md:hidden">
          {filteredVideos.map(video => (
            <div key={video.id} className="overflow-hidden rounded-xl border border-white/10 bg-[#0F121C]">

              {/* Thumbnail */}
              <div className="relative aspect-video w-full overflow-hidden bg-gray-800">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <Play size={30} className="fill-white text-white" />
                </div>

                {video.featured && (
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-lg bg-black/70 px-2 py-1 text-xs text-yellow-400">
                    <Star size={12} className="fill-yellow-400" /> Featured
                  </span>
                )}
              </div>

              {/* Video Details */}
              <div className="space-y-4 p-4">
                <div>
                  <h3 className="line-clamp-2 text-sm font-semibold text-white">
                    {video.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-400">
                    {video.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-violet-500/10 px-2.5 py-1.5 text-xs text-violet-300">
                    {video.category}
                  </span>
                  <span className="rounded-lg bg-white/5 px-2.5 py-1.5 text-xs text-gray-300">
                    <Eye size={12} className="mr-1 inline" />
                    {video.views.toLocaleString()} views
                  </span>
                </div>

                {/* Status and Date */}
                <div className="flex flex-col gap-2 border-t border-white/10 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-gray-500">Publication Status</span>
                    <select
                      value={video.status}
                      onChange={e => changeStatus(video.id, e.target.value as VideoStatus)}
                      className={`max-w-[150px] rounded-full border px-3 py-1.5 text-xs font-medium outline-none ${statusStyle(video.status)} bg-[#141722]`}
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                      <option value="Scheduled">Scheduled</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Publish Date</span>
                    <span className="text-xs text-gray-300">
                      {video.publishDate || "Not scheduled"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2.5 text-xs text-gray-300 hover:bg-white/5"
                  >
                    <ExternalLink size={14} /> View
                  </a>

                  <button
                    onClick={() => openEditModal(video)}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-blue-500/20 py-2.5 text-xs text-blue-400 hover:bg-blue-500/10"
                  >
                    <Pencil size={14} /> Edit
                  </button>

                  <button
                    onClick={() => deleteVideo(video.id)}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-red-500/20 py-2.5 text-xs text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredVideos.length === 0 && (
            <div className="py-12 text-center">
              <Video size={38} className="mx-auto mb-3 text-gray-600" />
              <h3 className="font-semibold text-gray-300">No videos found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>
      </div>


      {/* ADD / EDIT VIDEO MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5">
          <div className="flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141722] shadow-2xl">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <div>
                <h2 className="text-lg font-bold">
                  {editingId ? "Edit Video" : "Add New Video"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Add and manage your gaming content.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* MODAL FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5 overflow-y-auto p-5"
            >
              {error && (
                <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Video Title *
                    </label>
                    <input
                      required
                      value={form.title}
                      onChange={e =>
                        setForm({ ...form, title: e.target.value })
                      }
                      placeholder="Enter video title"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      YouTube URL *
                    </label>
                    <input
                      required
                      type="url"
                      value={form.youtubeUrl}
                      onChange={e =>
                        setForm({ ...form, youtubeUrl: e.target.value })
                      }
                      placeholder="https://youtube.com/watch?v=..."
                      className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Category *
                    </label>
                    <select
                      value={form.category}
                      onChange={e =>
                        setForm({ ...form, category: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Tags
                    </label>
                    <input
                      value={form.tags}
                      onChange={e =>
                        setForm({ ...form, tags: e.target.value })
                      }
                      placeholder="GTA 5, Action, Gaming"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Video Thumbnail *
                    </label>

                    <label className="flex min-h-[170px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-white/20 bg-[#0B0D14] transition hover:border-violet-500">
                      {thumbnailPreview ? (
                        <img
                          src={thumbnailPreview}
                          alt="Thumbnail preview"
                          className="h-[170px] w-full object-cover"
                        />
                      ) : (
                        <>
                          <ImageIcon size={32} className="mb-2 text-gray-500" />
                          <span className="text-sm text-gray-300">
                            Upload thumbnail
                          </span>
                          <span className="mt-1 text-xs text-gray-500">
                            PNG, JPG or WebP · Max 5 MB
                          </span>
                          <Upload size={17} className="mt-3 text-violet-400" />
                        </>
                      )}

                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={e =>
                          handleThumbnail(e.target.files?.[0])
                        }
                      />
                    </label>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Publication Status
                    </label>
                    <select
                      value={form.status}
                      onChange={e =>
                        setForm({
                          ...form,
                          status: e.target.value as VideoStatus,
                        })
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                      <option value="Scheduled">Scheduled</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Publish Date
                    </label>
                    <input
                      type="date"
                      value={form.publishDate}
                      onChange={e =>
                        setForm({
                          ...form,
                          publishDate: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-300 outline-none focus:border-violet-500"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-[#0B0D14] p-3">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={e =>
                        setForm({
                          ...form,
                          featured: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-violet-500"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-200">
                        Featured Video
                      </p>
                      <p className="text-xs text-gray-500">
                        Highlight this video on your website.
                      </p>
                    </div>
                    <Star size={17} className="ml-auto text-yellow-400" />
                  </label>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Video Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={e =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Write a description about your video..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              {/* MODAL FOOTER */}
              <div className="flex flex-col-reverse justify-end gap-3 border-t border-white/10 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-gray-300 hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-6 py-3 text-sm font-semibold hover:opacity-90"
                >
                  <Plus size={17} />
                  {editingId ? "Update Video" : "Save Video"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
