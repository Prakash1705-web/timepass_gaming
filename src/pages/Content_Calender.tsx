import { useMemo, useState, type FormEvent } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Filter,
  Clock3,
  Video,
  Pencil,
  Trash2,
  X,
  Eye,
  CalendarCheck,
} from "lucide-react";

type ContentStatus = "Scheduled" | "Published" | "Draft";
type CalendarView = "Month" | "Week" | "List";

interface CalendarItem {
  id: number;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  time: string;
  status: ContentStatus;
  category: string;
  videoTitle: string;
  thumbnail: string;
}

const initialItems: CalendarItem[] = [
  {
    id: 1,
    title: "GTA 5 Heist Gameplay",
    description: "Upload the latest heist walkthrough.",
    date: "2026-12-04",
    time: "18:00",
    status: "Scheduled",
    category: "Action",
    videoTitle: "GTA 5 Ultimate Heist Mission",
    thumbnail:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
  },
  {
    id: 2,
    title: "Gaming Highlights",
    description: "Weekly highlights from the channel.",
    date: "2026-12-06",
    time: "12:30",
    status: "Scheduled",
    category: "Highlights",
    videoTitle: "Top 10 Gaming Moments",
    thumbnail:
      "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=800",
  },
  {
    id: 3,
    title: "Minecraft Survival",
    description: "New episode from the survival series.",
    date: "2026-12-08",
    time: "19:00",
    status: "Draft",
    category: "Adventure",
    videoTitle: "Minecraft Survival Challenge",
    thumbnail:
      "https://images.unsplash.com/photo-1603481546238-487240415921?w=800",
  },
  {
    id: 4,
    title: "Battle Royale Moments",
    description: "Best moments from the latest match.",
    date: "2026-12-10",
    time: "17:00",
    status: "Published",
    category: "Highlights",
    videoTitle: "Best Battle Royale Highlights",
    thumbnail:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800",
  },
  {
    id: 5,
    title: "Gaming Setup Tips",
    description: "A quick guide for new gamers.",
    date: "2026-12-13",
    time: "11:00",
    status: "Scheduled",
    category: "Tutorial",
    videoTitle: "Beginner Gaming Setup Guide",
    thumbnail:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800",
  },
];

const emptyForm = {
  title: "",
  description: "",
  date: "",
  time: "18:00",
  status: "Scheduled" as ContentStatus,
  category: "Action",
  videoTitle: "",
  thumbnail: "",
};

const categories = ["Action", "Adventure", "Highlights", "Tutorial", "Other"];
const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const pad = (n: number) => String(n).padStart(2, "0");
const dateKey = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const statusClasses: Record<ContentStatus, string> = {
  Scheduled: "border-blue-500/20 bg-blue-500/10 text-blue-300",
  Published: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
  Draft: "border-yellow-500/20 bg-yellow-500/10 text-yellow-300",
};

