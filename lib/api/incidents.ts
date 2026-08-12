import { apiFetch, delay, isRemoteApi } from "@/lib/api/client";
import {
  incidents as mockIncidents,
  services as mockServices,
} from "@/lib/mock/data";
import type { Incident, ServiceStatus } from "@/lib/types";

export async function getServices(): Promise<ServiceStatus[]> {
  if (isRemoteApi()) {
    return apiFetch<ServiceStatus[]>("/services");
  }
  await delay();
  return [...mockServices];
}

export async function getIncidents(filters?: {
  eventId?: string;
  status?: Incident["status"];
}): Promise<Incident[]> {
  if (isRemoteApi()) {
    const params = new URLSearchParams();
    if (filters?.eventId) params.set("eventId", filters.eventId);
    if (filters?.status) params.set("status", filters.status);
    const q = params.toString() ? `?${params}` : "";
    return apiFetch<Incident[]>(`/incidents${q}`);
  }

  await delay();
  return mockIncidents.filter((i) => {
    if (filters?.eventId && i.eventId !== filters.eventId) return false;
    if (filters?.status && i.status !== filters.status) return false;
    return true;
  });
}

export async function getIncident(incidentId: string): Promise<Incident | null> {
  if (isRemoteApi()) {
    try {
      return await apiFetch<Incident>(`/incidents/${incidentId}`);
    } catch {
      return null;
    }
  }
  await delay();
  return mockIncidents.find((i) => i.id === incidentId) ?? null;
}
