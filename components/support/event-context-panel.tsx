import Link from "next/link";
import { StatusBadge, PriorityBadge } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import type { Event, Incident, Ticket } from "@/lib/types";

export function EventContextPanel({
  event,
  incident,
  ticket,
}: {
  event: Event | null;
  incident: Incident | null;
  ticket: Ticket;
}) {
  return (
    <aside className="space-y-4">
      <div className="border border-prowem-border bg-prowem-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-accent">
          Event context
        </p>
        {event ? (
          <>
            <h2 className="mt-3 font-display text-2xl tracking-wide">{event.name}</h2>
            <p className="mt-2 text-sm text-prowem-muted">{event.venue}</p>
            <div className="mt-3">
              <StatusBadge
                status={event.status === "LIVE" ? "danger" : "info"}
                label={event.status}
              />
            </div>
            <p className="mt-3 text-xs text-prowem-muted">
              {formatDate(event.startAt)} – {formatDate(event.endAt)}
            </p>
            <Link
              href={`/events/${event.id}/live`}
              className="mt-4 inline-block text-sm text-prowem-accent hover:underline"
            >
              Open Live Control →
            </Link>
          </>
        ) : (
          <p className="mt-3 text-sm text-prowem-muted">No event linked.</p>
        )}
      </div>

      <div className="border border-prowem-border bg-prowem-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-muted">
          Ticket signals
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <PriorityBadge priority={ticket.priority} />
          {ticket.affectedService ? (
            <StatusBadge status="warning" label={ticket.affectedService} />
          ) : null}
        </div>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-prowem-muted">Customer</dt>
            <dd>{ticket.customerId}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-prowem-muted">Assignee</dt>
            <dd>{ticket.assigneeId ?? "Unassigned"}</dd>
          </div>
        </dl>
      </div>

      <div className="border border-prowem-border bg-prowem-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-muted">
          Linked incident
        </p>
        {incident ? (
          <>
            <p className="mt-3 text-sm">{incident.publicMessage}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <StatusBadge
                status={incident.status === "ACTIVE" ? "blocked" : "ready"}
                label={incident.status}
              />
              <StatusBadge status="warning" label={incident.severity} />
            </div>
          </>
        ) : (
          <p className="mt-3 text-sm text-prowem-muted">No platform incident linked.</p>
        )}
      </div>
    </aside>
  );
}
