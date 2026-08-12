import { cookies } from "next/headers";
import Link from "next/link";
import { parseSession, SESSION_COOKIE } from "@/lib/auth/session";
import { getEvents } from "@/lib/api/events";
import { getReadiness, summarizeReadiness } from "@/lib/api/readiness";
import { GlassCard, StatusBadge } from "@/components/ui";
import { formatShortDate } from "@/lib/utils";

export default async function DashboardPage() {
  const jar = await cookies();
  const session = parseSession(jar.get(SESSION_COOKIE)?.value)!;
  const events = await getEvents(
    session.role === "ORGANIZER" ? session.customerId : undefined,
  );

  const withSummary = await Promise.all(
    events.map(async (event) => {
      const checks = await getReadiness(event.id);
      return { event, readiness: summarizeReadiness(checks) };
    }),
  );

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-prowem-accent">
        Overview
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide sm:text-4xl md:text-5xl">
        EVENT CARE <span className="text-prowem-accent text-glow-green">DASHBOARD</span>
      </h1>
      <p className="mt-3 max-w-2xl text-prowem-muted">
        Before: Are we ready? During: Are we in control? Problem: Who should act? After:
        What can we improve?
      </p>

      <div className="mt-10 space-y-4">
        {withSummary.map(({ event, readiness }) => (
          <GlassCard
            key={event.id}
            glow={
              event.status === "LIVE"
                ? "coral"
                : readiness.overall === "blocked"
                  ? "orange"
                  : "green"
            }
            className="p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
                  {event.name}
                </h2>
                <p className="mt-1 text-sm text-prowem-muted">
                  {event.venue} · {formatShortDate(event.startAt)} –{" "}
                  {formatShortDate(event.endAt)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusBadge
                  status={
                    event.status === "LIVE"
                      ? "danger"
                      : event.status === "READY"
                        ? "ready"
                        : event.status === "COMPLETED"
                          ? "info"
                          : "warning"
                  }
                  label={event.status}
                />
                <StatusBadge
                  status={readiness.overall}
                  label={`Readiness ${readiness.overall}`}
                />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {[
                ["Readiness", `/events/${event.id}/readiness`],
                ["Live Control", `/events/${event.id}/live`],
                ["Issues", `/events/${event.id}/issues`],
                ["Report", `/events/${event.id}/report`],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-pill border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-prowem-accent transition hover:border-prowem-accent/50"
                >
                  {label} →
                </Link>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