export default function ContentCalendar() {
  const [items, setItems] = useState<CalendarItem[]>(initialItems);
  const [currentDate, setCurrentDate] = useState(() => new Date(2026, 11, 1));
  const [view, setView] = useState<CalendarView>("Month");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<CalendarItem | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);

  const monthLabel = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const scheduledCount = items.filter((i) => i.status === "Scheduled").length;
  const publishedCount = items.filter((i) => i.status === "Published").length;
  const draftCount = items.filter((i) => i.status === "Draft").length;

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items
      .filter(
        (item) =>
          (!q ||
            item.title.toLowerCase().includes(q) ||
            item.videoTitle.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)) &&
          (statusFilter === "All" || item.status === statusFilter),
      )
      .sort((a, b) =>
        `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
      );
  }, [items, search, statusFilter]);

  const monthCells = useMemo(() => {
    const first = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1,
    );
    const start = new Date(first);
    start.setDate(first.getDate() - first.getDay());
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  }, [currentDate]);

  const weekStart = useMemo(() => {
    const date = new Date(currentDate);
    date.setDate(date.getDate() - date.getDay());
    date.setHours(0, 0, 0, 0);
    return date;
  }, [currentDate]);

  const visibleDates =
    view === "Week"
      ? Array.from({ length: 7 }, (_, index) => {
          const date = new Date(weekStart);
          date.setDate(weekStart.getDate() + index);
          return date;
        })
      : monthCells;

  const getItemsForDate = (date: Date) =>
    filteredItems.filter((item) => item.date === dateKey(date));

  const movePeriod = (direction: number) => {
    setCurrentDate((date) => {
      const next = new Date(date);
      if (view === "Week") next.setDate(next.getDate() + direction * 7);
      else next.setMonth(next.getMonth() + direction);
      return next;
    });
  };

  const openCreate = (date = dateKey(currentDate)) => {
    setEditingId(null);
    setForm({ ...emptyForm, date });
    setSelectedDate(date);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (item: CalendarItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      description: item.description,
      date: item.date,
      time: item.time,
      status: item.status,
      category: item.category,
      videoTitle: item.videoTitle,
      thumbnail: item.thumbnail,
    });
    setSelectedDate(item.date);
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim() || !form.date) {
      setError("Please enter a content title and publication date.");
      return;
    }
    const nextItem: CalendarItem = {
      id: editingId ?? Date.now(),
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    };
    setItems((current) =>
      editingId === null
        ? [...current, nextItem]
        : current.map((item) => (item.id === editingId ? nextItem : item)),
    );
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteItem = (id: number) => {
    if (!window.confirm("Delete this calendar item?")) return;
    setItems((current) => current.filter((item) => item.id !== id));
    setSelectedItem(null);
  };

  const changeStatus = (id: number, status: ContentStatus) =>
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );

  const periodLabel =
    view === "Week"
      ? `${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 6).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
      : monthLabel;

  return (
    <div className="min-h-screen space-y-6 text-white sm:p-3">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Content Calendar
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            Plan, schedule and track your gaming content.
          </p>
        </div>
        <button
          onClick={() => openCreate()}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-5 py-3 text-sm font-semibold transition hover:opacity-90"
        >
          <Plus size={18} /> Schedule Content
        </button>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          {
            label: "Total Content",
            value: items.length,
            icon: CalendarDays,
            color: "text-violet-400",
            bg: "bg-violet-500/10",
          },
          {
            label: "Scheduled",
            value: scheduledCount,
            icon: Clock3,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
          },
          {
            label: "Published",
            value: publishedCount,
            icon: CalendarCheck,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
          },
          {
            label: "Drafts",
            value: draftCount,
            icon: Video,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-white/[0.07] bg-[#141722] p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-gray-400 sm:text-sm">
                    {card.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold sm:text-3xl">
                    {card.value}
                  </p>
                </div>
                <div className={`rounded-xl p-2.5 sm:p-3 ${card.bg}`}>
                  <Icon size={21} className={card.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FILTERS */}
      <div className="space-y-3 rounded-2xl border border-white/[0.07] bg-[#141722] p-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search scheduled content..."
              className="w-full rounded-xl border border-white/10 bg-[#0B0D14] py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-300 outline-none"
            >
              <option value="All">All Status</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
            <div className="grid grid-cols-3 rounded-xl border border-white/10 bg-[#0B0D14] p-1">
              {(["Month", "Week", "List"] as CalendarView[]).map((option) => (
                <button
                  key={option}
                  onClick={() => setView(option)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition ${view === option ? "bg-violet-500 text-white" : "text-gray-400 hover:text-white"}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Filter size={14} /> Showing {filteredItems.length} of {items.length}{" "}
          content items
        </div>
      </div>

      {/* CALENDAR */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#141722]">
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] p-4 sm:flex-row sm:items-center sm:p-5">
          <div>
            <h2 className="font-semibold">
              {view === "List" ? "Upcoming Content" : periodLabel}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Select a date to add content or manage an existing item.
            </p>
          </div>
          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <button
              onClick={() => setCurrentDate(new Date(2026, 11, 1))}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 hover:bg-white/5"
            >
              Today
            </button>
            <button
              onClick={() => movePeriod(-1)}
              aria-label="Previous period"
              className="rounded-lg border border-white/10 p-2 text-gray-300 hover:bg-white/5"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              onClick={() => movePeriod(1)}
              aria-label="Next period"
              className="rounded-lg border border-white/10 p-2 text-gray-300 hover:bg-white/5"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        {view === "Month" && (
          <>
            <div className="grid grid-cols-7 border-b border-white/[0.07] bg-[#0F121C]">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-gray-500 sm:text-xs"
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {visibleDates.map((date, index) => {
                const key = dateKey(date);
                const dayItems = getItemsForDate(date);
                const inMonth = date.getMonth() === currentDate.getMonth();
                const isToday = key === dateKey(new Date());
                return (
                  <div
                    key={key}
                    className={`min-h-[105px] border-b border-r border-white/[0.06] p-1.5 sm:min-h-[145px] sm:p-2 ${!inMonth ? "bg-black/10" : ""} ${index % 7 === 6 ? "border-r-0" : ""}`}
                  >
                    <div className="mb-1 flex items-center justify-between">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] sm:h-7 sm:w-7 sm:text-xs ${isToday ? "bg-violet-500 font-bold text-white" : inMonth ? "text-gray-300" : "text-gray-600"}`}
                      >
                        {date.getDate()}
                      </span>
                      <button
                        onClick={() => openCreate(key)}
                        aria-label={`Add content on ${key}`}
                        className="rounded-md p-1 text-gray-600 hover:bg-white/10 hover:text-white"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="space-y-1">
                      {dayItems.slice(0, 2).map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setSelectedItem(item)}
                          className={`block w-full truncate rounded-md border px-1.5 py-1 text-left text-[9px] sm:px-2 sm:text-[11px] ${statusClasses[item.status]}`}
                          title={`${item.time} · ${item.title}`}
                        >
                          <span className="hidden sm:inline">{item.time} </span>
                          {item.title}
                        </button>
                      ))}
                      {dayItems.length > 2 && (
                        <button
                          onClick={() => setView("List")}
                          className="px-1 text-[9px] text-gray-500 hover:text-white sm:text-[11px]"
                        >
                          +{dayItems.length - 2} more
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {view === "Week" && (
          <div className="grid grid-cols-1 divide-y divide-white/[0.07] sm:grid-cols-2 lg:grid-cols-7 lg:divide-x lg:divide-y-0">
            {visibleDates.map((date) => {
              const key = dateKey(date);
              const dayItems = getItemsForDate(date);
              return (
                <div key={key} className="min-h-40 p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">
                        {weekDays[date.getDay()]}
                      </p>
                      <p className="mt-1 text-lg font-bold">{date.getDate()}</p>
                    </div>
                    <button
                      onClick={() => openCreate(key)}
                      className="rounded-lg border border-white/10 p-2 text-gray-400 hover:bg-white/5"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {dayItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className={`w-full rounded-lg border p-2 text-left ${statusClasses[item.status]}`}
                      >
                        <p className="text-[10px] opacity-80">{item.time}</p>
                        <p className="mt-1 text-xs font-semibold">
                          {item.title}
                        </p>
                      </button>
                    ))}
                    {dayItems.length === 0 && (
                      <p className="text-xs text-gray-600">
                        No content planned
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {view === "List" && (
          <div className="space-y-3 p-3 sm:p-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#0F121C] p-3 sm:flex-row sm:items-center"
              >
                {item.thumbnail ? (
                  <img
                    src={item.thumbnail}
                    alt=""
                    className="h-28 w-full rounded-lg object-cover sm:h-16 sm:w-28"
                  />
                ) : (
                  <div className="flex h-20 w-full items-center justify-center rounded-lg bg-white/5 sm:h-16 sm:w-28">
                    <Video className="text-gray-500" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{item.title}</p>
                  <p className="mt-1 truncate text-xs text-gray-500">
                    {item.videoTitle || item.description}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                    <CalendarDays size={13} />
                    {item.date} <Clock3 size={13} />
                    {item.time}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs ${statusClasses[item.status]}`}
                  >
                    {item.status}
                  </span>
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="rounded-lg border border-white/10 p-2 text-gray-400 hover:bg-white/5"
                  >
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            ))}
            {filteredItems.length === 0 && (
              <p className="py-12 text-center text-sm text-gray-500">
                No content matches your filters.
              </p>
            )}
          </div>
        )}
      </section>

      {/* CREATE / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5">
          <div className="flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141722] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 p-4 sm:p-5">
              <div>
                <h2 className="text-lg font-bold">
                  {editingId === null
                    ? "Schedule Content"
                    : "Edit Calendar Item"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Set the content details and planned publishing time.
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-gray-400 hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 overflow-y-auto p-4 sm:p-5"
            >
              {error && (
                <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              )}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Content Title *
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Enter content title"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Add a short description..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Publish Date *
                  </label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-200 outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Publish Time
                  </label>
                  <input
                    type="time"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-gray-200 outline-none focus:border-violet-500"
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
                    {categories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as ContentStatus,
                      })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Video Title (optional)
                </label>
                <input
                  value={form.videoTitle}
                  onChange={(e) =>
                    setForm({ ...form, videoTitle: e.target.value })
                  }
                  placeholder="Link this calendar item to a video title"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Thumbnail URL (optional)
                </label>
                <input
                  value={form.thumbnail}
                  onChange={(e) =>
                    setForm({ ...form, thumbnail: e.target.value })
                  }
                  placeholder="https://example.com/thumbnail.jpg"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>
              <div className="flex flex-col-reverse justify-end gap-3 border-t border-white/10 pt-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm text-gray-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-6 py-3 text-sm font-semibold"
                >
                  {editingId === null ? "Save Schedule" : "Update Schedule"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ITEM DETAILS */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#141722] shadow-2xl">
            {selectedItem.thumbnail && (
              <img
                src={selectedItem.thumbnail}
                alt=""
                className="h-44 w-full object-cover"
              />
            )}
            <div className="space-y-4 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">{selectedItem.title}</h2>
                  <p className="mt-1 text-sm text-gray-400">
                    {selectedItem.videoTitle || selectedItem.description}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close details"
                  className="rounded-lg p-2 text-gray-400 hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-full border px-3 py-1.5 text-xs ${statusClasses[selectedItem.status]}`}
                >
                  {selectedItem.status}
                </span>
                <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                  {selectedItem.category}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#0B0D14] p-3">
                  <p className="text-xs text-gray-500">Publish date</p>
                  <p className="mt-1 text-sm font-medium">
                    {selectedItem.date}
                  </p>
                </div>
                <div className="rounded-xl bg-[#0B0D14] p-3">
                  <p className="text-xs text-gray-500">Publish time</p>
                  <p className="mt-1 text-sm font-medium">
                    {selectedItem.time}
                  </p>
                </div>
              </div>
              <div className="flex flex-col-reverse gap-2 border-t border-white/10 pt-4 sm:flex-row sm:justify-between">
                <button
                  onClick={() => deleteItem(selectedItem.id)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 size={15} /> Delete
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      openEdit(selectedItem);
                      setSelectedItem(null);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 sm:flex-none"
                  >
                    <Pencil size={15} /> Edit
                  </button>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
