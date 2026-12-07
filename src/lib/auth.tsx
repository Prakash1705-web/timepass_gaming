
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { tenants, type Role, type Tenant } from "../mock/data";

interface Ctx {
  role: Role | null;
  tenant: Tenant;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  switchTenant: (id: string) => void;
  tenants: Tenant[];
}

const C = createContext<Ctx | null>(null);

export const useAuth = () => {
  const context = useContext(C);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(() => {
    const savedRole = localStorage.getItem("userRole");

    return savedRole === "super_admin" ||
      savedRole === "channel_admin"
      ? savedRole
      : null;
  });

  const [tenant, setTenant] = useState<Tenant>(() => {
    const savedTenantId = localStorage.getItem("tenantId");

    return (
      tenants.find((t) => t.id === savedTenantId) ??
      tenants[0]
    );
  });

  const isAuthenticated = role !== null;

  // Apply tenant theme
  useEffect(() => {
    const s = document.documentElement.style;

    s.setProperty("--tenant-primary", tenant.primary);
    s.setProperty("--tenant-secondary", tenant.secondary);
    s.setProperty("--tenant-background", tenant.background);
    s.setProperty("--tenant-sidebar", tenant.sidebar);
  }, [tenant]);

  // Login
  const login = async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 900));

    if (!email || !password) {
      throw new Error("Please enter your email and password.");
    }

    // Existing mock authentication
    const userRole: Role = email
      .toLowerCase()
      .startsWith("admin@platform")
      ? "super_admin"
      : "channel_admin";

    localStorage.setItem("userRole", userRole);

    setRole(userRole);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("tenantId");

    setRole(null);
    setTenant(tenants[0]);
  };

  // Switch tenant
  const switchTenant = (id: string) => {
    const selectedTenant = tenants.find((t) => t.id === id);

    if (selectedTenant) {
      setTenant(selectedTenant);
      localStorage.setItem("tenantId", selectedTenant.id);
    }
  };

  return (
    <C.Provider
      value={{
        role,
        tenant,
        isAuthenticated,
        login,
        logout,
        switchTenant,
        tenants,
      }}
    >
      {children}
    </C.Provider>
  );
}
