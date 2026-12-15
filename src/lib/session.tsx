import { getRouteApi } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { decideAccess, type AccessBlock } from "@/lib/access";
import type { AppUser } from "@/types";

export type Access =
  | { status: "signed-out" }
  | { status: "blocked"; reason: AccessBlock }
  | { status: "error" }
  | { status: "ok"; user: AppUser };

/**
 * Reads the saved sign-in and the matching profile (looked up by the
 * authenticated user's id). Runs in the browser only.
 */
export async function loadAccess(): Promise<Access> {
  const { data, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) return { status: "error" };
  const account = data.session?.user;
  if (!account) return { status: "signed-out" };

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("full_name, system_role, active")
    .eq("id", account.id)
    .maybeSingle();
  if (error) return { status: "error" };

  const decision = decideAccess({ id: account.id, email: account.email ?? "" }, profile);
  return decision.allowed
    ? { status: "ok", user: decision.user }
    : { status: "blocked", reason: decision.reason };
}

/** Signs in with e-mail and password. Resolves false when the credentials are refused. */
export async function signIn(email: string, password: string): Promise<boolean> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return !error;
}

/** Ends the sign-in on this device. Resolves false when it could not be ended. */
export async function signOut(): Promise<boolean> {
  const { error } = await supabase.auth.signOut({ scope: "local" });
  return !error;
}

/** Calls back when the person signs out here or in another tab, or the sign-in expires. */
export function onSignedOut(callback: () => void): () => void {
  const { data } = supabase.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") callback();
  });
  return () => data.subscription.unsubscribe();
}

const appRoute = getRouteApi("/_app");

/** The signed-in person with an active profile. Only for screens inside the panel. */
export function useCurrentUser(): AppUser {
  return appRoute.useRouteContext().user;
}

export function roleLabel(role: string): string {
  return role === "admin" ? "Administrador" : "Usuário";
}
