import { getIncidents, getServices } from "@/lib/api/incidents";
import { getTickets } from "@/lib/api/tickets";
import { StatusBadge } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default async function IncidentsPage() {
  const [services, incidents, tickets] = await Promise.all([
    getServices(),
    getIncidents(),
    getTickets(),
  ]);

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-accent">
        Platform health
      </p>
      <h1 className="mt-2 font-display text-4xl tracking-wide">INCIDENTS</h1>
      <p className="mt-3 max-w-2xl text-sm text-prowem-muted">
        Service health is separate from customer tickets, but linked so one platform
        incident can explain many event tickets.
      </p>

      <h2 className="mt-10 font-display text-2xl tracking-wide">Services</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((svc) => (
          <article
            key={svc.serviceId}
            className="border border-prowem-border bg-prowem-surface p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-xl tracking-wide">{svc.name}</h3>
              <StatusBadge
                status={
                  svc.currentStatus === "operational"
                    ? "ready"
                    : svc.currentStatus === "degraded"
                      ? "warning"
                      : "blocked"
                }
                label={svc.currentStatus}
              />
            </div>
            <p className="mt-3 text-xs text-prowem-muted">
              Uptime {svc.uptime}% · Checked {formatDate(svc.lastCheckedAt)}
            </p>
          </article>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl tracking-wide">Incident timeline</h2>
      <div className="mt-4 space-y-4">
        {incidents.map((incident) => {
          const linked = tickets.filter((t) => t.incidentId === incident.id);
          return (
            <article
              key={incident.id}
              className="border border-prowem-border bg-prowem-surface p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-prowem-muted">
                    {incident.serviceId}
                  </p>
                  <h3 className="mt-1 font-display text-2xl tracking-wide">
                    {incident.publicMessage}
                  </h3>
                </div>
                <div className="flex gap-2">
                  <StatusBadge
                    status={incident.status === "ACTIVE" ? "blocked" : "ready"}
                    label={incident.status}
                  />
                  <StatusBadge status="warning" label={incident.severity} />
                </div>
              </div>
              <p className="mt-3 text-xs text-prowem-muted">
                Started {formatDate(incident.startedAt)}
                {incident.resolvedAt
                  ? ` · Resolved ${formatDate(incident.resolvedAt)}`
                  : ""}
              </p>
              {linked.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-3 text-sm">
                  {linked.map((t) => (
                    <Link
                      key={t.id}
                      href={`/support/tickets/${t.id}`}
                      className="text-prowem-accent hover:underline"
                    >
                      {t.id}
                    </Link>
                  ))}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
