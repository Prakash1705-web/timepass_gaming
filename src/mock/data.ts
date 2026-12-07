// MOCK DATA ONLY: replaced by services calling lib/api.ts in Phase 7. Never shown as real YouTube metrics.
export type Role = "super_admin" | "channel_admin" | "editor";
export interface Tenant {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  sidebar: string;
}
export const tenants: Tenant[] = [
  // {
  //   id: "t1",
  //   name: "TIMEPASS GAMING",
  //   primary: "#8B5CF6",
  //   secondary: "#06B6D4",
  //   background: "#090B14",
  //   sidebar: "#0D1020",
  // },
  {
    id: "t2",
    name: "PRO GAMER",
    primary: "#EF4444",
    secondary: "#F59E0B",
    background: "#111111",
    sidebar: "#171717",
  },
  // {
  //   id: "t3",
  //   name: "GAMING WORLD",
  //   primary: "#22C55E",
  //   secondary: "#06B6D4",
  //   background: "#08120F",
  //   sidebar: "#0B1A15",
  // },
];
export const kpis = [
  {
    key: "videos",
    label: "Total videos",
    value: 148,
    delta: 6.2,
    icon: "pi-video",
  },
  {
    key: "views",
    label: "Total views",
    value: 2418300,
    delta: 12.4,
    icon: "pi-eye",
  },
  {
    key: "subs",
    label: "Subscribers",
    value: 184200,
    delta: 4.8,
    icon: "pi-users",
  },
  {
    key: "likes",
    label: "Total likes",
    value: 96400,
    delta: 9.1,
    icon: "pi-heart",
  },
  {
    key: "watch",
    label: "Watch time (hrs)",
    value: 41250,
    delta: -2.3,
    icon: "pi-clock",
  },
  {
    key: "eng",
    label: "Engagement rate (%)",
    value: 7.4,
    delta: 1.1,
    icon: "pi-bolt",
  },
];
export const viewsSeries = Array.from({ length: 30 }, (_, i) => ({
  d: `D${i + 1}`,
  views: 40000 + Math.round(Math.sin(i / 3) * 9000 + i * 1400),
  subs: 300 + Math.round(Math.cos(i / 4) * 90 + i * 8),
}));
export const topVideos = [
  { title: "Elden Ring DLC: No-hit boss rush", views: 412000 },
  { title: "Top 10 hidden indie gems 2026", views: 287000 },
  { title: "Ranked grind to Radiant (Ep. 14)", views: 196500 },
  { title: "Setup tour: $3k streaming desk", views: 141200 },
];
export const engagement = [
  { name: "Likes", value: 58 },
  { name: "Comments", value: 17 },
  { name: "Shares", value: 12 },
  { name: "Saves", value: 13 },
];
export const upcoming = [
  { title: "Patch 14.2 reaction", when: "Tue 10:00", status: "Scheduled" },
  { title: "Co-op horror night", when: "Thu 18:30", status: "Scheduled" },
  { title: "Controller mod guide", when: "Sat 12:00", status: "Draft" },
];
