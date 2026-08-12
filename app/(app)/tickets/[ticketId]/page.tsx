import { notFound } from "next/navigation";
import Link from "next/link";
import { getTicket } from "@/lib/api/tickets";
import { getEvent } from "@/lib/api/events";
import { getIncident } from "@/lib/api/incidents";
import { PriorityBadge, StatusBadge } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import { EventContextPanel } from "@/components/support/event-context-panel";

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ ticketId: string }>;
}) {
  const { ticketId } = await params;
  const ticket = await getTicket(ticketId);
  if (!ticket) notFound();

  const event = ticket.eventId ? await getEvent(ticket.eventId) : null;
  const incident = ticket.incidentId ? await getIncident(ticket.incidentId) : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <Link href="/tickets" className="text-sm text-prowem-accent hover:underline">
          ← Back to tickets
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <PriorityBadge priority={ticket.priority} />
          <StatusBadge status="neutral" label={ticket.status.replaceAll("_", " ")} />
        </div>
        <h1 className="mt-4 font-display text-4xl tracking-wide">{ticket.subject}</h1>
        <p className="mt-4 text-prowem-muted">{ticket.description}</p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2 text-sm">
          <div>
            <dt className="text-prowem-muted">Category</dt>
            <dd className="mt-1">{ticket.category}</dd>
          </div>
          <div>
            <dt className="text-prowem-muted">Team</dt>
            <dd className="mt-1">{ticket.team ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-prowem-muted">SLA due</dt>
            <dd className="mt-1">{ticket.slaDueAt ? formatDate(ticket.slaDueAt) : "—"}</dd>
          </div>
          <div>
            <dt className="text-prowem-muted">Affected service</dt>
            <dd className="mt-1">{ticket.affectedService ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-prowem-muted">Created</dt>
            <dd className="mt-1">{formatDate(ticket.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-prowem-muted">Updated</dt>
            <dd className="mt-1">{formatDate(ticket.updatedAt)}</dd>
          </div>
        </dl>

        {ticket.customerNote ? (
          <div className="mt-6 border border-prowem-border bg-prowem-surface p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-prowem-muted">
              Customer note
            </p>
            <p className="mt-2 text-sm">{ticket.customerNote}</p>
          </div>
        ) : null}

        {ticket.resolution ? (
          <div className="mt-6 border border-prowem-border bg-prowem-surface p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-prowem-muted">
              Resolution
            </p>
            <p className="mt-2 text-sm">{ticket.resolution}</p>
          </div>
        ) : null}
      </div>

      <EventContextPanel event={event} incident={incident} ticket={ticket} />
    </div>
  );
}
