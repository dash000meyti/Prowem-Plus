import type {
  Customer,
  Event,
  Feedback,
  Incident,
  LiveMatchState,
  OperationalIssue,
  PostEventReport,
  ReadinessCheck,
  ServiceStatus,
  Ticket,
  User,
} from "@/lib/types";

/**
 * Demo scenario (Vienna Youth Cup 2026):
 * 1. One team missing Payment Verification → blocked → resolved → Event Ready
 * 2. Match starts → referee absent → Operational Issue
 * 3. Streaming fails → automatic P1 Support Ticket with event context
 * 4. After event → Post-Event Report
 */

export const customers: Customer[] = [
  {
    id: "cust_vienna_fc",
    company: "Vienna Youth Football Association",
    club: "Vienna United",
    contacts: ["office@viennaunited.at", "+43 1 555 0100"],
    plan: "Event Care Premium",
    status: "ACTIVE",
  },
  {
    id: "cust_zurich",
    company: "Zurich Grassroots Events",
    club: "FC Zurich Youth",
    contacts: ["events@fcz-youth.ch"],
    plan: "Software + Event Care",
    status: "PILOT",
  },
];

export const users: User[] = [
  {
    id: "user_organizer",
    customerId: "cust_vienna_fc",
    name: "Anna Keller",
    email: "anna@viennaunited.at",
    role: "ORGANIZER",
    permissions: ["tickets:create", "events:view", "readiness:view"],
    lastLogin: "2026-08-12T08:00:00Z",
  },
  {
    id: "user_agent",
    name: "Marco Steiner",
    email: "marco@prowem.com",
    role: "SUPPORT_AGENT",
    permissions: ["tickets:manage", "tickets:internal", "incidents:view"],
    lastLogin: "2026-08-12T07:30:00Z",
  },
  {
    id: "user_am",
    name: "Lisa Hoffmann",
    email: "lisa@prowem.com",
    role: "ACCOUNT_MANAGER",
    permissions: ["customers:view", "events:view", "tickets:view", "feedback:view"],
    lastLogin: "2026-08-12T07:00:00Z",
  },
];

export const events: Event[] = [
  {
    id: "evt_vienna_youth_2026",
    customerId: "cust_vienna_fc",
    name: "Vienna Youth Cup 2026",
    venue: "Ernst-Happel-Stadion Training Grounds, Vienna",
    startAt: "2026-08-15T08:00:00Z",
    endAt: "2026-08-17T20:00:00Z",
    status: "LIVE",
    description:
      "Three-day youth tournament with live scoring, streaming and Event Care coverage.",
  },
  {
    id: "evt_zurich_summer",
    customerId: "cust_zurich",
    name: "Zurich Summer League Finals",
    venue: "Letzigrund Annex, Zurich",
    startAt: "2026-09-05T09:00:00Z",
    endAt: "2026-09-06T18:00:00Z",
    status: "SETUP",
    description: "Two-day finals weekend currently in setup and readiness phase.",
  },
  {
    id: "evt_vienna_spring",
    customerId: "cust_vienna_fc",
    name: "Vienna Spring Showcase 2026",
    venue: "Generali Arena Side Pitch, Vienna",
    startAt: "2026-04-12T09:00:00Z",
    endAt: "2026-04-13T19:00:00Z",
    status: "COMPLETED",
    description: "Completed showcase used for post-event reporting demo.",
  },
];

