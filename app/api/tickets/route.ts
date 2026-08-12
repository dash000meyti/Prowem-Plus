import { NextResponse } from "next/server";
import { createTicket, getTickets } from "@/lib/api/tickets";
import type { TicketCategory, TicketPriority } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tickets = await getTickets({
    eventId: searchParams.get("eventId") ?? undefined,
    customerId: searchParams.get("customerId") ?? undefined,
    status: (searchParams.get("status") as never) ?? undefined,
    priority: (searchParams.get("priority") as never) ?? undefined,
  });
  return NextResponse.json(tickets);
}

export async function POST(request: Request) {
  const body = await request.json();
  const ticket = await createTicket({
    customerId: body.customerId,
    userId: body.userId,
    eventId: body.eventId,
    category: body.category as TicketCategory,
    subcategory: body.subcategory,
    priority: body.priority as TicketPriority,
    subject: body.subject,
    description: body.description,
    assigneeId: body.assigneeId,
    team: body.team,
    affectedService: body.affectedService,
  });
  return NextResponse.json(ticket, { status: 201 });
}
