import { apiFetch, delay, isRemoteApi } from "@/lib/api/client";
import {
  events as mockEvents,
  liveMatches as mockLive,
  operationalIssues as mockIssues,
  postEventReports as mockReports,
} from "@/lib/mock/data";
import type {
  Event,
  LiveMatchState,
  OperationalIssue,
  PostEventReport,
} from "@/lib/types";

export async function getEvents(customerId?: string): Promise<Event[]> {
  if (isRemoteApi()) {
    const q = customerId ? `?customerId=${customerId}` : "";
    return apiFetch<Event[]>(`/events${q}`);
  }
  await delay();
  return customerId
    ? mockEvents.filter((e) => e.customerId === customerId)
    : [...mockEvents];
}

export async function getEvent(eventId: string): Promise<Event | null> {
  if (isRemoteApi()) {
    try {
      return await apiFetch<Event>(`/events/${eventId}`);
    } catch {
      return null;
    }
  }
  await delay();
  return mockEvents.find((e) => e.id === eventId) ?? null;
}

export async function getLiveMatches(eventId: string): Promise<LiveMatchState[]> {
  if (isRemoteApi()) {
    return apiFetch<LiveMatchState[]>(`/events/${eventId}/live`);
  }
  await delay();
  return mockLive.filter((m) => m.eventId === eventId);
}

export async function getIssues(eventId: string): Promise<OperationalIssue[]> {
  if (isRemoteApi()) {
    return apiFetch<OperationalIssue[]>(`/events/${eventId}/issues`);
  }
  await delay();
  return mockIssues.filter((i) => i.eventId === eventId);
}

export async function getPostEventReport(
  eventId: string,
): Promise<PostEventReport | null> {
  if (isRemoteApi()) {
    try {
      return await apiFetch<PostEventReport>(`/events/${eventId}/report`);
    } catch {
      return null;
    }
  }
  await delay();
  return mockReports.find((r) => r.eventId === eventId) ?? null;
}
