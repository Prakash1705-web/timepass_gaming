import { useMemo, useState, type FormEvent } from "react";
import {
  Plus,
  Search,
  Filter,
  ListVideo,
  Play,
  Pencil,
  Trash2,
  Eye,
  Clock,
  Video,
  X,
  Star,
  ExternalLink,
} from "lucide-react";

type PlaylistStatus = "Published" | "Draft";

interface PlaylistVideo {
  id: number;
  title: string;
  thumbnail: string;
  duration: string;
  views: number;
}

interface Playlist {
  id: number;
  title: string;
  description: string;
  category: string;
  status: PlaylistStatus;
  featured: boolean;
  createdDate: string;
  videos: PlaylistVideo[];
}

const availableVideos: PlaylistVideo[] = [
  {
    id: 1,
    title: "GTA 5 Ultimate Heist Mission",
    thumbnail:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    duration: "18:42",
    views: 12500,
  },
  {
    id: 2,
    title: "Top 10 Gaming Moments",
    thumbnail:
      "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=800",
    duration: "12:15",
    views: 8300,
  },
  {
    id: 3,
    title: "Minecraft Survival Challenge",
    thumbnail:
      "https://images.unsplash.com/photo-1603481546238-487240415921?w=800",
    duration: "24:08",
    views: 6400,
  },
  {
    id: 4,
    title: "Best Battle Royale Highlights",
    thumbnail:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800",
    duration: "09:36",
    views: 17800,
  },
  {
    id: 5,
    title: "Beginner Gaming Setup Guide",
    thumbnail:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800",
    duration: "15:20",
    views: 5100,
  },
];

const initialPlaylists: Playlist[] = [
  {
    id: 1,
    title: "GTA 5 Adventures",
    description: "Missions, heists and exciting moments from GTA 5.",
    category: "Action",
    status: "Published",
    featured: true,
    createdDate: "2026-11-18",
    videos: [availableVideos[0], availableVideos[3]],
  },
  {
    id: 2,
    title: "Gaming Highlights",
    description: "A collection of our best gaming moments.",
    category: "Highlights",
    status: "Published",
    featured: false,
    createdDate: "2026-11-20",
    videos: [availableVideos[1], availableVideos[3]],
  },
  {
    id: 3,
    title: "Minecraft Series",
    description: "Survival gameplay and building challenges.",
    category: "Adventure",
    status: "Draft",
    featured: false,
    createdDate: "2026-11-24",
    videos: [availableVideos[2]],
  },
];

const categories = ["Action", "Adventure", "Highlights", "Tutorial", "Other"];
const emptyForm = {
  title: "",
  description: "",
  category: "Action",
  status: "Draft" as PlaylistStatus,
  featured: false,
  videoIds: [] as number[],
};

