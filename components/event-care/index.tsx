import Link from "next/link";
import { StatusBadge, PriorityBadge, GlassCard } from "@/components/ui";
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

function glowForStatus(
  status: string,
): "green" | "orange" | "coral" | "cyan" | "none" {
  if (status === "ready" || status === "RESOLVED" || status === "FINISHED") return "green";
  if (status === "warning" || status === "DELAYED" || status === "IN_PROGRESS") return "orange";
  if (status === "blocked" || status === "OPEN" || status === "LIVE") return "coral";
  return "cyan";
}

export function EventNav({ eventId, active }: { eventId: string; active: string }) {
  const items = [
    { href: `/events/${eventId}/readiness`, key: "readiness", label: "Readiness" },
    { href: `/events/${eventId}/live`, key: "live", label: "Live Control" },
    { href: `/events/${eventId}/issues`, key: "issues", label: "Issues" },
    { href: `/events/${eventId}/report`, key: "report", label: "Report" },
  ];

  return (
    <div className="-mx-4 mb-8 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
      <div className="flex min-w-max gap-2 sm:min-w-0 sm:flex-wrap">
        {items.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={
              active === item.key
                ? "rounded-pill bg-prowem-accent px-4 py-2.5 text-sm font-semibold text-black shadow-glow-sm"
                : "glass-panel rounded-pill px-4 py-2.5 text-sm text-white/70 hover:text-white"
            }
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function EventHeader({ event }: { event: Event }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-prowem-accent">
        Event Care
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold uppercase tracking-wide sm:text-4xl md:text-5xl">
            {event.name}
          </h1>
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
          <GlassCard
            key={check.id}
            glow={glowForStatus(check.status)}
            className="p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl font-bold uppercase tracking-wide">
                {checkLabels[check.checkType] ?? check.checkType}
              </h3>
              <StatusBadge status={check.status} label={check.status} />
            </div>
            {check.message ? (
              <p className="mt-3 text-sm text-prowem-muted">{check.message}</p>
            ) : null}
            <p className="mt-3 text-xs text-white/40">
              Checked {formatDate(check.lastCheckedAt)}
              {check.errorCode ? ` · ${check.errorCode}` : ""}
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function LiveControlBoard({ matches }: { matches: LiveMatchState[] }) {
  return (
    <div className="space-y-4">
      {matches.map((match) => (
        <GlassCard
          key={match.id}
          glow={glowForStatus(match.status)}
          className="p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                {match.matchLabel}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide">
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
        </GlassCard>
      ))}
    </div>
  );
}

export function IssueList({ issues }: { issues: OperationalIssue[] }) {
  return (
    <div className="space-y-4">
      {issues.map((issue) => (
        <GlassCard
          key={issue.id}
          glow={issue.kind === "PROWEM_SERVICE" ? "coral" : "orange"}
          className="p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-prowem-accent">
                {issue.kind === "PROWEM_SERVICE" ? "PROWEM Service" : "Operational"}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide">
                {issue.title}
              </h3>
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
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-white/45">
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
        </GlassCard>
      ))}
    </div>
  );
}

export function ReportView({ report }: { report: PostEventReport }) {
  return (
    <div className="space-y-6">
      <GlassCard glow="green" className="p-6">
        <h3 className="font-display text-2xl font-bold uppercase tracking-wide">Summary</h3>
        <p className="mt-3 text-prowem-muted">{report.summary}</p>
        <p className="mt-4 text-xs text-white/40">
          Generated {formatDate(report.generatedAt)}
        </p>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total issues", value: report.totalIssues, glow: "orange" as const },
          { label: "Resolved", value: report.resolvedIssues, glow: "green" as const },
          { label: "Open tickets", value: report.openTickets, glow: "cyan" as const },
          { label: "P1 count", value: report.p1Count, glow: "coral" as const },
        ].map((stat) => (
          <GlassCard key={stat.label} glow={stat.glow} className="p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">{stat.label}</p>
            <p className="mt-2 font-display text-4xl font-bold text-prowem-accent text-glow-green">
              {stat.value}
            </p>
          </GlassCard>
        ))}
      </div>

      <GlassCard glow="purple" className="p-6">
        <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
          Improvements
        </h3>
        <ul className="mt-4 space-y-3">
          {report.improvements.map((item) => (
            <li
              key={item}
              className="border-l-2 border-prowem-accent pl-4 text-sm text-prowem-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </GlassCard>

      {report.feedback ? (
        <GlassCard glow="cyan" className="p-6">
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
            Feedback
          </h3>
          <p className="mt-3 text-sm text-prowem-muted">
            CSAT {report.feedback.csat ?? "—"} · NPS {report.feedback.nps ?? "—"}
          </p>
          {report.feedback.comment ? (
            <p className="mt-3 text-white">{report.feedback.comment}</p>
          ) : null}
        </GlassCard>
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
    <>
      <div className="space-y-3 md:hidden">
        {tickets.map((ticket) => (
          <Link
            key={ticket.id}
            href={`${basePath}/${ticket.id}`}
            className="glass-panel block p-4 transition active:bg-white/10"
          >
            <div className="flex items-center justify-between gap-3">
              <PriorityBadge priority={ticket.priority} />
              <span className="text-xs text-prowem-muted">
                {ticket.status.replaceAll("_", " ")}
              </span>
            </div>
            <p className="mt-3 font-medium text-white">{ticket.subject}</p>
            <p className="mt-1 text-xs text-prowem-muted">
              {ticket.category}
              {ticket.eventId ? ` · ${ticket.eventId}` : ""}
            </p>
            <p className="mt-2 text-xs text-white/40">{formatDate(ticket.updatedAt)}</p>
          </Link>
        ))}
      </div>

      <div className="glass-panel hidden overflow-hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-wider text-white/50">
              <tr>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Updated</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="border-t border-white/10">
                  <td className="px-4 py-3">
                    <PriorityBadge priority={ticket.priority} />
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`${basePath}/${ticket.id}`}
                      className="font-medium text-white hover:text-prowem-accent"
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
                  <td className="px-4 py-3 text-prowem-muted">
                    {formatDate(ticket.updatedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
