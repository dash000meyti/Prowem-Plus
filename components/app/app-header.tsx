"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoutButton } from "@/components/app/logout-button";
import { cn } from "@/lib/utils";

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

export function AppHeader({
  links,
  userName,
  userRole,
}: {
  links: Array<{ href: string; label: string }>;
  userName: string;
  userRole: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl supports-[backdrop-filter]:bg-black/55">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-prowem-accent/40 bg-prowem-accent/10 font-display text-sm font-bold text-prowem-accent">
              P
            </span>
            <span className="truncate font-display text-base font-bold tracking-[0.16em] sm:text-lg">
              PROWEM
            </span>
          </Link>
          <nav className="ml-2 hidden flex-wrap gap-1 lg:flex">
            {links.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-pill px-3 py-1.5 text-sm transition",
                    active
                      ? "bg-prowem-accent/15 text-prowem-accent"
                      : "text-white/65 hover:bg-white/5 hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="glass-panel hidden px-3 py-2 text-right sm:block">
            <p className="max-w-[140px] truncate text-sm text-white">{userName}</p>
            <p className="text-[11px] uppercase tracking-wider text-prowem-muted">
              {userRole.replaceAll("_", " ")}
            </p>
          </div>
          <div className="hidden sm:block">
            <LogoutButton />
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 lg:hidden"
            aria-expanded={open}
            aria-controls="app-mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <div
        id="app-mobile-nav"
        className={cn(
          "border-t border-white/10 bg-black/95 backdrop-blur-2xl lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="mx-auto flex max-h-[calc(100svh-4.5rem)] max-w-7xl flex-col gap-2 overflow-y-auto px-4 py-4">
          <div className="glass-panel mb-2 px-4 py-3 sm:hidden">
            <p className="text-sm font-medium text-white">{userName}</p>
            <p className="text-[11px] uppercase tracking-wider text-prowem-muted">
              {userRole.replaceAll("_", " ")}
            </p>
          </div>
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-2xl px-4 py-3.5 text-base font-medium transition",
                  active
                    ? "neon-border-green bg-prowem-accent/10 text-prowem-accent"
                    : "glass-panel text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="mt-2 sm:hidden">
            <LogoutButton />
          </div>
        </div>
      </div>
    </header>
  );
}
