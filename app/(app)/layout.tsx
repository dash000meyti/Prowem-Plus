import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { parseSession, SESSION_COOKIE, isSupportRole } from "@/lib/auth/session";
import { AppHeader } from "@/components/app/app-header";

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
    <div className="min-h-screen bg-prowem-bg text-white">
      <div className="pointer-events-none fixed inset-0 bg-aurora opacity-60" />
      <AppHeader links={links} userName={session.name} userRole={session.role} />
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}
