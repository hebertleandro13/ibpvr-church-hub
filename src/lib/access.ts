import type { AppUser } from "@/types";

/** Why a person cannot enter the panel. */
export type AccessBlock = "sem-perfil" | "inativo";

export interface ProfileRow {
  full_name: string;
  system_role: string;
  active: boolean;
}

export type AccessDecision = { allowed: true; user: AppUser } | { allowed: false; reason: AccessBlock };

export const BLOCK_MESSAGES: Record<AccessBlock, string> = {
  "sem-perfil":
    "Sua conta ainda não tem um perfil cadastrado no sistema. Procure a administração da igreja.",
  inativo: "Seu perfil está inativo. Procure a administração da igreja para reativar o acesso.",
};

export function isAccessBlock(value: unknown): value is AccessBlock {
  return value === "sem-perfil" || value === "inativo";
}

/**
 * The access rule: a signed-in person enters the panel only when their profile
 * exists and is active. The role always comes from the profile, never from input.
 */
export function decideAccess(
  account: { id: string; email: string },
  profile: ProfileRow | null,
): AccessDecision {
  if (!profile) return { allowed: false, reason: "sem-perfil" };
  if (profile.active !== true) return { allowed: false, reason: "inativo" };
  return {
    allowed: true,
    user: {
      id: account.id,
      name: profile.full_name.trim() || account.email,
      email: account.email,
      role: profile.system_role,
    },
  };
}