export const readinessChecks: ReadinessCheck[] = [
  // Vienna Youth Cup — mostly ready, payment was blocked then cleared
  {
    id: "rc_vy_teams",
    eventId: "evt_vienna_youth_2026",
    checkType: "TEAMS",
    status: "ready",
    lastCheckedAt: "2026-08-14T18:00:00Z",
    message: "16 of 16 teams confirmed.",
  },
  {
    id: "rc_vy_players",
    eventId: "evt_vienna_youth_2026",
    checkType: "PLAYERS",
    status: "ready",
    lastCheckedAt: "2026-08-14T18:00:00Z",
    message: "Squad lists verified for all teams.",
  },
  {
    id: "rc_vy_fixtures",
    eventId: "evt_vienna_youth_2026",
    checkType: "FIXTURES",
    status: "ready",
    lastCheckedAt: "2026-08-14T18:00:00Z",
    message: "Full fixture grid published.",
  },
  {
    id: "rc_vy_venues",
    eventId: "evt_vienna_youth_2026",
    checkType: "VENUES",
    status: "ready",
    lastCheckedAt: "2026-08-14T17:30:00Z",
    message: "Pitches A–D allocated and checked.",
  },
  {
    id: "rc_vy_referees",
    eventId: "evt_vienna_youth_2026",
    checkType: "REFEREES",
    status: "warning",
    lastCheckedAt: "2026-08-15T07:45:00Z",
    errorCode: "REF_PARTIAL",
    message: "One referee marked late for Pitch B opener.",
  },
  {
    id: "rc_vy_live",
    eventId: "evt_vienna_youth_2026",
    checkType: "LIVE_SCORING",
    status: "ready",
    lastCheckedAt: "2026-08-15T07:00:00Z",
    message: "Live Score devices online.",
  },
  {
    id: "rc_vy_stream",
    eventId: "evt_vienna_youth_2026",
    checkType: "STREAMING",
    status: "blocked",
    lastCheckedAt: "2026-08-15T10:12:00Z",
    errorCode: "STREAM_OUTAGE",
    message: "Primary stream ingest unreachable on Pitch A.",
  },
  {
    id: "rc_vy_graphics",
    eventId: "evt_vienna_youth_2026",
    checkType: "GRAPHICS",
    status: "ready",
    lastCheckedAt: "2026-08-14T16:00:00Z",
    message: "Matchday templates approved.",
  },
  {
    id: "rc_vy_payment",
    eventId: "evt_vienna_youth_2026",
    checkType: "PAYMENT_VERIFICATION",
    status: "ready",
    lastCheckedAt: "2026-08-14T12:00:00Z",
    message: "FC Donaustadt payment verified (was blocked).",
    metadata: { previouslyBlocked: true, team: "FC Donaustadt" },
  },
  // Zurich — setup with blockers
  {
    id: "rc_zh_teams",
    eventId: "evt_zurich_summer",
    checkType: "TEAMS",
    status: "warning",
    lastCheckedAt: "2026-08-10T10:00:00Z",
    message: "2 of 8 teams still pending roster upload.",
  },
  {
    id: "rc_zh_players",
    eventId: "evt_zurich_summer",
    checkType: "PLAYERS",
    status: "warning",
    lastCheckedAt: "2026-08-10T10:00:00Z",
    message: "Player IDs incomplete for 2 teams.",
  },
  {
    id: "rc_zh_fixtures",
    eventId: "evt_zurich_summer",
    checkType: "FIXTURES",
    status: "ready",
    lastCheckedAt: "2026-08-09T14:00:00Z",
  },
  {
    id: "rc_zh_venues",
    eventId: "evt_zurich_summer",
    checkType: "VENUES",
    status: "ready",
    lastCheckedAt: "2026-08-09T14:00:00Z",
  },
  {
    id: "rc_zh_referees",
    eventId: "evt_zurich_summer",
    checkType: "REFEREES",
    status: "blocked",
    lastCheckedAt: "2026-08-11T09:00:00Z",
    errorCode: "REF_UNASSIGNED",
    message: "Finals referees not yet assigned.",
  },
  {
    id: "rc_zh_live",
    eventId: "evt_zurich_summer",
    checkType: "LIVE_SCORING",
    status: "ready",
    lastCheckedAt: "2026-08-08T11:00:00Z",
  },
  {
    id: "rc_zh_stream",
    eventId: "evt_zurich_summer",
    checkType: "STREAMING",
    status: "ready",
    lastCheckedAt: "2026-08-08T11:00:00Z",
  },
  {
    id: "rc_zh_graphics",
    eventId: "evt_zurich_summer",
    checkType: "GRAPHICS",
    status: "ready",
    lastCheckedAt: "2026-08-08T11:00:00Z",
  },
  {
    id: "rc_zh_payment",
    eventId: "evt_zurich_summer",
    checkType: "PAYMENT_VERIFICATION",
    status: "blocked",
    lastCheckedAt: "2026-08-11T08:00:00Z",
    errorCode: "PAY_PENDING",
    message: "FC Winterthur Youth has not completed payment verification.",
    metadata: { team: "FC Winterthur Youth" },
  },
  // Spring showcase — all ready historically
  {
    id: "rc_sp_teams",
    eventId: "evt_vienna_spring",
    checkType: "TEAMS",
    status: "ready",
    lastCheckedAt: "2026-04-11T18:00:00Z",
  },
  {
    id: "rc_sp_players",
    eventId: "evt_vienna_spring",
    checkType: "PLAYERS",
    status: "ready",
    lastCheckedAt: "2026-04-11T18:00:00Z",
  },
  {
    id: "rc_sp_fixtures",
    eventId: "evt_vienna_spring",
    checkType: "FIXTURES",
    status: "ready",
    lastCheckedAt: "2026-04-11T18:00:00Z",
  },
  {
    id: "rc_sp_venues",
    eventId: "evt_vienna_spring",
    checkType: "VENUES",
    status: "ready",
    lastCheckedAt: "2026-04-11T18:00:00Z",
  },
  {
    id: "rc_sp_referees",
    eventId: "evt_vienna_spring",
    checkType: "REFEREES",
    status: "ready",
    lastCheckedAt: "2026-04-11T18:00:00Z",
  },
  {
    id: "rc_sp_live",
    eventId: "evt_vienna_spring",
    checkType: "LIVE_SCORING",
    status: "ready",
    lastCheckedAt: "2026-04-11T18:00:00Z",
  },
  {
    id: "rc_sp_stream",
    eventId: "evt_vienna_spring",
    checkType: "STREAMING",
    status: "ready",
    lastCheckedAt: "2026-04-11T18:00:00Z",
  },
  {
    id: "rc_sp_graphics",
    eventId: "evt_vienna_spring",
    checkType: "GRAPHICS",
    status: "ready",
    lastCheckedAt: "2026-04-11T18:00:00Z",
  },
  {
    id: "rc_sp_payment",
    eventId: "evt_vienna_spring",
    checkType: "PAYMENT_VERIFICATION",
    status: "ready",
    lastCheckedAt: "2026-04-11T18:00:00Z",
  },
];

