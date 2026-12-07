
import { lazy, Suspense, type ReactNode } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import AppShell from "../layouts/AppShell";
import { useAuth } from "../lib/auth";
import ComingSoon from "../pages/ComingSoon";
import SettingsTab from "../pages/Settings/Setting_Tab";
import Videos from "../pages/Videos";
import LoadingSpinner from "../components/Loading"
import Playlists from "../pages/Playlist";
import ContentCalendar from "../pages/Content_Calender";
import Analytics from "../pages/analytics";
import Branding from "../pages/Branding_default";

const Login = lazy(() => import("../pages/Login"));
const Channel = lazy(() => import("../pages/ChannelDashboard"));
const Super = lazy(() => import("../pages/SuperAdminOverview"));

function Guard({ children }: { children: ReactNode }) {
  const { role } = useAuth();
  const l = useLocation();

  return role ? (
    <>{children}</>
  ) : (
    <Navigate to="/login" state={{ from: l }} replace />
  );
}

function Home() {
  const { role } = useAuth();

  return role === "super_admin" ? <Super /> : <Channel />;
}

export default function AppRoutes() {
  return (
    <Suspense
      fallback={
        <LoadingSpinner message="Preparing your PRO GAMER workspace..." />
      }
    >
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          element={
            <Guard>
              <AppShell />
            </Guard>
          }
        >
          <Route index element={<Home />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/playlists" element={<Playlists />} />
          <Route path="/calendar" element={<ContentCalendar />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/branding-default" element={<Branding />} />
          <Route path="settings" element={<SettingsTab />} />

          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
