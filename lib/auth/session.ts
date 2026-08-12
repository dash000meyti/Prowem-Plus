import type { SessionUser, UserRole } from "@/lib/types";
import { users } from "@/lib/mock/data";

export const SESSION_COOKIE = "prowem_session";

const ROLE_USERS: Record<
  "ORGANIZER" | "SUPPORT_AGENT" | "ACCOUNT_MANAGER",
  string
> = {
  ORGANIZER: "user_organizer",
  SUPPORT_AGENT: "user_agent",
  ACCOUNT_MANAGER: "user_am",
};

export function sessionFromRole(
  role: "ORGANIZER" | "SUPPORT_AGENT" | "ACCOUNT_MANAGER",
): SessionUser {
  const user = users.find((u) => u.id === ROLE_USERS[role])!;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    customerId: user.customerId,
  };
}

export function parseSession(raw: string | undefined | null): SessionUser | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(decodeURIComponent(raw)) as SessionUser;
    if (!data?.id || !data?.role) return null;
    return data;
  } catch {
    return null;
  }
}

export function serializeSession(user: SessionUser): string {
  return encodeURIComponent(JSON.stringify(user));
}

export function homeForRole(role: UserRole): string {
  if (role === "SUPPORT_AGENT" || role === "SUPPORT_LEAD" || role === "ADMIN") {
    return "/support";
  }
  if (role === "ACCOUNT_MANAGER") {
    return "/dashboard";
  }
  return "/dashboard";
}

export function isSupportRole(role: UserRole): boolean {
  return (
    role === "SUPPORT_AGENT" ||
    role === "SUPPORT_LEAD" ||
    role === "ADMIN" ||
    role === "ACCOUNT_MANAGER"
  );
}
