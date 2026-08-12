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
      className="btn-ghost-glass w-full !px-3 !py-2.5 text-xs uppercase tracking-wider sm:w-auto"
    >
      Logout
    </button>
  );
}
