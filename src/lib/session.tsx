import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { AppUser } from "@/types";

// Placeholder session carried over from the original app: the signed-in user lives
// in memory only, so a page reload returns to the login screen.
const SESSION_KEY = "ibpvr-session";

// Used by /dashboard-preview, which shows the panel without going through login.
export const PREVIEW_USER: AppUser = {
  name: "Visualização",
  email: "preview@ibpvr.local",
  role: "Visualização",
};

interface SessionValue {
  user: AppUser | null;
  login: (user: AppUser) => void;
  logout: () => void;
}

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);

  const login = useCallback((next: AppUser) => {
    sessionStorage.setItem(SESSION_KEY, "active");
    setUser(next);
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used inside SessionProvider");
  return ctx;
}
