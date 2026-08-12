import { apiFetch, delay, isRemoteApi } from "@/lib/api/client";
import { tickets as mockTickets } from "@/lib/mock/data";
import type { Ticket, TicketPriority, TicketStatus } from "@/lib/types";

let localTickets: Ticket[] = [...mockTickets];

export async function getTickets(filters?: {
  eventId?: string;
  customerId?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
}): Promise<Ticket[]> {
  if (isRemoteApi()) {
    const params = new URLSearchParams();
    if (filters?.eventId) params.set("eventId", filters.eventId);
    if (filters?.customerId) params.set("customerId", filters.customerId);
    if (filters?.status) params.set("status", filters.status);
    if (filters?.priority) params.set("priority", filters.priority);
    const q = params.toString() ? `?${params}` : "";
    return apiFetch<Ticket[]>(`/tickets${q}`);
  }

  await delay();
  return localTickets.filter((t) => {
    if (filters?.eventId && t.eventId !== filters.eventId) return false;
    if (filters?.customerId && t.customerId !== filters.customerId) return false;
    if (filters?.status && t.status !== filters.status) return false;
    if (filters?.priority && t.priority !== filters.priority) return false;
    return true;
  });
}

export async function getTicket(ticketId: string): Promise<Ticket | null> {
  if (isRemoteApi()) {
    try {
      return await apiFetch<Ticket>(`/tickets/${ticketId}`);
    } catch {
      return null;
    }
  }
  await delay();
  return localTickets.find((t) => t.id === ticketId) ?? null;
}

export async function createTicket(
  input: Omit<Ticket, "id" | "createdAt" | "updatedAt" | "status"> & {
    status?: TicketStatus;
  },
): Promise<Ticket> {
  if (isRemoteApi()) {
    return apiFetch<Ticket>("/tickets", {
      method: "POST",
      body: JSON.stringify(input),
    });
  }

  await delay();
  const now = new Date().toISOString();
  const ticket: Ticket = {
    ...input,
    id: `tkt_${Date.now()}`,
    status: input.status ?? "OPEN",
    createdAt: now,
    updatedAt: now,
  };
  localTickets = [ticket, ...localTickets];
  return ticket;
}

export async function updateTicket(
  ticketId: string,
  patch: Partial<
    Pick<
      Ticket,
      | "status"
      | "priority"
      | "assigneeId"
      | "internalNote"
      | "customerNote"
      | "resolution"
      | "resolutionCode"
    >
  >,
): Promise<Ticket | null> {
  if (isRemoteApi()) {
    return apiFetch<Ticket>(`/tickets/${ticketId}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
  }

  await delay();
  const idx = localTickets.findIndex((t) => t.id === ticketId);
  if (idx < 0) return null;

  const updated: Ticket = {
    ...localTickets[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
    resolvedAt:
      patch.status === "RESOLVED"
        ? new Date().toISOString()
        : localTickets[idx].resolvedAt,
  };
  localTickets = [
    ...localTickets.slice(0, idx),
    updated,
    ...localTickets.slice(idx + 1),
  ];
  return updated;
}
