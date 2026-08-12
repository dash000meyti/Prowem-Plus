"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
    glow: "neon-border-green",
  },
  {
    role: "SUPPORT_AGENT" as const,
    title: "Support Agent",
    description: "Ticket queue, event context and service incidents.",
    glow: "neon-border-cyan",
  },
  {
    role: "ACCOUNT_MANAGER" as const,
    title: "Account Manager",
    description: "Customer events, health overview and feedback.",
    glow: "neon-border-orange",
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
    <div className="relative min-h-screen overflow-hidden bg-prowem-bg">
      <Image
        src="/images/bg-stadium-lights.png"
        alt=""
        fill
        priority
        className="object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/75 to-prowem-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(57,255,106,0.18),transparent_40%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-12 sm:px-6 sm:py-16">
        <Link href="/" className="mb-8 flex items-center gap-2 sm:mb-10">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-prowem-accent/40 bg-prowem-accent/10 font-display text-lg font-bold text-prowem-accent shadow-glow-sm">
            P
          </span>
          <span className="font-display text-xl font-bold tracking-[0.18em]">PROWEM</span>
        </Link>

        <p className="text-xs font-bold uppercase tracking-[0.28em] text-prowem-accent">
          Mock login
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide sm:text-5xl md:text-6xl">
          ENTER <span className="text-prowem-accent text-glow-green">EVENT CARE</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm text-white/70">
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
              className={`glass-panel flex w-full items-start justify-between gap-4 p-5 text-left transition hover:bg-white/[0.08] disabled:opacity-60 ${item.glow}`}
            >
              <div>
                <p className="font-display text-2xl font-bold uppercase tracking-wide">
                  {item.title}
                </p>
                <p className="mt-2 text-sm text-prowem-muted">{item.description}</p>
              </div>
              <span className="text-sm font-semibold text-prowem-accent">
                {loading === item.role ? "..." : "Continue →"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
