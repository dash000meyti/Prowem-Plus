import Link from "next/link";
import { cn } from "@/lib/utils";

export function StatusBadge({
  status,
  label,
}: {
  status: "ready" | "warning" | "blocked" | "success" | "danger" | "info" | "neutral";
  label: string;
}) {
  const styles: Record<string, string> = {
    ready: "bg-prowem-accent/10 text-prowem-accent border-prowem-accent/40 shadow-glow-sm",
    success: "bg-prowem-accent/10 text-prowem-accent border-prowem-accent/40 shadow-glow-sm",
    warning: "bg-prowem-orange/10 text-prowem-orange border-prowem-orange/40 shadow-glow-orange",
    blocked: "bg-prowem-danger/10 text-prowem-danger border-prowem-danger/40",
    danger: "bg-prowem-danger/10 text-prowem-danger border-prowem-danger/40",
    info: "bg-prowem-cyan/10 text-prowem-cyan border-prowem-cyan/40 shadow-glow-cyan",
    neutral: "bg-white/5 text-prowem-muted border-white/15",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide backdrop-blur-md",
        styles[status],
      )}
    >
      {label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, string> = {
    P1: "bg-prowem-danger/15 text-prowem-danger border-prowem-danger/50",
    P2: "bg-prowem-orange/15 text-prowem-orange border-prowem-orange/50",
    P3: "bg-prowem-cyan/15 text-prowem-cyan border-prowem-cyan/50",
    P4: "bg-white/5 text-prowem-muted border-white/15",
  };
  return (
    <span
      className={cn(
        "inline-flex rounded-pill border px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-md",
        map[priority] ?? map.P4,
      )}
    >
      {priority}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline" | "coral";
  className?: string;
}) {
  const variants = {
    primary: "btn-primary-glow",
    coral: "btn-cta-coral",
    ghost: "btn-ghost-glass",
    outline: "btn-ghost-glass",
  };
  return (
    <Link href={href} className={cn(variants[variant], className)}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  accentWord,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  accentWord?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-prowem-coral">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-bold uppercase leading-tight tracking-wide text-white sm:text-4xl md:text-5xl lg:text-6xl">
        {accentWord && title.includes(accentWord) ? (
          <>
            {title.split(accentWord)[0]}
            <span className="text-prowem-accent text-glow-green">{accentWord}</span>
            {title.split(accentWord).slice(1).join(accentWord)}
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-sm leading-relaxed text-prowem-muted md:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function GlassCard({
  children,
  className,
  glow,
}: {
  children: React.ReactNode;
  className?: string;
  glow?: "green" | "orange" | "cyan" | "purple" | "coral" | "none";
}) {
  const glowClass =
    glow === "green"
      ? "neon-border-green"
      : glow === "orange"
        ? "neon-border-orange"
        : glow === "cyan"
          ? "neon-border-cyan"
          : glow === "purple"
            ? "neon-border-purple"
            : glow === "coral"
              ? "neon-border-coral"
              : "";

  return (
    <div className={cn("glass-panel relative overflow-hidden", glowClass, className)}>
      {children}
    </div>
  );
}