export const liveMatches: LiveMatchState[] = [
  {
    id: "match_vy_a1",
    eventId: "evt_vienna_youth_2026",
    matchLabel: "Pitch A — Semi Final 1",
    kickoffAt: "2026-08-15T10:00:00Z",
    status: "LIVE",
    homeTeam: "Vienna United U15",
    awayTeam: "FC Donaustadt U15",
    refereePresent: true,
    homeTeamPresent: true,
    awayTeamPresent: true,
    liveScoreOk: true,
    streamingOk: false,
    notes: "Streaming ingest failed at 10:12 — P1 ticket opened.",
  },
  {
    id: "match_vy_b1",
    eventId: "evt_vienna_youth_2026",
    matchLabel: "Pitch B — Semi Final 2",
    kickoffAt: "2026-08-15T10:00:00Z",
    status: "DELAYED",
    delayMinutes: 15,
    homeTeam: "Rapid Vienna Youth",
    awayTeam: "Austria Wien Academy",
    refereePresent: false,
    homeTeamPresent: true,
    awayTeamPresent: true,
    liveScoreOk: true,
    streamingOk: true,
    notes: "Referee absent — managed as operational issue.",
  },
  {
    id: "match_vy_c1",
    eventId: "evt_vienna_youth_2026",
    matchLabel: "Pitch C — Placement",
    kickoffAt: "2026-08-15T11:30:00Z",
    status: "SCHEDULED",
    homeTeam: "First Vienna U14",
    awayTeam: "Admira Youth",
    refereePresent: true,
    homeTeamPresent: false,
    awayTeamPresent: true,
    liveScoreOk: true,
    streamingOk: true,
    notes: "Home team not yet checked in.",
  },
];

