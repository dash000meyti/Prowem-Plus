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
    ready: "bg-prowem-success/15 text-prowem-success border-prowem-success/30",
    success: "bg-prowem-success/15 text-prowem-success border-prowem-success/30",
    warning: "bg-prowem-warning/15 text-prowem-warning border-prowem-warning/30",
    blocked: "bg-prowem-danger/15 text-prowem-danger border-prowem-danger/30",
    danger: "bg-prowem-danger/15 text-prowem-danger border-prowem-danger/30",
    info: "bg-prowem-info/15 text-prowem-info border-prowem-info/30",
    neutral: "bg-white/5 text-prowem-muted border-prowem-border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium uppercase tracking-wide",
        styles[status],
      )}
    >
      {label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, string> = {
    P1: "bg-prowem-danger/20 text-prowem-danger border-prowem-danger/40",
    P2: "bg-prowem-warning/20 text-prowem-warning border-prowem-warning/40",
    P3: "bg-prowem-info/20 text-prowem-info border-prowem-info/40",
    P4: "bg-white/5 text-prowem-muted border-prowem-border",
  };
  return (
    <span
      className={cn(
        "inline-flex rounded border px-2 py-0.5 text-xs font-semibold",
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
  variant?: "primary" | "ghost" | "outline";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prowem-accent";
  const variants = {
    primary: "bg-prowem-accent text-prowem-bg hover:bg-prowem-accentDim",
    ghost: "bg-transparent text-prowem-text hover:bg-white/5",
    outline:
      "border border-prowem-border text-prowem-text hover:border-prowem-accent hover:text-prowem-accent",
  };
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-prowem-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl tracking-wide text-prowem-text md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-prowem-muted md:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
