"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import {
  homeForRole,
  serializeSession,
  sessionFromRole,
  SESSION_COOKIE,
} from "@/lib/auth/session";

const roles = [
  {
    role: "ORGANIZER" as const,
    title: "Organizer",
    description: "Event readiness, live control, issues and post-event reports.",
  },
  {
    role: "SUPPORT_AGENT" as const,
    title: "Support Agent",
    description: "Ticket queue, event context and service incidents.",
  },
  {
    role: "ACCOUNT_MANAGER" as const,
    title: "Account Manager",
    description: "Customer events, health overview and feedback.",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  function login(role: (typeof roles)[number]["role"]) {
    setLoading(role);
    const user = sessionFromRole(role);
    document.cookie = `${SESSION_COOKIE}=${serializeSession(user)}; path=/; max-age=604800; SameSite=Lax`;
    router.push(homeForRole(user.role));
    router.refresh();
  }

  return (
    <div className="relative min-h-screen bg-prowem-bg">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-prowem-bg/70 via-prowem-bg/90 to-prowem-bg" />

      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
        <Link href="/" className="mb-10 font-display text-2xl tracking-widest">
          PROWEM
        </Link>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-prowem-accent">
          Mock login
        </p>
        <h1 className="mt-3 font-display text-5xl tracking-wide md:text-6xl">
          ENTER EVENT CARE
        </h1>
        <p className="mt-4 max-w-xl text-prowem-muted">
          Choose a role to explore the demo. No real authentication — sessions are stored
          in a browser cookie for this frontend prototype.
        </p>

        <div className="mt-10 space-y-4">
          {roles.map((item) => (
            <button
              key={item.role}
              type="button"
              onClick={() => login(item.role)}
              disabled={loading !== null}
              className="flex w-full items-start justify-between gap-4 border border-prowem-border bg-prowem-surface/80 p-5 text-left transition hover:border-prowem-accent/60 disabled:opacity-60"
            >
              <div>
                <p className="font-display text-2xl tracking-wide">{item.title}</p>
                <p className="mt-2 text-sm text-prowem-muted">{item.description}</p>
              </div>
              <span className="text-sm text-prowem-accent">
                {loading === item.role ? "..." : "Continue →"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