export const operationalIssues: OperationalIssue[] = [
  {
    id: "issue_pay_donaustadt",
    eventId: "evt_vienna_youth_2026",
    kind: "OPERATIONAL",
    title: "Payment verification missing — FC Donaustadt",
    description:
      "Team could not be marked Event Ready until payment verification completed. Resolved before kickoff.",
    status: "RESOLVED",
    createdAt: "2026-08-13T09:00:00Z",
    resolvedAt: "2026-08-14T12:00:00Z",
    relatedCheckType: "PAYMENT_VERIFICATION",
  },
  {
    id: "issue_ref_absent",
    eventId: "evt_vienna_youth_2026",
    kind: "OPERATIONAL",
    title: "Referee absent — Pitch B Semi Final 2",
    description:
      "Assigned referee did not arrive. Organizer reassigned backup referee from Pitch D.",
    status: "IN_PROGRESS",
    createdAt: "2026-08-15T09:50:00Z",
    relatedCheckType: "REFEREES",
  },
  {
    id: "issue_stream_outage",
    eventId: "evt_vienna_youth_2026",
    kind: "PROWEM_SERVICE",
    title: "Streaming outage — Pitch A ingest",
    description:
      "Primary stream ingest unreachable. Escalated automatically to PROWEM Support as P1 with full event context.",
    status: "OPEN",
    createdAt: "2026-08-15T10:12:00Z",
    ticketId: "tkt_p1_stream",
    relatedCheckType: "STREAMING",
  },
  {
    id: "issue_zh_payment",
    eventId: "evt_zurich_summer",
    kind: "OPERATIONAL",
    title: "Payment verification pending — FC Winterthur Youth",
    description: "Blocks overall Event Ready status until cleared.",
    status: "OPEN",
    createdAt: "2026-08-11T08:00:00Z",
    relatedCheckType: "PAYMENT_VERIFICATION",
  },
];

export const services: ServiceStatus[] = [
  {
    serviceId: "svc_streaming",
    name: "Streaming",
    currentStatus: "outage",
    lastCheckedAt: "2026-08-15T10:15:00Z",
    uptime: 98.2,
  },
  {
    serviceId: "svc_live_score",
    name: "Live Score",
    currentStatus: "operational",
    lastCheckedAt: "2026-08-15T10:15:00Z",
    uptime: 99.7,
  },
  {
    serviceId: "svc_graphics",
    name: "Graphics Engine",
    currentStatus: "operational",
    lastCheckedAt: "2026-08-15T10:15:00Z",
    uptime: 99.9,
  },
  {
    serviceId: "svc_event_app",
    name: "Event App",
    currentStatus: "degraded",
    lastCheckedAt: "2026-08-15T10:15:00Z",
    uptime: 99.1,
  },
];

export const incidents: Incident[] = [
  {
    id: "inc_stream_pitch_a",
    serviceId: "svc_streaming",
    eventId: "evt_vienna_youth_2026",
    severity: "critical",
    startedAt: "2026-08-15T10:12:00Z",
    publicMessage:
      "Streaming ingest for Pitch A is currently unavailable. Engineering is investigating.",
    status: "ACTIVE",
  },
  {
    id: "inc_event_app_cache",
    serviceId: "svc_event_app",
    severity: "minor",
    startedAt: "2026-08-15T08:00:00Z",
    resolvedAt: "2026-08-15T08:40:00Z",
    publicMessage: "Intermittent cache delay on event pages — resolved.",
    status: "RESOLVED",
  },
];

