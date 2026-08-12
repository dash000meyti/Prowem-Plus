import { notFound } from "next/navigation";
import { getEvent } from "@/lib/api/events";
import { getReadiness } from "@/lib/api/readiness";
import {
  EventHeader,
  EventNav,
  ReadinessGrid,
} from "@/components/event-care";

export default async function ReadinessPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const event = await getEvent(eventId);
  if (!event) notFound();
  const checks = await getReadiness(eventId);

  return (
    <div>
      <EventHeader event={event} />
      <EventNav eventId={eventId} active="readiness" />
      <p className="mb-6 text-sm text-prowem-muted">
        Before kickoff: confirm whether the event is truly ready — or where warnings and
        blockers remain.
      </p>
      <ReadinessGrid checks={checks} />
    </div>
  );
}
