import { notFound } from "next/navigation";
import Link from "next/link";
import { getTicket } from "@/lib/api/tickets";
import { getEvent } from "@/lib/api/events";
import { getIncident } from "@/lib/api/incidents";
import { getReadiness, summarizeReadiness } from "@/lib/api/readiness";
import { PriorityBadge, StatusBadge } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import { EventContextPanel } from "@/components/support/event-context-panel";
import { TicketStatusControls } from "@/components/support/ticket-status-controls";

export default async function SupportTicketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = await getTicket(id);
  if (!ticket) notFound();

  const event = ticket.eventId ? await getEvent(ticket.eventId) : null;
  const incident = ticket.incidentId ? await getIncident(ticket.incidentId) : null;
  const readiness = ticket.eventId
    ? summarizeReadiness(await getReadiness(ticket.eventId))
    : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <Link href="/support" className="text-sm text-prowem-accent hover:underline">
          ← Back to queue
        </Link>
        <div className="mt-4 flex flex-wrap gap-2">
          <PriorityBadge priority={ticket.priority} />
          <StatusBadge status="neutral" label={ticket.status.replaceAll("_", " ")} />
          {readiness ? (
            <StatusBadge
              status={readiness.overall}
              label={`Readiness ${readiness.overall}`}
            />
          ) : null}
        </div>
        <h1 className="mt-4 font-display text-4xl tracking-wide">{ticket.subject}</h1>
        <p className="mt-4 text-prowem-muted">{ticket.description}</p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2 text-sm">
          <div>
            <dt className="text-prowem-muted">Category</dt>
            <dd className="mt-1">{ticket.category}</dd>
          </div>
          <div>
            <dt className="text-prowem-muted">SLA due</dt>
            <dd className="mt-1">{ticket.slaDueAt ? formatDate(ticket.slaDueAt) : "—"}</dd>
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

        {ticket.internalNote ? (
          <div className="mt-6 border border-prowem-border bg-prowem-elevated p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-prowem-muted">
              Current internal note
            </p>
            <p className="mt-2 text-sm">{ticket.internalNote}</p>
          </div>
        ) : null}

        <div className="mt-6">
          <TicketStatusControls ticket={ticket} />
        </div>
      </div>

      <EventContextPanel event={event} incident={incident} ticket={ticket} />
    </div>
  );
}