export default function Playlists() {
  const [playlists, setPlaylists] = useState<Playlist[]>(initialPlaylists);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(
    null,
  );
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);

  const publishedCount = playlists.filter(
    (p) => p.status === "Published",
  ).length;
  const draftCount = playlists.filter((p) => p.status === "Draft").length;
  const totalVideos = playlists.reduce((sum, p) => sum + p.videos.length, 0);
  const totalViews = playlists.reduce(
    (sum, p) => sum + p.videos.reduce((n, v) => n + v.views, 0),
    0,
  );

  const filteredPlaylists = useMemo(() => {
    const q = search.toLowerCase().trim();
    return playlists
      .filter(
        (p) =>
          (!q ||
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)) &&
          (categoryFilter === "All" || p.category === categoryFilter) &&
          (statusFilter === "All" || p.status === statusFilter),
      )
      .sort((a, b) => {
        if (sortBy === "oldest")
          return a.createdDate.localeCompare(b.createdDate);
        if (sortBy === "videos") return b.videos.length - a.videos.length;
        return b.createdDate.localeCompare(a.createdDate);
      });
  }, [playlists, search, categoryFilter, statusFilter, sortBy]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (playlist: Playlist) => {
    setEditingId(playlist.id);
    setForm({
      title: playlist.title,
      description: playlist.description,
      category: playlist.category,
      status: playlist.status,
      featured: playlist.featured,
      videoIds: playlist.videos.map((v) => v.id),
    });
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim()) {
      setError("Please enter a playlist title.");
      return;
    }
    const selectedVideos = availableVideos.filter((v) =>
      form.videoIds.includes(v.id),
    );

    if (editingId !== null) {
      setPlaylists((current) =>
        current.map((p) =>
          p.id === editingId
            ? {
                ...p,
                ...form,
                title: form.title.trim(),
                videos: selectedVideos,
              }
            : p,
        ),
      );
    } else {
      setPlaylists((current) => [
        {
          id: Date.now(),
          ...form,
          title: form.title.trim(),
          createdDate: new Date().toISOString().slice(0, 10),
          videos: selectedVideos,
        },
        ...current,
      ]);
    }
    setModalOpen(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const deletePlaylist = (id: number) => {
    if (!window.confirm("Are you sure you want to delete this playlist?"))
      return;
    setPlaylists((current) => current.filter((p) => p.id !== id));
    if (selectedPlaylist?.id === id) setSelectedPlaylist(null);
  };

  const changeStatus = (id: number, status: PlaylistStatus) =>
    setPlaylists((current) =>
      current.map((p) => (p.id === id ? { ...p, status } : p)),
    );

  const toggleVideo = (videoId: number) =>
    setForm((current) => ({
      ...current,
      videoIds: current.videoIds.includes(videoId)
        ? current.videoIds.filter((id) => id !== videoId)
        : [...current.videoIds, videoId],
    }));

  const statusStyle = (status: PlaylistStatus) =>
    status === "Published"
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
      : "border-yellow-500/20 bg-yellow-500/10 text-yellow-400";

  return (
    <div className="min-h-screen space-y-6 text-white sm:p-3">
      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Playlists</h1>
          <p className="mt-1 text-sm text-gray-400">
            Organize your gaming videos into collections.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-5 py-3 text-sm font-semibold transition hover:opacity-90"
        >
          <Plus size={18} /> Create Playlist
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          {
            label: "Total Playlists",
            value: playlists.length,
            icon: ListVideo,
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
            icon: Clock,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10",
          },
          {
            label: "Videos Organized",
            value: totalVideos,
            icon: Video,
            color: "text-cyan-400",
            bg: "bg-cyan-500/10",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-white/[0.07] bg-[#141722] p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-gray-400 sm:text-sm">
                    {item.label}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                    {item.value}
                  </h2>
                </div>
                <div className={`rounded-xl p-2.5 sm:p-3 ${item.bg}`}>
                  <Icon className={item.color} size={21} />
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
          <p className="text-xs text-gray-400">
            Combined views of playlist videos
          </p>
          <p className="text-xl font-bold">{totalViews.toLocaleString()}</p>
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
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search playlists by title, description or category..."
              className="w-full rounded-xl border border-white/10 bg-[#0B0D14] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-violet-500"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="min-w-0 rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-300 outline-none"
            >
              <option value="All">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-w-0 rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-300 outline-none"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="min-w-0 rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-300 outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="videos">Most Videos</option>
            </select>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Filter size={14} /> Showing {filteredPlaylists.length} of{" "}
          {playlists.length} playlists
        </div>
      </div>

      {/* PLAYLIST LIST */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#141722]">
        <div className="flex items-center justify-between border-b border-white/[0.07] p-4 sm:p-5">
          <div>
            <h2 className="font-semibold">All Playlists</h2>
            <p className="mt-1 text-xs text-gray-500">
              Manage your video collections.
            </p>
          </div>
          <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-400">
            {filteredPlaylists.length} Results
          </span>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-[#0F121C] text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-4">Playlist</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Videos</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Created Date</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredPlaylists.map((p) => (
                <tr key={p.id} className="transition hover:bg-white/[0.025]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-800">
                        {p.videos.slice(0, 2).map((v) => (
                          <img
                            key={v.id}
                            src={v.thumbnail}
                            alt=""
                            className="h-full w-1/2 object-cover"
                          />
                        ))}
                        {p.videos.length === 0 && (
                          <ListVideo className="m-auto text-gray-500" />
                        )}
                      </div>
                      <div className="max-w-[260px]">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-semibold text-gray-200">
                            {p.title}
                          </p>
                          {p.featured && (
                            <Star
                              size={13}
                              className="shrink-0 fill-yellow-400 text-yellow-400"
                            />
                          )}
                        </div>
                        <p className="mt-1 line-clamp-1 text-xs text-gray-500">
                          {p.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                      {p.category}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-300">
                    {p.videos.length} videos
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={p.status}
                      onChange={(e) =>
                        changeStatus(p.id, e.target.value as PlaylistStatus)
                      }
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium outline-none ${statusStyle(p.status)} bg-[#141722]`}
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-400">
                    {p.createdDate}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedPlaylist(p)}
                        title="View playlist"
                        className="rounded-lg border border-white/10 p-2 text-gray-400 hover:bg-white/10 hover:text-white"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => openEditModal(p)}
                        title="Edit playlist"
                        className="rounded-lg border border-white/10 p-2 text-blue-400 hover:bg-blue-500/10"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => deletePlaylist(p.id)}
                        title="Delete playlist"
                        className="rounded-lg border border-white/10 p-2 text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}
        <div className="grid grid-cols-1 gap-4 p-3 md:hidden">
          {filteredPlaylists.map((p) => (
            <div
              key={p.id}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#0F121C]"
            >
              <div className="grid aspect-[16/7] grid-cols-2 gap-0.5 overflow-hidden bg-gray-800">
                {p.videos.slice(0, 2).map((v) => (
                  <img
                    key={v.id}
                    src={v.thumbnail}
                    alt={v.title}
                    className="h-full w-full object-cover"
                  />
                ))}
                {p.videos.length === 0 && (
                  <div className="col-span-2 flex items-center justify-center">
                    <ListVideo className="text-gray-500" size={32} />
                  </div>
                )}
                {p.videos.length === 1 && (
                  <div className="flex items-center justify-center bg-[#171B28]">
                    <Play className="text-gray-500" size={28} />
                  </div>
                )}
              </div>
              <div className="space-y-4 p-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="line-clamp-2 text-sm font-semibold text-white">
                      {p.title}
                    </h3>
                    {p.featured && (
                      <Star
                        size={15}
                        className="shrink-0 fill-yellow-400 text-yellow-400"
                      />
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-400">
                    {p.description}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-violet-500/10 px-2.5 py-1.5 text-xs text-violet-300">
                    {p.category}
                  </span>
                  <span className="rounded-lg bg-white/5 px-2.5 py-1.5 text-xs text-gray-300">
                    <Video size={12} className="mr-1 inline" />
                    {p.videos.length} videos
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="text-xs text-gray-500">Status</span>
                  <select
                    value={p.status}
                    onChange={(e) =>
                      changeStatus(p.id, e.target.value as PlaylistStatus)
                    }
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium outline-none ${statusStyle(p.status)} bg-[#141722]`}
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Created</span>
                  <span className="text-xs text-gray-300">{p.createdDate}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                  <button
                    onClick={() => setSelectedPlaylist(p)}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2.5 text-xs text-gray-300 hover:bg-white/5"
                  >
                    <Eye size={14} /> View
                  </button>
                  <button
                    onClick={() => openEditModal(p)}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-blue-500/20 py-2.5 text-xs text-blue-400 hover:bg-blue-500/10"
                  >
                    <Pencil size={14} /> Edit
                  </button>
                  <button
                    onClick={() => deletePlaylist(p.id)}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-red-500/20 py-2.5 text-xs text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPlaylists.length === 0 && (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <ListVideo size={38} className="mb-3 text-gray-600" />
            <h3 className="font-semibold text-gray-300">No playlists found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filters, or create a playlist.
            </p>
          </div>
        )}
      </div>

      {/* CREATE / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5">
          <div className="flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141722] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 p-4 sm:p-5">
              <div>
                <h2 className="text-lg font-bold">
                  {editingId !== null ? "Edit Playlist" : "Create Playlist"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Organize your videos into a collection.
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
            <form
              onSubmit={handleSubmit}
              className="space-y-5 overflow-y-auto p-4 sm:p-5"
            >
              {error && (
                <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Playlist Title *
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    placeholder="Enter playlist title"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Publication Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as PlaylistStatus,
                      })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Featured Playlist
                  </label>
                  <label className="flex h-[46px] cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-[#0B0D14] px-3">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) =>
                        setForm({ ...form, featured: e.target.checked })
                      }
                      className="h-4 w-4 accent-violet-500"
                    />
                    <span className="text-sm text-gray-300">
                      Highlight on your website
                    </span>
                    <Star size={16} className="ml-auto text-yellow-400" />
                  </label>
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Playlist Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe what viewers can find in this playlist..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              {/* SELECT VIDEOS */}
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-300">
                      Add Videos
                    </label>
                    <p className="mt-1 text-xs text-gray-500">
                      Select videos to include in this playlist.
                    </p>
                  </div>
                  <span className="rounded-lg bg-violet-500/10 px-2.5 py-1.5 text-xs text-violet-300">
                    {form.videoIds.length} selected
                  </span>
                </div>
                <div className="max-h-64 space-y-2 overflow-y-auto rounded-xl border border-white/10 bg-[#0B0D14] p-2">
                  {availableVideos.map((v) => (
                    <label
                      key={v.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-2 transition ${form.videoIds.includes(v.id) ? "border-violet-500/40 bg-violet-500/10" : "border-transparent hover:bg-white/5"}`}
                    >
                      <input
                        type="checkbox"
                        checked={form.videoIds.includes(v.id)}
                        onChange={() => toggleVideo(v.id)}
                        className="h-4 w-4 shrink-0 accent-violet-500"
                      />
                      <img
                        src={v.thumbnail}
                        alt=""
                        className="h-12 w-20 shrink-0 rounded-md object-cover"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-gray-200">
                          {v.title}
                        </span>
                        <span className="mt-1 block text-xs text-gray-500">
                          {v.duration} · {v.views.toLocaleString()} views
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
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
                  {editingId !== null ? "Update Playlist" : "Save Playlist"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PLAYLIST DETAILS MODAL */}
      {selectedPlaylist && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#141722] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 p-4 sm:p-5">
              <div>
                <h2 className="text-lg font-bold">{selectedPlaylist.title}</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedPlaylist.videos.length} videos in this playlist
                </p>
              </div>
              <button
                onClick={() => setSelectedPlaylist(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-white/10"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3 p-4 sm:p-5">
              <p className="text-sm text-gray-400">
                {selectedPlaylist.description || "No description added."}
              </p>
              {selectedPlaylist.videos.length ? (
                selectedPlaylist.videos.map((v, index) => (
                  <div
                    key={v.id}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0B0D14] p-3"
                  >
                    <span className="text-xs text-gray-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      className="h-12 w-20 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-200">
                        {v.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {v.duration} · {v.views.toLocaleString()} views
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-gray-500">
                  No videos have been added to this playlist yet.
                </div>
              )}
            </div>
            <div className="flex justify-end border-t border-white/10 p-4">
              <button
                onClick={() => {
                  setSelectedPlaylist(null);
                  openEditModal(selectedPlaylist);
                }}
                className="rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold"
              >
                Edit Playlist
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
