import Link from "next/link";
import { ButtonLink } from "@/components/ui";

const nav = [
  { href: "/#promise", label: "The Promise" },
  { href: "/#what-you-get", label: "What You Get" },
  { href: "/#journey", label: "Journey" },
  { href: "/#overview", label: "Overview" },
];

export function MarketingHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-display text-2xl tracking-widest text-prowem-text">
          PROWEM
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-prowem-muted transition hover:text-prowem-text"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm text-prowem-muted transition hover:text-prowem-text sm:inline"
          >
            Login
          </Link>
          <ButtonLink href="/login" className="!py-2 !px-4 text-xs uppercase tracking-wider">
            Get started
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-prowem-border bg-prowem-bg">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl tracking-widest">PROWEM</p>
          <p className="mt-3 text-sm text-prowem-muted">
            Event Care © 2026 – all rights reserved
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-muted">
            Services
          </p>
          <ul className="mt-3 space-y-2 text-sm text-prowem-text">
            <li>Event-App</li>
            <li>Video Manager</li>
            <li>Socialmedia-Manager</li>
            <li>Event Care</li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-muted">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm text-prowem-text">
            <li>+43 6641973537</li>
            <li>office@prowem.com</li>
            <li>Lacknergasse 94/7, 1180 Wien</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
