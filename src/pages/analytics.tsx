
import { useState } from "react";
import {
  Users,
  Eye,
  Play,
  Clock,
  TrendingUp,
  TrendingDown,
  Monitor,
  Smartphone,
  Tablet,
  Globe,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  Video,
  PieChart,
  BarChart3,
} from "lucide-react";

const analyticsData = {
  overview: [
    {
      title: "Total Visitors",
      value: "24,850",
      change: "+18.6%",
      positive: true,
      icon: Users,
    },
    {
      title: "Page Views",
      value: "68,420",
      change: "+12.4%",
      positive: true,
      icon: Eye,
    },
    {
      title: "Video Views",
      value: "42,680",
      change: "+24.8%",
      positive: true,
      icon: Play,
    },
    {
      title: "Avg. Session Duration",
      value: "04:32",
      change: "-2.1%",
      positive: false,
      icon: Clock,
    },
  ],

  traffic: [
    { day: "Mon", visitors: 1200, views: 2400 },
    { day: "Tue", visitors: 1800, views: 3200 },
    { day: "Wed", visitors: 1500, views: 2900 },
    { day: "Thu", visitors: 2400, views: 4100 },
    { day: "Fri", visitors: 2100, views: 3800 },
    { day: "Sat", visitors: 3200, views: 5200 },
    { day: "Sun", visitors: 2800, views: 4700 },
  ],

  topVideos: [
    {
      title: "GTA 6 Gameplay First Look",
      category: "Action",
      views: "12,450",
      watchTime: "1,240 hrs",
      percentage: 92,
    },
    {
      title: "Free Fire Best Headshots",
      category: "Battle Royale",
      views: "9,820",
      watchTime: "980 hrs",
      percentage: 78,
    },
    {
      title: "Minecraft Survival Series",
      category: "Adventure",
      views: "7,640",
      watchTime: "760 hrs",
      percentage: 65,
    },
    {
      title: "BGMI Pro Tips and Tricks",
      category: "Battle Royale",
      views: "5,280",
      watchTime: "540 hrs",
      percentage: 48,
    },
  ],

  sources: [
    { name: "Direct", value: 42, color: "bg-orange-500" },
    { name: "YouTube", value: 28, color: "bg-red-500" },
    { name: "Google", value: 18, color: "bg-blue-500" },
    { name: "Social Media", value: 12, color: "bg-purple-500" },
  ],

  devices: [
    { name: "Desktop", value: 52, icon: Monitor },
    { name: "Mobile", value: 38, icon: Smartphone },
    { name: "Tablet", value: 10, icon: Tablet },
  ],
};

