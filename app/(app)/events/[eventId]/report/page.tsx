import { notFound } from "next/navigation";
import { getEvent, getPostEventReport } from "@/lib/api/events";
import { EventHeader, EventNav, ReportView } from "@/components/event-care";

export default async function ReportPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const event = await getEvent(eventId);
  if (!event) notFound();
  const report = await getPostEventReport(eventId);

  return (
    <div>
      <EventHeader event={event} />
      <EventNav eventId={eventId} active="report" />
      <p className="mb-6 text-sm text-prowem-muted">
        After the event: review what happened, what was resolved, and what to improve
        next time.
      </p>
      {report ? (
        <ReportView report={report} />
      ) : (
        <p className="text-prowem-muted">
          No post-event report generated yet for this event.
        </p>
      )}
    </div>
  );
}
