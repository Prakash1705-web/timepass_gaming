import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { useProfile } from "../context/ProfileContext";
import { ChevronDown, LogOut, UserRound, X } from "lucide-react";

const channelNav = [
  ["Dashboard", "pi-home", "/"],
  ["Videos", "pi-video", "/videos"],
  // ["Thumbnails", "pi-image", "/thumbnails"],
  ["Playlists", "pi-list", "/playlists"],
  ["Content Calendar", "pi-calendar", "/calendar"],
  ["Analytics", "pi-chart-line", "/analytics"],
  // ["Social Media", "pi-share-alt", "/social"],
  // ["Team Management", "pi-users", "/team"],
  // ["Brand Customization", "pi-palette", "/branding-default"],
  ["Settings", "pi-cog", "/settings"],
];
const adminNav = [
  ["Overview", "pi-home", "/"],
  ["Tenants", "pi-building", "/tenants"],
  ["Users", "pi-users", "/users"],
  ["Subscriptions", "pi-credit-card", "/subscriptions"],
  ["Plans", "pi-tags", "/plans"],
  ["Reports", "pi-chart-bar", "/reports"],
  ["Activity Logs", "pi-history", "/logs"],
  ["Settings", "pi-cog", "/settings"],
];

interface SidebarProps {
  onClose: () => void;
}

