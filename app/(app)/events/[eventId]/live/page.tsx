import { notFound } from "next/navigation";
import { getEvent, getLiveMatches } from "@/lib/api/events";
import {
  EventHeader,
  EventNav,
  LiveControlBoard,
} from "@/components/event-care";

export default async function LivePage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const event = await getEvent(eventId);
  if (!event) notFound();
  const matches = await getLiveMatches(eventId);

  return (
    <div>
      <EventHeader event={event} />
      <EventNav eventId={eventId} active="live" />
      <p className="mb-6 text-sm text-prowem-muted">
        During the event: see delays, absences and service health so you stay in control.
      </p>
      {matches.length === 0 ? (
        <p className="text-prowem-muted">
          No live matches for this event yet. Live Control activates when fixtures are
          running.
        </p>
      ) : (
        <LiveControlBoard matches={matches} />
      )}
    </div>
  );
}
