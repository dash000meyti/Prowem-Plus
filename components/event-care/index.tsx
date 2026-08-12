import Link from "next/link";
import { StatusBadge, PriorityBadge } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import type {
  Event,
  LiveMatchState,
  OperationalIssue,
  PostEventReport,
  ReadinessCheck,
  Ticket,
} from "@/lib/types";
import { summarizeReadiness } from "@/lib/api/readiness";

const checkLabels: Record<string, string> = {
  TEAMS: "Teams",
  PLAYERS: "Players",
  FIXTURES: "Fixtures",
  VENUES: "Venues",
  REFEREES: "Referees",
  LIVE_SCORING: "Live Scoring",
  STREAMING: "Streaming",
  GRAPHICS: "Graphics",
  PAYMENT_VERIFICATION: "Payment Verification",
};

export function EventNav({ eventId, active }: { eventId: string; active: string }) {
  const items = [
    { href: `/events/${eventId}/readiness`, key: "readiness", label: "Readiness" },
    { href: `/events/${eventId}/live`, key: "live", label: "Live Control" },
    { href: `/events/${eventId}/issues`, key: "issues", label: "Issues" },
    { href: `/events/${eventId}/report`, key: "report", label: "Report" },
  ];

  return (
    <div className="mb-8 flex flex-wrap gap-2 border-b border-prowem-border pb-4">
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          className={
            active === item.key
              ? "rounded-sm bg-prowem-accent px-3 py-1.5 text-sm font-semibold text-prowem-bg"
              : "rounded-sm px-3 py-1.5 text-sm text-prowem-muted hover:text-prowem-text"
          }
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export function EventHeader({ event }: { event: Event }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-accent">
        Event Care
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl tracking-wide md:text-5xl">{event.name}</h1>
          <p className="mt-2 text-sm text-prowem-muted">
            {event.venue} · {formatDate(event.startAt)} – {formatDate(event.endAt)}
          </p>
        </div>
        <StatusBadge
          status={
            event.status === "LIVE"
              ? "danger"
              : event.status === "READY"
                ? "ready"
                : event.status === "COMPLETED"
                  ? "info"
                  : "warning"
          }
          label={event.status}
        />
      </div>
    </div>
  );
}

export function ReadinessGrid({ checks }: { checks: ReadinessCheck[] }) {
  const summary = summarizeReadiness(checks);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
        <StatusBadge status={summary.overall} label={`Overall: ${summary.overall}`} />
        <span className="text-sm text-prowem-muted">
          {summary.ready} ready · {summary.warning} warning · {summary.blocked} blocked
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {checks.map((check) => (
          <article
            key={check.id}
            className="border border-prowem-border bg-prowem-surface p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl tracking-wide">
                {checkLabels[check.checkType] ?? check.checkType}
              </h3>
              <StatusBadge status={check.status} label={check.status} />
            </div>
            {check.message ? (
              <p className="mt-3 text-sm text-prowem-muted">{check.message}</p>
            ) : null}
            <p className="mt-3 text-xs text-prowem-muted/80">
              Checked {formatDate(check.lastCheckedAt)}
              {check.errorCode ? ` · ${check.errorCode}` : ""}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function LiveControlBoard({ matches }: { matches: LiveMatchState[] }) {
  return (
    <div className="space-y-4">
      {matches.map((match) => (
        <article
          key={match.id}
          className="border border-prowem-border bg-prowem-surface p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-prowem-muted">
                {match.matchLabel}
              </p>
              <h3 className="mt-1 font-display text-2xl tracking-wide">
                {match.homeTeam} vs {match.awayTeam}
              </h3>
              <p className="mt-1 text-sm text-prowem-muted">
                Kickoff {formatDate(match.kickoffAt)}
                {match.delayMinutes ? ` · Delayed +${match.delayMinutes}m` : ""}
              </p>
            </div>
            <StatusBadge
              status={
                match.status === "LIVE"
                  ? "danger"
                  : match.status === "DELAYED"
                    ? "warning"
                    : match.status === "FINISHED"
                      ? "ready"
                      : "neutral"
              }
              label={match.status}
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusBadge
              status={match.refereePresent ? "ready" : "blocked"}
              label={match.refereePresent ? "Referee present" : "Referee absent"}
            />
            <StatusBadge
              status={match.homeTeamPresent ? "ready" : "warning"}
              label={match.homeTeamPresent ? "Home present" : "Home missing"}
            />
            <StatusBadge
              status={match.awayTeamPresent ? "ready" : "warning"}
              label={match.awayTeamPresent ? "Away present" : "Away missing"}
            />
            <StatusBadge
              status={match.liveScoreOk ? "ready" : "blocked"}
              label={match.liveScoreOk ? "Live Score OK" : "Live Score down"}
            />
            <StatusBadge
              status={match.streamingOk ? "ready" : "blocked"}
              label={match.streamingOk ? "Streaming OK" : "Streaming down"}
            />
          </div>
          {match.notes ? (
            <p className="mt-4 text-sm text-prowem-muted">{match.notes}</p>
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function IssueList({ issues }: { issues: OperationalIssue[] }) {
  return (
    <div className="space-y-4">
      {issues.map((issue) => (
        <article
          key={issue.id}
          className="border border-prowem-border bg-prowem-surface p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-prowem-accent">
                {issue.kind === "PROWEM_SERVICE" ? "PROWEM Service" : "Operational"}
              </p>
              <h3 className="mt-1 font-display text-2xl tracking-wide">{issue.title}</h3>
            </div>
            <StatusBadge
              status={
                issue.status === "RESOLVED"
                  ? "ready"
                  : issue.status === "IN_PROGRESS"
                    ? "warning"
                    : "blocked"
              }
              label={issue.status}
            />
          </div>
          <p className="mt-3 text-sm text-prowem-muted">{issue.description}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-prowem-muted">
            <span>Opened {formatDate(issue.createdAt)}</span>
            {issue.resolvedAt ? <span>Resolved {formatDate(issue.resolvedAt)}</span> : null}
            {issue.ticketId ? (
              <Link
                href={`/tickets/${issue.ticketId}`}
                className="text-prowem-accent hover:underline"
              >
                Linked ticket {issue.ticketId}
              </Link>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export function ReportView({ report }: { report: PostEventReport }) {
  return (
    <div className="space-y-8">
      <article className="border border-prowem-border bg-prowem-surface p-6">
        <h3 className="font-display text-2xl tracking-wide">Summary</h3>
        <p className="mt-3 text-prowem-muted">{report.summary}</p>
        <p className="mt-4 text-xs text-prowem-muted">
          Generated {formatDate(report.generatedAt)}
        </p>
      </article>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total issues", value: report.totalIssues },
          { label: "Resolved", value: report.resolvedIssues },
          { label: "Open tickets", value: report.openTickets },
          { label: "P1 count", value: report.p1Count },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border border-prowem-border bg-prowem-elevated p-4"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-prowem-muted">
              {stat.label}
            </p>
            <p className="mt-2 font-display text-4xl text-prowem-accent">{stat.value}</p>
          </div>
        ))}
      </div>

      <article className="border border-prowem-border bg-prowem-surface p-6">
        <h3 className="font-display text-2xl tracking-wide">Improvements</h3>
        <ul className="mt-4 space-y-3">
          {report.improvements.map((item) => (
            <li key={item} className="border-l-2 border-prowem-accent pl-4 text-sm text-prowem-muted">
              {item}
            </li>
          ))}
        </ul>
      </article>

      {report.feedback ? (
        <article className="border border-prowem-border bg-prowem-surface p-6">
          <h3 className="font-display text-2xl tracking-wide">Feedback</h3>
          <p className="mt-3 text-sm text-prowem-muted">
            CSAT {report.feedback.csat ?? "—"} · NPS {report.feedback.nps ?? "—"}
          </p>
          {report.feedback.comment ? (
            <p className="mt-3 text-prowem-text">{report.feedback.comment}</p>
          ) : null}
        </article>
      ) : null}
    </div>
  );
}

export function TicketList({
  tickets,
  basePath = "/tickets",
}: {
  tickets: Ticket[];
  basePath?: string;
}) {
  if (tickets.length === 0) {
    return <p className="text-prowem-muted">No tickets found.</p>;
  }

  return (
    <div className="overflow-hidden border border-prowem-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-prowem-elevated text-xs uppercase tracking-wider text-prowem-muted">
          <tr>
            <th className="px-4 py-3">Priority</th>
            <th className="px-4 py-3">Subject</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Updated</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="border-t border-prowem-border">
              <td className="px-4 py-3">
                <PriorityBadge priority={ticket.priority} />
              </td>
              <td className="px-4 py-3">
                <Link
                  href={`${basePath}/${ticket.id}`}
                  className="font-medium text-prowem-text hover:text-prowem-accent"
                >
                  {ticket.subject}
                </Link>
                <p className="mt-1 text-xs text-prowem-muted">
                  {ticket.category}
                  {ticket.eventId ? ` · ${ticket.eventId}` : ""}
                </p>
              </td>
              <td className="px-4 py-3 text-prowem-muted">
                {ticket.status.replaceAll("_", " ")}
              </td>
              <td className="px-4 py-3 text-prowem-muted">{formatDate(ticket.updatedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
