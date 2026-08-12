"use client";

import { useRouter } from "next/navigation";
import { SESSION_COOKIE } from "@/lib/auth/session";

export function LogoutButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
        router.push("/login");
        router.refresh();
      }}
      className="rounded-sm border border-prowem-border px-3 py-1.5 text-xs uppercase tracking-wider text-prowem-muted transition hover:border-prowem-accent hover:text-prowem-accent"
    >
      Logout
    </button>
  );
}