function Side({
  narrow,
  onNav,
  onClose,
}: {
  narrow: boolean;
  onNav: () => void;
  onClose: () => void;
}) {
  const { role, tenant, logout } = useAuth();
  const nav = useNavigate();
  const items = role === "super_admin" ? adminNav : channelNav;
  return (
 <div
  className="flex h-full  w-67 flex-col p-3 lg:w-full"
  style={{ background: "var(--tenant-sidebar)" }}
>
  {/* Sidebar Header */}
  <div className="mb-6 flex items-center justify-between px-2 pt-2">
    <div className="flex min-w-0 items-center gap-2">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl grad-bg">
        <i className="pi pi-play text-white" />
      </span>

      {!narrow && (
        <span className="truncate font-display font-semibold">
          {role === "super_admin" ? "GameCreator Hub" : tenant.name}
        </span>
      )}
    </div>

    {/* Mobile Close Button */}
    <button
      onClick={onClose}
      className="flex size-9 shrink-0 items-center justify-center rounded-lg text-white transition hover:bg-white/10 md:hidden"
      aria-label="Close sidebar"
    >
      <X size={21} />
    </button>
  </div>

  {/* Navigation */}
  <nav className="flex-1 space-y-1 overflow-y-auto">
    {items.map(([l, i, to]) => (
      <NavLink
        key={to}
        to={to}
        end={to === "/"}
        onClick={onNav}
        title={l}
        className={({ isActive }) =>
          `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
            isActive
              ? "grad-bg text-white shadow-[0_0_18px_color-mix(in_srgb,var(--tenant-primary)_55%,transparent)]"
              : "text-mute hover:bg-white/5 hover:text-white"
          }`
        }
      >
        <i className={`pi ${i} transition-transform group-hover:scale-110`} />

        {!narrow && (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {l}
          </motion.span>
        )}
      </NavLink>
    ))}
  </nav>

  {/* Sign Out */}
  <button
    onClick={() => {
      logout();
      nav("/login");
    }}
    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-mute hover:bg-white/5"
  >
    <i className="pi pi-sign-out" />
    {!narrow && "Sign out"}
  </button>
</div>
  );
}
export default function AppShell({
  narrow,
  onNav,
  onClose,
}: {
  narrow: boolean;
  onNav: () => void;
  onClose: () => void;
}) {
  const { role, tenant, tenants, switchTenant , logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const loc = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);

const navigate = useNavigate();



const handleLogout = () => {
  setProfileOpen(false);
  logout();
  navigate("/login", { replace: true });
};

   const { avatarUrl } = useProfile();
  return (
    <div className="relative flex h-full overflow-hidden bg-grid">
      <motion.aside
        initial={{ x: -260 }}
        animate={{ x: 0, width: collapsed ? 76 : 250 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="hidden shrink-0 border-r border-white/5 lg:block"
      >
      <Side
        narrow={collapsed}
        onNav={() => {}}
        onClose={() => {}}
      />
      </motion.aside>
      <AnimatePresence>
        {mobile && (
          <>
            <motion.div
              key="o"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobile(false)}
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            />
            <motion.aside
              key="s"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-64 lg:hidden"
            >
            <Side
                narrow={false}
                onNav={() => setMobile(false)}
                onClose={() => setMobile(false)}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      <div className="flex min-w-0 flex-1 flex-col">
        <motion.header
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-3 border-b border-white/5 px-4 py-3"
        >
          <button
            aria-label="Toggle sidebar"
            onClick={() =>
              window.innerWidth < 1024
                ? setMobile(true)
                : setCollapsed((c) => !c)
            }
            className="grid size-10 place-items-center rounded-xl hover:bg-white/5"
          >
            <i className="pi pi-bars" />
          </button>
          <div className="glass hidden max-w-md flex-1 items-center gap-2 rounded-xl px-3 py-2 sm:flex">
            <i className="pi pi-search text-mute text-sm" />
            <input
              aria-label="Search"
              placeholder="Search videos, thumbnails, people"
              className="w-full bg-transparent text-sm outline-none placeholder:text-mute"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            {/* {role !== "super_admin" && (
              <select
                aria-label="Switch channel"
                value={tenant.id}
                onChange={(e) => switchTenant(e.target.value)}
                className="glass max-w-36 rounded-xl bg-transparent px-2 py-2 text-sm"
              >
                {tenants.map((t) => (
                  <option key={t.id} value={t.id} className="bg-[#111522]">
                    {t.name}
                  </option>
                ))}
              </select>
            )} */}
            <button
              aria-label="Notifications"
              className="relative grid size-10 place-items-center rounded-xl hover:bg-white/5"
            >
              <i className="pi pi-bell" />
              <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-bad" />
            </button>
            {/* <button className="btn-neon hidden items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium sm:flex">
              <i className="pi pi-plus text-xs" />
              Quick create
            </button> */}
           
            <div className="relative">

  {/* Profile Button */}
  <button
    type="button"
    onClick={() => setProfileOpen((prev) => !prev)}
    className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-white/5"
    aria-expanded={profileOpen}
    aria-label="Open profile menu"
  >
    <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-orange-500/40 bg-[#252832]">
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt="Profile"
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="text-sm font-semibold text-white">
          {role === "super_admin" ? "SA" : tenant.name[0]}
        </span>
      )}
    </div>

    <ChevronDown
      size={16}
      className={`text-gray-400 transition-transform duration-200 ${
        profileOpen ? "rotate-180" : ""
      }`}
    />
  </button>

  {/* Dropdown */}
  <AnimatePresence>
    {profileOpen && (
      <motion.div
        initial={{ opacity: 0, y: -8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.96 }}
        transition={{ duration: 0.18 }}
        className="absolute right-0 top-full z-[100] mt-3 w-56 overflow-hidden rounded-xl border border-white/10 bg-[#191A20] shadow-2xl"
      >

        {/* Account */}
       <button
          type="button"
          onClick={() => {
            setProfileOpen(false);
            navigate("/settings", {
              state: { activeTab: "profile" },
            });
          }}
          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
        >
          <UserRound size={17} className="text-orange-400" />
          <span>Account</span>
        </button>

        <div className="border-t border-white/10" />

        {/* Sign Out */}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-400 transition hover:bg-red-500/10"
        >
          <LogOut size={17} />
          <span>Sign Out</span>
        </button>

      </motion.div>
    )}
  </AnimatePresence>
</div>

          </div>
        </motion.header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={loc.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