export const tickets: Ticket[] = [
  {
    id: "tkt_p1_stream",
    customerId: "cust_vienna_fc",
    userId: "user_organizer",
    eventId: "evt_vienna_youth_2026",
    category: "STREAMING",
    subcategory: "Ingest failure",
    priority: "P1",
    status: "IN_PROGRESS",
    assigneeId: "user_agent",
    team: "Match-Day Support",
    slaDueAt: "2026-08-15T10:27:00Z",
    subject: "Pitch A streaming ingest down during live semi-final",
    description:
      "Primary stream ingest unreachable since 10:12. Live match on Pitch A continues; broadcast is dark. Auto-escalated from Event Care with full event context.",
    createdAt: "2026-08-15T10:12:30Z",
    updatedAt: "2026-08-15T10:14:00Z",
    incidentId: "inc_stream_pitch_a",
    affectedService: "Streaming",
    internalNote: "Engineering bridged. Failover ingest testing in progress.",
  },
  {
    id: "tkt_p3_graphics",
    customerId: "cust_vienna_fc",
    userId: "user_organizer",
    eventId: "evt_vienna_youth_2026",
    category: "GRAPHICS",
    subcategory: "Template tweak",
    priority: "P3",
    status: "WAITING",
    assigneeId: "user_agent",
    team: "Content Support",
    slaDueAt: "2026-08-15T18:00:00Z",
    subject: "Adjust sponsor logo placement on result graphics",
    description: "Need sponsor logo moved to bottom-right for all result cards.",
    createdAt: "2026-08-14T15:00:00Z",
    updatedAt: "2026-08-14T16:20:00Z",
    customerNote: "Waiting on final sponsor asset from organizer.",
  },
  {
    id: "tkt_p2_setup",
    customerId: "cust_zurich",
    userId: "user_am",
    eventId: "evt_zurich_summer",
    category: "EVENT_SETUP",
    subcategory: "Referee assignment",
    priority: "P2",
    status: "OPEN",
    team: "Customer Success",
    slaDueAt: "2026-08-12T17:00:00Z",
    subject: "Help assigning finals referees before readiness deadline",
    description:
      "Organizer needs guidance to complete referee assignments so readiness can move from blocked to ready.",
    createdAt: "2026-08-11T09:30:00Z",
    updatedAt: "2026-08-11T09:30:00Z",
  },
  {
    id: "tkt_resolved_spring",
    customerId: "cust_vienna_fc",
    userId: "user_organizer",
    eventId: "evt_vienna_spring",
    category: "LIVE_SCORE",
    subcategory: "Device sync",
    priority: "P2",
    status: "RESOLVED",
    assigneeId: "user_agent",
    team: "Match-Day Support",
    slaDueAt: "2026-04-12T11:00:00Z",
    subject: "Live Score tablet offline on Pitch 2",
    description: "Tablet lost sync mid-match; needed remote reset.",
    createdAt: "2026-04-12T10:20:00Z",
    updatedAt: "2026-04-12T10:45:00Z",
    resolvedAt: "2026-04-12T10:45:00Z",
    resolution: "Remote device reset and re-paired. Scores recovered.",
    resolutionCode: "DEVICE_RESET",
  },
];

export const feedbackItems: Feedback[] = [
  {
    id: "fb_spring",
    customerId: "cust_vienna_fc",
    eventId: "evt_vienna_spring",
    ticketId: "tkt_resolved_spring",
    csat: 5,
    nps: 9,
    comment: "Fast response on match day. Want clearer readiness warnings next time.",
    createdAt: "2026-04-14T10:00:00Z",
  },
];

export const postEventReports: PostEventReport[] = [
  {
    eventId: "evt_vienna_spring",
    summary:
      "Vienna Spring Showcase ran with one Live Score device incident that was resolved in 25 minutes. Overall Event Care coverage kept the organizer in control before, during and after the event.",
    totalIssues: 2,
    resolvedIssues: 2,
    openTickets: 0,
    p1Count: 0,
    improvements: [
      "Run streaming failover test 24h before kickoff",
      "Add payment verification reminder 72h before Event Ready deadline",
      "Pre-assign backup referees for every pitch",
    ],
    feedback: feedbackItems[0],
    generatedAt: "2026-04-14T12:00:00Z",
  },
  {
    eventId: "evt_vienna_youth_2026",
    summary:
      "Live snapshot: payment blocker cleared pre-event; referee absence managed operationally; streaming outage escalated as P1. Full report available after event close.",
    totalIssues: 3,
    resolvedIssues: 1,
    openTickets: 2,
    p1Count: 1,
    improvements: [
      "Keep streaming failover hot during semi-finals",
      "Confirm referee check-in 60 minutes before kickoff",
      "Surface service incidents on Live Control automatically",
    ],
    generatedAt: "2026-08-15T12:00:00Z",
  },
];

export const helpFaqs = [
  {
    id: "faq_1",
    question: "What is Event Care?",
    answer:
      "Event Care is PROWEM’s premium service layer that helps you confirm readiness before the event, stay in control during match day, escalate PROWEM service problems to Support, and improve with a post-event report.",
  },
  {
    id: "faq_2",
    question: "When does a problem become a Support ticket?",
    answer:
      "Operational issues (missing referee, delayed kickoff, team no-show) stay in Live Event Control. If the problem is a PROWEM service (Streaming, Live Score, Graphics), Event Care opens a Support ticket with the right priority and event context.",
  },
  {
    id: "faq_3",
    question: "What do readiness statuses mean?",
    answer:
      "Ready means the check passed. Warning means attention is needed but the event can still proceed. Blocked means something must be fixed before Event Ready.",
  },
  {
    id: "faq_4",
    question: "How are P1 tickets handled?",
    answer:
      "P1 is for live-event blockers. Match-day escalation attaches event context, notifies Support immediately, and starts the SLA timer.",
  },
];