export default function Analytics() {
  const [period, setPeriod] = useState("7 Days");
  const [trafficView, setTrafficView] = useState<"bar" | "pie">("bar");

  const maxVisitors = Math.max(
    ...analyticsData.traffic.map((item) => item.visitors)
  );

  return (
    <div className="min-h-screen space-y-6   text-white md:p-2">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">Analytics</h1>
            <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs text-orange-400">
              Sample Data
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-400">
            Understand your public website performance and audience.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays size={17} className="text-gray-400" />
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#1b1c1f] px-4 py-2 text-sm outline-none"
          >
            <option>7 Days</option>
            <option>30 Days</option>
            <option>90 Days</option>
            <option>12 Months</option>
          </select>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsData.overview.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{item.title}</p>
                <div className="rounded-lg bg-orange-500/10 p-2">
                  <Icon size={19} className="text-orange-400" />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold">{item.value}</h2>

              <div className="mt-3 flex items-center gap-1 text-xs">
                {item.positive ? (
                  <TrendingUp size={14} className="text-green-400" />
                ) : (
                  <TrendingDown size={14} className="text-red-400" />
                )}
                <span
                  className={
                    item.positive ? "text-green-400" : "text-red-400"
                  }
                >
                  {item.change}
                </span>
                <span className="text-gray-500">vs previous period</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Traffic Chart */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        
    <div className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5 xl:col-span-2">
    {/* Header */}
    <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
        <h2 className="font-semibold">Website Traffic</h2>
        <p className="mt-1 text-xs text-gray-500">
            Visitors and page views over time
        </p>
        </div>

        {/* Chart Toggle */}
        <div className="flex items-center rounded-lg border border-white/10 bg-[#111214] p-1">
        <button
            onClick={() => setTrafficView("bar")}
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs transition ${
            trafficView === "bar"
                ? "bg-orange-500 text-white"
                : "text-gray-400 hover:text-white"
            }`}
        >
            <BarChart3 size={15} />
            Bar
        </button>

        <button
            onClick={() => setTrafficView("pie")}
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs transition ${
            trafficView === "pie"
                ? "bg-orange-500 text-white"
                : "text-gray-400 hover:text-white"
            }`}
        >
            <PieChart size={15} />
            Pie
        </button>
        </div>
    </div>

    {/* Legend */}
    <div className="mt-6 flex flex-wrap gap-5 text-xs">
        <span className="flex items-center gap-2 text-gray-400">
        <span className="h-2 w-2 rounded-full bg-orange-500" />
        Visitors
        </span>
        <span className="flex items-center gap-2 text-gray-400">
        <span className="h-2 w-2 rounded-full bg-blue-500" />
        Page views
        </span>
    </div>

    {/* Bar Chart */}
    {trafficView === "bar" && (
        <div className="mt-8 space-y-5">
        {analyticsData.traffic.map((item) => (
            <div
            key={item.day}
            className="grid grid-cols-[35px_1fr] items-center gap-3"
            >
            <span className="text-xs text-gray-500">{item.day}</span>

            <div className="space-y-2">
                <div className="h-3 overflow-hidden rounded-full bg-white/5">
                <div
                    className="h-full rounded-full bg-orange-500 transition-all"
                    style={{
                    width: `${(item.visitors / maxVisitors) * 100}%`,
                    }}
                />
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-white/5">
                <div
                    className="h-full rounded-full bg-blue-500 transition-all"
                    style={{
                    width: `${(item.views / 6000) * 100}%`,
                    }}
                />
                </div>
            </div>
            </div>
        ))}
        </div>
    )}

    {/* Pie Chart */}
    {trafficView === "pie" && (
        <div className="flex flex-col items-center justify-center gap-8 py-8 sm:flex-row">
        {/*
            SVG pie segments use the weekly visitor total.
            Each segment represents one day's share.
        */}
        <div className="relative h-52 w-52 shrink-0">
            <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
            {(() => {
                const total = analyticsData.traffic.reduce(
                (sum, item) => sum + item.visitors,
                0
                );

                const colors = [
                "#f97316",
                "#3b82f6",
                "#a855f7",
                "#22c55e",
                "#eab308",
                "#ef4444",
                "#06b6d4",
                ];

                let offset = 0;

                return analyticsData.traffic.map((item, index) => {
                const percentage = (item.visitors / total) * 100;
                const dash = (percentage / 100) * 502.65;
                const currentOffset = offset;
                offset += dash;

                return (
                    <circle
                    key={item.day}
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke={colors[index]}
                    strokeWidth="28"
                    strokeDasharray={`${dash} ${502.65 - dash}`}
                    strokeDashoffset={-currentOffset}
                    className="transition-all duration-500"
                    />
                );
                });
            })()}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold">
                {analyticsData.traffic
                .reduce((sum, item) => sum + item.visitors, 0)
                .toLocaleString()}
            </span>
            <span className="mt-1 text-xs text-gray-500">
                Total Visitors
            </span>
            </div>
        </div>

        {/* Pie Chart Legend */}
        <div className="w-full space-y-3">
            {(() => {
            const total = analyticsData.traffic.reduce(
                (sum, item) => sum + item.visitors,
                0
            );

            const colors = [
                "#f97316",
                "#3b82f6",
                "#a855f7",
                "#22c55e",
                "#eab308",
                "#ef4444",
                "#06b6d4",
            ];

            return analyticsData.traffic.map((item, index) => (
                <div
                key={item.day}
                className="flex items-center justify-between gap-4 text-sm"
                >
                <div className="flex items-center gap-2">
                    <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: colors[index] }}
                    />
                    <span className="text-gray-400">{item.day}</span>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-gray-300">
                    {item.visitors.toLocaleString()}
                    </span>
                    <span className="w-12 text-right text-xs text-gray-500">
                    {((item.visitors / total) * 100).toFixed(1)}%
                    </span>
                </div>
                </div>
            ));
            })()}
        </div>
        </div>
    )}

    <p className="mt-5 text-xs text-gray-500">
        Preview visualization using sample weekly figures.
    </p>
    </div>


        {/* Traffic Sources */}
        <div className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5">
          <h2 className="font-semibold">Traffic Sources</h2>
          <p className="mt-1 text-xs text-gray-500">
            Where your visitors come from
          </p>

          <div className="mt-7 space-y-6">
            {analyticsData.sources.map((source) => (
              <div key={source.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-300">{source.name}</span>
                  <span className="font-medium">{source.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className={`h-full rounded-full ${source.color}`}
                    style={{ width: `${source.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Videos and Devices */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        <div className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Top Performing Videos</h2>
              <p className="mt-1 text-xs text-gray-500">
                Most viewed videos on your website
              </p>
            </div>
            <Video size={20} className="text-orange-400" />
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs text-gray-500">
                  <th className="pb-3 font-medium">Video</th>
                  <th className="pb-3 font-medium">Views</th>
                  <th className="pb-3 font-medium">Watch Time</th>
                  <th className="pb-3 font-medium">Performance</th>
                </tr>
              </thead>

              <tbody>
                {analyticsData.topVideos.map((video) => (
                  <tr
                    key={video.title}
                    className="border-b border-white/[0.05]"
                  >
                    <td className="py-4 pr-4">
                      <p className="font-medium text-gray-200">
                        {video.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {video.category}
                      </p>
                    </td>

                    <td className="py-4 text-gray-300">{video.views}</td>
                    <td className="py-4 text-gray-300">{video.watchTime}</td>

                    <td className="py-4">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-orange-500"
                          style={{ width: `${video.percentage}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Device Breakdown */}
        <div className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5">
          <h2 className="font-semibold">Devices</h2>
          <p className="mt-1 text-xs text-gray-500">
            Visitor device distribution
          </p>

          <div className="mt-7 space-y-6">
            {analyticsData.devices.map((device) => {
              const Icon = device.icon;

              return (
                <div key={device.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Icon size={17} className="text-orange-400" />
                      {device.name}
                    </div>
                    <span className="text-sm font-semibold">
                      {device.value}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-orange-500"
                      style={{ width: `${device.value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Information */}
      <div className="flex items-start gap-3 rounded-xl border border-orange-500/20 bg-orange-500/[0.06] p-4">
        <Globe size={19} className="mt-0.5 shrink-0 text-orange-400" />
        <div>
          <p className="text-sm font-medium text-orange-300">
            Analytics Preview Mode
          </p>
          <p className="mt-1 text-xs leading-5 text-gray-400">
            These figures are sample data for UI development. Connect your
            public website's analytics tracking and backend API to display
            actual visitor, page view, video view and audience data.
          </p>
        </div>
      </div>

    </div>
  );
}
