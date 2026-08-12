import Image from "next/image";
import { ButtonLink, GlassCard, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/utils";

export function Hero() {
  const pillars = [
    { label: "Event Care", active: true },
    { label: "Readiness", active: false },
    { label: "Live Control", active: false },
    { label: "Support", active: false },
  ];

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <Image
        src="/images/bg-broadcast-dark.png"
        alt=""
        fill
        priority
        className="object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(57,255,106,0.22),transparent_45%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-prowem-bg via-transparent to-black/50" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-8 px-4 pb-14 pt-10 sm:gap-10 sm:px-6 sm:pb-16 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.28em] text-prowem-accent sm:mb-4 sm:text-xs sm:tracking-[0.3em]">
            05 Event Care
          </p>
          <h1 className="font-display text-[2.6rem] font-bold uppercase leading-[0.95] tracking-wide text-white xs:text-5xl sm:text-6xl md:text-7xl">
            YOUR EVENT
            <br />
            <span className="text-prowem-accent text-glow-green">IS OUR EVENT.</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/70 sm:mt-6 md:text-base">
            A premium care layer for football events — confirm readiness before kickoff,
            stay in control on match day, and improve after the final whistle.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
            {pillars.map((item) => (
              <div
                key={item.label}
                className={cn(
                  "glass-panel flex min-w-0 flex-col items-center gap-2 px-3 py-3 text-center sm:min-w-[120px] sm:px-4",
                  item.active && "neon-border-green",
                )}
              >
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    item.active ? "bg-prowem-accent shadow-glow-sm" : "bg-white/30",
                  )}
                />
                <span className="text-[10px] font-semibold uppercase tracking-wide text-white/80 sm:text-[11px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <ButtonLink href="/login" className="w-full sm:w-auto">
              Start your journey
            </ButtonLink>
            <ButtonLink href="/login" variant="ghost" className="w-full sm:w-auto">
              Talk to Our Team
            </ButtonLink>
          </div>
        </div>

        <div className="relative hidden min-h-[420px] lg:block">
          <div className="absolute inset-0 animate-pulse-glow rounded-full bg-[radial-gradient(circle,rgba(57,255,106,0.2),transparent_65%)]" />
          <GlassCard glow="green" className="absolute left-6 top-8 w-56 animate-float p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-prowem-accent">
              Live Event
            </p>
            <p className="mt-1 text-sm font-semibold">Vienna Youth Cup</p>
            <p className="mt-1 text-xs text-prowem-muted">Pitch A · Semi Final</p>
          </GlassCard>
          <GlassCard glow="coral" className="absolute right-2 top-28 w-52 animate-float-delayed p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-prowem-coral">
              Alert
            </p>
            <p className="mt-1 text-sm font-semibold">Streaming P1</p>
            <p className="mt-1 text-xs text-prowem-muted">Auto-escalated to Support</p>
          </GlassCard>
          <GlassCard glow="cyan" className="absolute bottom-16 left-16 w-60 animate-float p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-prowem-cyan">
              Readiness
            </p>
            <p className="mt-1 text-sm font-semibold">7 ready · 1 warning · 1 blocked</p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export function PromiseSection() {
  const items = [
    { label: "Before", text: "We test.", glow: "green" as const },
    { label: "During", text: "We monitor.", glow: "cyan" as const },
    { label: "If something goes wrong", text: "We respond.", glow: "coral" as const },
    { label: "After", text: "We help you improve.", glow: "purple" as const },
  ];

  return (
    <section id="promise" className="section-aurora relative py-16 sm:py-20 md:py-24">
      <div className="absolute inset-0 bg-aurora" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The PROWEM Promise"
          title="SOFTWARE + SERVICE + CONFIDENCE"
          subtitle="We don't just provide the software. We stay with you throughout the event."
          accentWord="CONFIDENCE"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <GlassCard key={item.label} glow={item.glow} className="p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                {item.label}
              </p>
              <p className="mt-4 font-display text-3xl font-bold uppercase tracking-wide text-white">
                {item.text}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhatYouGet() {
  const items = [
    {
      title: "Dedicated Account Manager",
      body: "A named partner who knows your event, your venues and your priorities.",
      glow: "orange" as const,
      tag: "SETUP",
    },
    {
      title: "Pre-event Technical Check",
      body: "Data-driven readiness across teams, referees, streaming, live score and more.",
      glow: "green" as const,
      tag: "READY",
    },
    {
      title: "Staff Training",
      body: "Get your match-day team ready to run Live Score, streaming and publishing.",
      glow: "cyan" as const,
      tag: "TRAIN",
    },
    {
      title: "Match-day Monitoring",
      body: "Live Event Control so delays, absences and blockers are visible instantly.",
      glow: "coral" as const,
      tag: "LIVE",
    },
    {
      title: "Priority Support",
      body: "When a PROWEM service fails, Event Care opens the right ticket with context.",
      glow: "purple" as const,
      tag: "SUPPORT",
    },
    {
      title: "Post-event Report",
      body: "See what happened, what was resolved, and what to improve next time.",
      glow: "green" as const,
      tag: "REPORT",
    },
  ];

  return (
    <section id="what-you-get" className="relative py-16 sm:py-20 md:py-24">
      <div className="absolute inset-0 opacity-30">
        <Image src="/images/bg-aurora-tech.png" alt="" fill className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-prowem-bg via-prowem-bg/90 to-prowem-bg" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="What you get"
          title="EVERYTHING YOUR EVENT NEEDS TO STAY UNDER CONTROL"
          subtitle="From readiness checks to live operations and support escalation — manage confidence from one Event Care layer."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <GlassCard key={item.title} glow={item.glow} className="p-6">
              <div className="flex items-center justify-between">
                <p className="font-display text-4xl font-bold text-white/25">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <span className="rounded-pill border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-prowem-accent">
                  {item.tag}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-prowem-muted">{item.body}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JourneySection() {
  const steps = [
    {
      q: "Are we ready?",
      title: "Event Readiness",
      body: "See which checks are ready, warning or blocked — teams, players, venues, referees, live score, streaming and graphics.",
      glow: "orange" as const,
    },
    {
      q: "Are we in control?",
      title: "Live Event Control",
      body: "During the event, manage delays, absences and operational issues in one live view.",
      glow: "green" as const,
      active: true,
    },
    {
      q: "Who should act?",
      title: "Support Escalation",
      body: "Operational issues stay with the organizer. PROWEM service failures become prioritized support tickets with event context.",
      glow: "purple" as const,
    },
    {
      q: "What can we improve?",
      title: "Post-Event Report",
      body: "After the final whistle, review issues, resolutions and clear improvements for the next event.",
      glow: "cyan" as const,
    },
  ];

  return (
    <section id="journey" className="relative py-16 sm:py-20 md:py-24">
      <div className="absolute inset-0 bg-aurora opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Event Care Journey"
          title="SEE EVENT CARE IN MOTION"
          subtitle="A continuous care loop designed around the event lifecycle — not a standalone ticket form."
        />
        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <GlassCard
              key={step.title}
              glow={step.active ? "green" : step.glow}
              className={cn(
                "flex min-h-[280px] flex-col p-5 transition",
                step.active && "lg:scale-[1.02]",
              )}
            >
              <p
                className={cn(
                  "font-display text-5xl font-bold",
                  step.active ? "text-prowem-accent text-glow-green" : "text-white/25",
                )}
              >
                {String(idx + 1).padStart(2, "0")}
              </p>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-prowem-coral">
                {step.q}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-prowem-muted">{step.body}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConnectedSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 md:py-24">
      <Image
        src="/images/bg-aurora-tech.png"
        alt=""
        fill
        className="object-cover object-center opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-prowem-bg via-prowem-bg/80 to-prowem-bg" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Manual to Smart"
          title="LEAVE THE OLD WAY. LET EVENT CARE HANDLE THE REST"
          subtitle="From scattered checks and chats to one connected readiness, live control and support layer."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Operations",
              body: "Plan fixtures, teams, venues and results from one connected workflow.",
              glow: "orange" as const,
            },
            {
              n: "02",
              title: "Media",
              body: "Keep streaming and live score health visible while the event is live.",
              glow: "green" as const,
            },
            {
              n: "03",
              title: "Public Experience",
              body: "Escalate PROWEM issues with full event context — and report after.",
              glow: "cyan" as const,
            },
          ].map((item) => (
            <GlassCard key={item.n} glow={item.glow} className="p-6">
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/50">
                {item.n} {item.title}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-prowem-muted">{item.body}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BetaSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 md:py-28">
      <Image
        src="/images/bg-stadium-lights.png"
        alt=""
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-prowem-coral">
          Beta Access
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold uppercase leading-tight tracking-wide text-white sm:text-4xl md:text-6xl">
          PROWEM FOR FREE DURING BETA
        </h2>
        <p className="mt-4 max-w-xl text-sm text-white/75 md:text-base">
          Explore Event Care with mock workflows today — readiness, live control, support
          escalation and post-event reporting.
        </p>
        <div className="mt-8">
          <ButtonLink href="/login" variant="coral" className="w-full sm:w-auto">
            Get started Now
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function ManagedSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 md:py-24">
      <Image
        src="/images/bg-stadium-night.png"
        alt=""
        fill
        className="object-cover object-center opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-prowem-bg" />
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
        <SectionHeading
          eyebrow="Managed Event Execution"
          title="YOUR EVENT, FULLY COVERED BY EVENT CARE"
          subtitle="For organizers who need more than software — readiness before, control during, support when PROWEM services fail, and improvement after."
        />
        <div className="mt-12 grid gap-5 text-left md:grid-cols-2">
          <GlassCard glow="coral" className="p-6">
            <p className="font-display text-xl font-bold uppercase tracking-wide">
              Operational Care
            </p>
            <p className="mt-3 text-sm text-prowem-muted">
              Readiness blockers, referee absences, delays and match-day issues managed in
              Live Event Control.
            </p>
          </GlassCard>
          <GlassCard glow="green" className="p-6">
            <p className="font-display text-xl font-bold uppercase tracking-wide">
              Technology Escalation
            </p>
            <p className="mt-3 text-sm text-prowem-muted">
              Streaming, Live Score and platform incidents escalate into prioritized Support
              tickets with event context.
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export function OverviewSection() {
  const stats = [
    { value: "Before", label: "Are we ready?", glow: "orange" as const },
    { value: "During", label: "Are we in control?", glow: "green" as const },
    { value: "Problem", label: "Who should act?", glow: "purple" as const },
    { value: "After", label: "What can we improve?", glow: "cyan" as const },
  ];

  return (
    <section id="overview" className="relative overflow-hidden py-16 sm:py-20 md:py-24">
      <Image
        src="/images/bg-stadium-night.png"
        alt=""
        fill
        className="object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-prowem-bg via-black/70 to-prowem-bg" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <GlassCard key={stat.value} glow={stat.glow} className="p-4 sm:p-5">
              <p className="font-display text-xl font-bold uppercase text-prowem-accent text-glow-green sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80 sm:text-xs sm:tracking-[0.18em]">
                {stat.label}
              </p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-12 text-center sm:mt-16">
          <SectionHeading
            eyebrow="Ready to start?"
            title="BUILD, STREAM AND GROW WITH EVENT CARE"
            subtitle="Create confidence around every football event through one connected care layer."
          />
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/login" variant="coral" className="w-full sm:w-auto">
              Get started Now
            </ButtonLink>
            <ButtonLink href="/login" variant="ghost" className="w-full sm:w-auto">
              Open Dashboard
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
