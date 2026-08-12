import { notFound } from "next/navigation";
import { getEvent, getIssues } from "@/lib/api/events";
import { EventHeader, EventNav, IssueList } from "@/components/event-care";

export default async function IssuesPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const event = await getEvent(eventId);
  if (!event) notFound();
  const issues = await getIssues(eventId);

  return (
    <div>
      <EventHeader event={event} />
      <EventNav eventId={eventId} active="issues" />
      <p className="mb-6 text-sm text-prowem-muted">
        Problem routing: operational issues stay with the organizer; PROWEM service
        failures escalate into Support tickets with event context.
      </p>
      <IssueList issues={issues} />
    </div>
  );
}
