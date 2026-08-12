/** Domain types aligned with PROWEM Customer Experience & Support Strategy PDF */

export type UserRole =
  | "ORGANIZER"
  | "SUPPORT_AGENT"
  | "SUPPORT_LEAD"
  | "ACCOUNT_MANAGER"
  | "ADMIN";

export type CustomerStatus = "ACTIVE" | "PILOT" | "CHURNED" | "ONBOARDING";

export type EventStatus =
  | "DRAFT"
  | "SETUP"
  | "READY"
  | "LIVE"
  | "COMPLETED"
  | "CANCELLED";

export type ReadinessStatus = "ready" | "warning" | "blocked";

export type ReadinessCheckType =
  | "TEAMS"
  | "PLAYERS"
  | "FIXTURES"
  | "VENUES"
  | "REFEREES"
  | "LIVE_SCORING"
  | "STREAMING"
  | "GRAPHICS"
  | "PAYMENT_VERIFICATION";

export type TicketPriority = "P1" | "P2" | "P3" | "P4";

export type TicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "WAITING"
  | "RESOLVED"
  | "REOPENED";

export type TicketCategory =
  | "STREAMING"
  | "LIVE_SCORE"
  | "GRAPHICS"
  | "EVENT_SETUP"
  | "ACCOUNT"
  | "OPERATIONS"
  | "OTHER";

export type ServiceHealth = "operational" | "degraded" | "outage";

export type IncidentSeverity = "critical" | "major" | "minor";

export type IssueKind = "OPERATIONAL" | "PROWEM_SERVICE";

export type IssueStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";

export interface Customer {
  id: string;
  company: string;
  club?: string;
  contacts: string[];
  plan: string;
  status: CustomerStatus;
}

export interface User {
  id: string;
  customerId?: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: string[];
  lastLogin?: string;
}

export interface Event {
  id: string;
  customerId: string;
  name: string;
  venue: string;
  startAt: string;
  endAt: string;
  status: EventStatus;
  description?: string;
}

export interface ReadinessCheck {
  id: string;
  eventId: string;
  checkType: ReadinessCheckType;
  status: ReadinessStatus;
  lastCheckedAt: string;
  errorCode?: string;
  message?: string;
  metadata?: Record<string, unknown>;
}

export interface Ticket {
  id: string;
  customerId: string;
  userId: string;
  eventId?: string;
  category: TicketCategory;
  subcategory?: string;
  priority: TicketPriority;
  status: TicketStatus;
  assigneeId?: string;
  team?: string;
  slaDueAt?: string;
  subject: string;
  description: string;
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  resolution?: string;
  resolutionCode?: string;
  internalNote?: string;
  customerNote?: string;
  incidentId?: string;
  affectedService?: string;
}

export interface ServiceStatus {
  serviceId: string;
  name: string;
  currentStatus: ServiceHealth;
  lastCheckedAt: string;
  uptime: number;
}

export interface Incident {
  id: string;
  serviceId: string;
  eventId?: string;
  severity: IncidentSeverity;
  startedAt: string;
  resolvedAt?: string;
  publicMessage: string;
  status: "ACTIVE" | "RESOLVED";
}

export interface Feedback {
  id: string;
  customerId: string;
  eventId?: string;
  ticketId?: string;
  csat?: number;
  nps?: number;
  comment?: string;
  createdAt: string;
}

export interface OperationalIssue {
  id: string;
  eventId: string;
  kind: IssueKind;
  title: string;
  description: string;
  status: IssueStatus;
  createdAt: string;
  resolvedAt?: string;
  ticketId?: string;
  relatedCheckType?: ReadinessCheckType;
}

export interface LiveMatchState {
  id: string;
  eventId: string;
  matchLabel: string;
  kickoffAt: string;
  status: "SCHEDULED" | "DELAYED" | "LIVE" | "FINISHED";
  delayMinutes?: number;
  homeTeam: string;
  awayTeam: string;
  refereePresent: boolean;
  homeTeamPresent: boolean;
  awayTeamPresent: boolean;
  liveScoreOk: boolean;
  streamingOk: boolean;
  notes?: string;
}

export interface PostEventReport {
  eventId: string;
  summary: string;
  totalIssues: number;
  resolvedIssues: number;
  openTickets: number;
  p1Count: number;
  improvements: string[];
  feedback?: Feedback;
  generatedAt: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  customerId?: string;
}
