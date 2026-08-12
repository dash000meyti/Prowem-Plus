import { ButtonLink, SectionHeading } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2400&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(200,245,66,0.12),transparent_40%)]" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-20 pt-32 md:justify-center md:pb-28">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-prowem-accent">
          Event Care
        </p>
        <h1 className="max-w-4xl font-display text-5xl leading-[0.95] tracking-wide text-prowem-text sm:text-6xl md:text-7xl lg:text-8xl">
          YOUR EVENT
          <br />
          IS OUR EVENT.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-prowem-muted md:text-lg">
          A premium care layer for football events — confirm readiness before kickoff,
          stay in control on match day, and improve after the final whistle.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/login">Create Your Event Care →</ButtonLink>
          <ButtonLink href="/login" variant="outline">
            Talk to Our Team
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function PromiseSection() {
  const items = [
    { label: "Before", text: "We test." },
    { label: "During", text: "We monitor." },
    { label: "If something goes wrong", text: "We respond." },
    { label: "After", text: "We help you improve." },
  ];

  return (
    <section id="promise" className="border-t border-prowem-border bg-section-glow py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="The PROWEM Promise"
          title="SOFTWARE + SERVICE + CONFIDENCE"
          subtitle="We don't just provide the software. We stay with you throughout the event."
        />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="border-t border-prowem-accent/40 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-accent">
                {item.label}
              </p>
              <p className="mt-3 font-display text-3xl tracking-wide text-prowem-text">
                {item.text}
              </p>
            </div>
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
    },
    {
      title: "Pre-event Technical Check",
      body: "Data-driven readiness across teams, referees, streaming, live score and more.",
    },
    {
      title: "Staff Training",
      body: "Get your match-day team ready to run Live Score, streaming and publishing.",
    },
    {
      title: "Match-day Monitoring",
      body: "Live Event Control so delays, absences and blockers are visible instantly.",
    },
    {
      title: "Priority Support",
      body: "When a PROWEM service fails, Event Care opens the right ticket with context.",
    },
    {
      title: "Post-event Report",
      body: "See what happened, what was resolved, and what to improve next time.",
    },
  ];

  return (
    <section id="what-you-get" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What you get"
          title="EVERYTHING YOUR EVENT NEEDS TO STAY UNDER CONTROL"
          subtitle="From readiness checks to live operations and support escalation — manage confidence from one Event Care layer."
        />
        <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <article key={item.title}>
              <p className="font-display text-4xl text-prowem-accent/80">
                {String(idx + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl tracking-wide text-prowem-text">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-prowem-muted">{item.body}</p>
            </article>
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
    },
    {
      q: "Are we in control?",
      title: "Live Event Control",
      body: "During the event, manage delays, absences and operational issues in one live view.",
    },
    {
      q: "Who should act?",
      title: "Support Escalation",
      body: "Operational issues stay with the organizer. PROWEM service failures become prioritized support tickets with event context.",
    },
    {
      q: "What can we improve?",
      title: "Post-Event Report",
      body: "After the final whistle, review issues, resolutions and clear improvements for the next event.",
    },
  ];

  return (
    <section id="journey" className="border-y border-prowem-border bg-prowem-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Event Care Journey"
          title="BEFORE. DURING. AFTER."
          subtitle="A continuous care loop designed around the event lifecycle — not a standalone ticket form."
        />
        <div className="mt-16 space-y-10">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className="grid items-start gap-6 border-b border-prowem-border pb-10 last:border-0 md:grid-cols-[120px_1fr]"
            >
              <p className="font-display text-5xl text-prowem-accent">
                {String(idx + 1).padStart(2, "0")}
              </p>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-prowem-accent">
                  {step.q}
                </p>
                <h3 className="mt-2 font-display text-3xl tracking-wide md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-2xl text-prowem-muted">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OverviewSection() {
  return (
    <section id="overview" className="relative overflow-hidden py-24">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-prowem-bg via-prowem-bg/90 to-prowem-bg" />
      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <SectionHeading
          eyebrow="Build your event's confidence"
          title="YOUR EVENT DESERVES A CHAMPION'S STAGE."
          subtitle="Give organizers one place to understand real event status and connect operations to support — without building a full CRM."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/login">Open Event Care Dashboard →</ButtonLink>
          <ButtonLink href="/help" variant="outline">
            Visit Help Center
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function ResponsiveSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Responsive by design"
          title="YOUR EVENT ON EVERY SCREEN"
          subtitle="Organizers and support agents get a seamless Event Care experience across desktop and mobile."
        />
        <div className="mt-14 overflow-hidden rounded-sm border border-prowem-border bg-prowem-elevated">
          <div className="grid md:grid-cols-3">
            {[
              { title: "Readiness", text: "Know blockers before kickoff." },
              { title: "Live Control", text: "Act while the event is live." },
              { title: "Support Link", text: "Escalate PROWEM issues with context." },
            ].map((item) => (
              <div
                key={item.title}
                className="border-b border-prowem-border p-8 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
              >
                <h3 className="font-display text-2xl tracking-wide">{item.title}</h3>
                <p className="mt-3 text-sm text-prowem-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
