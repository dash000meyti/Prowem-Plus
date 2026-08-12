import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { parseSession, SESSION_COOKIE, isSupportRole } from "@/lib/auth/session";
import { LogoutButton } from "@/components/app/logout-button";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jar = await cookies();
  const session = parseSession(jar.get(SESSION_COOKIE)?.value);
  if (!session) {
    redirect("/login");
  }

  const showSupport = isSupportRole(session.role);

  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/tickets", label: "Tickets" },
    { href: "/help", label: "Help" },
    ...(showSupport
      ? [
          { href: "/support", label: "Support Queue" },
          { href: "/support/incidents", label: "Incidents" },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-prowem-bg">
      <header className="border-b border-prowem-border bg-prowem-surface/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="font-display text-xl tracking-widest">
              PROWEM
            </Link>
            <nav className="flex flex-wrap gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-prowem-muted transition hover:text-prowem-text"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="text-right">
              <p className="text-prowem-text">{session.name}</p>
              <p className="text-xs text-prowem-muted">{session.role.replaceAll("_", " ")}</p>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}
