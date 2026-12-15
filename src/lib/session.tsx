import { lovable } from "@/integrations/lovable-client";
import type { AppUser } from "@/types";

// The app's language, passed to the hosted sign-in and account pages.
const LOCALE = "pt-BR";
const HOME = "/dashboard";
const LOGIN = "/";

function nameFromEmail(email: string) {
  return (email.split("@")[0] ?? "")
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

/** The signed-in person, or null when signed out. */
export function useSession(): { user: AppUser | null; isPending: boolean } {
  const { data, isPending } = lovable.auth.useSession();
  const account = data?.user;
  if (!account) return { user: null, isPending };
  const email = account.email ?? "";
  const name = account.name?.trim() || nameFromEmail(email) || "Usuário";
  return { user: { name, email }, isPending };
}

// Call these straight from a click handler, before awaiting anything else,
// so the browser allows the sign-in window to open.
export const signIn = () =>
  lovable.auth.signIn({ callbackURL: HOME, errorCallbackURL: LOGIN, locale: LOCALE });

export const signUp = () =>
  lovable.auth.signUp({ callbackURL: HOME, errorCallbackURL: LOGIN, locale: LOCALE });

export const signOut = () => lovable.auth.signOut({ callbackURL: LOGIN });

export const openAccount = () => lovable.auth.openAccount({ locale: LOCALE });
