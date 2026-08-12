import { cookies } from "next/headers";
import { parseSession, SESSION_COOKIE } from "@/lib/auth/session";
import { getTickets } from "@/lib/api/tickets";
import { TicketList } from "@/components/event-care";
import { CreateTicketForm } from "@/components/tickets/create-ticket-form";

export default async function TicketsPage() {
  const jar = await cookies();
  const session = parseSession(jar.get(SESSION_COOKIE)?.value)!;
  const tickets = await getTickets(
    session.role === "ORGANIZER" && session.customerId
      ? { customerId: session.customerId }
      : undefined,
  );

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-accent">
        Support
      </p>
      <h1 className="mt-2 font-display text-4xl tracking-wide">TICKETS</h1>
      <p className="mt-3 max-w-2xl text-sm text-prowem-muted">
        Create and track support requests. Match-day and PROWEM service issues carry
        event context and priority.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <TicketList tickets={tickets} />
        <CreateTicketForm
          customerId={session.customerId ?? "cust_vienna_fc"}
          userId={session.id}
        />
      </div>
    </div>
  );
}
