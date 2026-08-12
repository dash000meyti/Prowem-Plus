import { apiFetch, delay, isRemoteApi } from "@/lib/api/client";
import { readinessChecks as mockChecks } from "@/lib/mock/data";
import type { ReadinessCheck, ReadinessStatus } from "@/lib/types";

export async function getReadiness(eventId: string): Promise<ReadinessCheck[]> {
  if (isRemoteApi()) {
    return apiFetch<ReadinessCheck[]>(`/events/${eventId}/readiness`);
  }
  await delay();
  return mockChecks.filter((c) => c.eventId === eventId);
}

export function summarizeReadiness(checks: ReadinessCheck[]): {
  ready: number;
  warning: number;
  blocked: number;
  overall: ReadinessStatus;
} {
  const ready = checks.filter((c) => c.status === "ready").length;
  const warning = checks.filter((c) => c.status === "warning").length;
  const blocked = checks.filter((c) => c.status === "blocked").length;
  const overall: ReadinessStatus =
    blocked > 0 ? "blocked" : warning > 0 ? "warning" : "ready";
  return { ready, warning, blocked, overall };
}
