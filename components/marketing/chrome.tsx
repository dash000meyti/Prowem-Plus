"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/#promise", label: "The Promise" },
  { href: "/#what-you-get", label: "What You Get" },
  { href: "/#journey", label: "Journey" },
  { href: "/#overview", label: "Overview" },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="text-white"
    >
      {open ? (
        <>
          <path
            d="M6 6l12 12"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <path
            d="M18 6L6 18"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M4 7h16"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <path
            d="M4 12h16"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <path
            d="M4 17h16"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

export function MarketingHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl supports-[backdrop-filter]:bg-black/55">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-prowem-accent/40 bg-prowem-accent/10 font-display text-lg font-bold text-prowem-accent shadow-glow-sm">
            P
          </span>
          <span className="truncate font-display text-lg font-bold tracking-[0.18em] text-white sm:text-xl">
            PROWEM
          </span>
        </Link>

        <nav className="glass-panel hidden items-center gap-0.5 rounded-pill px-1.5 py-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-pill px-2.5 py-1.5 text-xs text-white/70 transition hover:bg-white/5 hover:text-white lg:px-3"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="hidden text-sm text-white/70 transition hover:text-white sm:inline"
          >
            Login
          </Link>
          <ButtonLink
            href="/login"
            variant="coral"
            className="!hidden !px-5 !py-2.5 text-xs uppercase tracking-wider sm:!inline-flex"
          >
            Get started
          </ButtonLink>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-t border-white/10 bg-black/95 backdrop-blur-2xl md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="mx-auto flex max-h-[calc(100svh-4.5rem)] max-w-7xl flex-col gap-2 overflow-y-auto px-4 py-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="glass-panel rounded-2xl px-4 py-3.5 text-base font-medium text-white transition active:bg-white/10"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 grid gap-2">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="btn-ghost-glass w-full"
            >
              Login
            </Link>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="btn-cta-coral w-full"
            >
              Get started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="relative border-t border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="absolute inset-0 bg-aurora opacity-40" />
      <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:gap-10 sm:px-6 sm:py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold tracking-[0.18em]">PROWEM</p>
          <p className="mt-3 text-sm text-prowem-muted">
            Event Care © 2026 – all rights reserved
          </p>
        </div>
        <div className="glass-panel p-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-prowem-accent">
            Services
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>Event-App</li>
            <li>Video Manager</li>
            <li>Socialmedia-Manager</li>
            <li>Event Care</li>
          </ul>
        </div>
        <div className="glass-panel p-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-prowem-coral">
            Contact
          </p>
          <ul className="mt-3 space-y-2 break-words text-sm text-white/80">
            <li>+43 6641973537</li>
            <li>office@prowem.com</li>
            <li>Lacknergasse 94/7, 1180 Wien</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
