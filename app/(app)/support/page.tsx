import { getTickets } from "@/lib/api/tickets";
import { TicketList } from "@/components/event-care";
import { PriorityBadge } from "@/components/ui";
import type { TicketPriority, TicketStatus } from "@/lib/types";

export default async function SupportQueuePage({
  searchParams,
}: {
  searchParams: Promise<{ priority?: string; status?: string }>;
}) {
  const sp = await searchParams;
  const priority = sp.priority as TicketPriority | undefined;
  const status = sp.status as TicketStatus | undefined;
  const tickets = await getTickets({
    ...(priority ? { priority } : {}),
    ...(status ? { status } : {}),
  });

  const p1 = tickets.filter((t) => t.priority === "P1").length;

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-accent">
        Support Agent
      </p>
      <h1 className="mt-2 font-display text-4xl tracking-wide">TICKET QUEUE</h1>
      <p className="mt-3 text-sm text-prowem-muted">
        Lightweight support queue with event context — not a full Zendesk/CRM.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <PriorityBadge priority="P1" />
        <span className="text-sm text-prowem-muted">{p1} critical in current filter</span>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 text-sm">
        <FilterChip href="/support" label="All" />
        <FilterChip href="/support?priority=P1" label="P1" />
        <FilterChip href="/support?priority=P2" label="P2" />
        <FilterChip href="/support?status=OPEN" label="Open" />
        <FilterChip href="/support?status=IN_PROGRESS" label="In progress" />
        <FilterChip href="/support?status=WAITING" label="Waiting" />
        <FilterChip href="/support?status=RESOLVED" label="Resolved" />
      </div>

      <div className="mt-8">
        <TicketList tickets={tickets} basePath="/support/tickets" />
      </div>
    </div>
  );
}

function FilterChip({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="rounded-sm border border-prowem-border px-3 py-1.5 text-prowem-muted transition hover:border-prowem-accent hover:text-prowem-accent"
    >
      {label}
    </a>
  );
}
