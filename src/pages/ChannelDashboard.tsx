
import { useId } from "react";
import { motion } from "framer-motion";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import KpiCard from "../components/KpiCard";

import {
  engagement,
  kpis,
  topVideos,
  upcoming,
  viewsSeries,
} from "../mock/data";

import type { ReactNode } from "react";

// Tooltip styling
const tip = {
  contentStyle: {
    background: "#111522",
    border: "1px solid rgba(255,255,255,.1)",
    borderRadius: 12,
    color: "#fff",
    fontSize: 12,
  },
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

// Reusable Panel
const Panel = ({
  title,
  children,
  cls = "",
}: {
  title: string;
  children: ReactNode;
  cls?: string;
}) => (
  <motion.section
    variants={itemVariants}
    className={`glass min-w-0 w-full overflow-hidden rounded-2xl p-3 sm:p-4 ${cls}`}
  >
    <h2 className="mb-4 text-sm font-semibold text-white sm:text-base">
      {title}
    </h2>

    {children}
  </motion.section>
);

export default function ChannelDashboard() {
  const colors = [
    "#8B5CF6",
    "#06B6D4",
    "#A78BFA",
    "#F59E0B",
  ];

  const gradientId = useId().replace(/:/g, "");

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full min-w-0 space-y-4 overflow-hidden pb-6 sm:space-y-6"
    >

      {/* Dashboard Header */}
      <motion.div
        variants={itemVariants}
        className="min-w-0"
      >
        <h1 className="text-xl font-bold text-white sm:text-2xl">
          Dashboard
        </h1>

        <p className="mt-1 text-xs leading-relaxed text-warn sm:text-sm">
          Sample data. Connect YouTube in Settings to see real channel metrics.
        </p>
      </motion.div>

      {/* KPI Cards */}
     <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        {kpis.map(({ key, ...k }) => (
          <motion.div 
            key={key}
            variants={itemVariants}
            className="min-w-0"
          >
            <KpiCard
              {...k}
              spark={viewsSeries
                .slice(-12)
                .map((p) => ({ v: p.views }))}
            />
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-3">

        {/* Views Over Time */}
        <Panel
          title="Views over time"
          cls="lg:col-span-2"
        >
          <div className="h-52 w-full min-w-0 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={viewsSeries}
                margin={{
                  top: 5,
                  right: 8,
                  left: -15,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient
                    id={gradientId}
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="var(--tenant-primary)"
                      stopOpacity={0.5}
                    />

                    <stop
                      offset="100%"
                      stopColor="var(--tenant-primary)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="rgba(255,255,255,.05)"
                  vertical={false}
                />

                <XAxis
                  dataKey="d"
                  stroke="#94A3B8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  minTickGap={20}
                />

                <YAxis
                  stroke="#94A3B8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  width={42}
                />

                <Tooltip {...tip} />

                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="var(--tenant-primary)"
                  fill={`url(#${gradientId})`}
                  strokeWidth={2}
                  activeDot={{
                    r: 5,
                    fill: "var(--tenant-primary)",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Engagement */}
        <Panel title="Engagement">
          <div className="flex h-52 w-full min-w-0 items-center justify-center sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={engagement}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="48%"
                  outerRadius="72%"
                  paddingAngle={3}
                >
                  {engagement.map((_, i) => (
                    <Cell
                      key={i}
                      fill={colors[i % colors.length]}
                    />
                  ))}
                </Pie>

                <Tooltip {...tip} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Top Videos */}
        <Panel title="Top videos">
          <div className="h-56 w-full min-w-0 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topVideos}
                layout="vertical"
                margin={{
                  top: 5,
                  right: 8,
                  left: 0,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  stroke="rgba(255,255,255,.05)"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  hide
                />

                <YAxis
                  type="category"
                  dataKey="title"
                  width={90}
                  stroke="#94A3B8"
                  fontSize={9}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(s: string) =>
                    s.length > 14
                      ? `${s.slice(0, 14)}...`
                      : s
                  }
                />

                <Tooltip {...tip} />

                <Bar
                  dataKey="views"
                  fill="var(--tenant-secondary)"
                  radius={[0, 6, 6, 0]}
                  barSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Upcoming Content */}
        <Panel
          title="Upcoming content"
          cls="lg:col-span-2"
        >
          <ul className="divide-y divide-white/5">
            {upcoming.map((u) => (
              <li
                key={u.title}
                className="flex min-w-0 flex-wrap items-center justify-between gap-3 py-3 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="break-words text-xs font-medium text-gray-200 sm:text-sm">
                    {u.title}
                  </p>

                  <p className="mt-1 text-xs text-mute">
                    {u.when}
                  </p>
                </div>

                <span
                  className={`
                    shrink-0 rounded-full px-3 py-1 text-xs font-medium
                    ${
                      u.status === "Draft"
                        ? "bg-warn/15 text-warn"
                        : "bg-ok/15 text-ok"
                    }
                  `}
                >
                  {u.status}
                </span>
              </li>
            ))}
          </ul>
        </Panel>

      </div>
    </motion.div>
  );
}
