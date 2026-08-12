import { apiFetch, delay, isRemoteApi } from "@/lib/api/client";
import { feedbackItems as mockFeedback, helpFaqs } from "@/lib/mock/data";
import type { Feedback } from "@/lib/types";

export async function getFeedback(eventId?: string): Promise<Feedback[]> {
  if (isRemoteApi()) {
    const q = eventId ? `?eventId=${eventId}` : "";
    return apiFetch<Feedback[]>(`/feedback${q}`);
  }
  await delay();
  return eventId
    ? mockFeedback.filter((f) => f.eventId === eventId)
    : [...mockFeedback];
}

export async function submitFeedback(
  input: Omit<Feedback, "id" | "createdAt">,
): Promise<Feedback> {
  if (isRemoteApi()) {
    return apiFetch<Feedback>("/feedback", {
      method: "POST",
      body: JSON.stringify(input),
    });
  }
  await delay();
  return {
    ...input,
    id: `fb_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
}

export async function getHelpFaqs() {
  await delay();
  return helpFaqs;
}
