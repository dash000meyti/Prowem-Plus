"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Ticket, TicketCategory, TicketPriority } from "@/lib/types";

export function CreateTicketForm({
  customerId,
  userId,
}: {
  customerId: string;
  userId: string;
}) {
  const router = useRouter();
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<TicketCategory>("OTHER");
  const [priority, setPriority] = useState<TicketPriority>("P3");
  const [eventId, setEventId] = useState("evt_vienna_youth_2026");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId,
          userId,
          eventId,
          category,
          priority,
          subject,
          description,
        }),
      });
      if (!res.ok) throw new Error("Failed to create ticket");
      const ticket = (await res.json()) as Ticket;
      setSubject("");
      setDescription("");
      router.push(`/tickets/${ticket.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create ticket");
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-prowem-border bg-prowem-surface p-5"
    >
      <h2 className="font-display text-2xl tracking-wide">Create ticket</h2>
      <p className="mt-2 text-sm text-prowem-muted">
        Mock create — persisted in-memory for this server process.
      </p>

      <label className="mt-5 block text-xs uppercase tracking-[0.15em] text-prowem-muted">
        Subject
        <input
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-2 w-full border border-prowem-border bg-prowem-bg px-3 py-2 text-sm text-prowem-text outline-none focus:border-prowem-accent"
        />
      </label>

      <label className="mt-4 block text-xs uppercase tracking-[0.15em] text-prowem-muted">
        Description
        <textarea
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-2 w-full border border-prowem-border bg-prowem-bg px-3 py-2 text-sm text-prowem-text outline-none focus:border-prowem-accent"
        />
      </label>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-xs uppercase tracking-[0.15em] text-prowem-muted">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as TicketCategory)}
            className="mt-2 w-full border border-prowem-border bg-prowem-bg px-3 py-2 text-sm text-prowem-text"
          >
            {[
              "STREAMING",
              "LIVE_SCORE",
              "GRAPHICS",
              "EVENT_SETUP",
              "ACCOUNT",
              "OPERATIONS",
              "OTHER",
            ].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs uppercase tracking-[0.15em] text-prowem-muted">
          Priority
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TicketPriority)}
            className="mt-2 w-full border border-prowem-border bg-prowem-bg px-3 py-2 text-sm text-prowem-text"
          >
            {["P1", "P2", "P3", "P4"].map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-4 block text-xs uppercase tracking-[0.15em] text-prowem-muted">
        Event
        <select
          value={eventId}
          onChange={(e) => setEventId(e.target.value)}
          className="mt-2 w-full border border-prowem-border bg-prowem-bg px-3 py-2 text-sm text-prowem-text"
        >
          <option value="evt_vienna_youth_2026">Vienna Youth Cup 2026</option>
          <option value="evt_zurich_summer">Zurich Summer League Finals</option>
          <option value="evt_vienna_spring">Vienna Spring Showcase 2026</option>
        </select>
      </label>

      {error ? <p className="mt-3 text-sm text-prowem-danger">{error}</p> : null}

      <button
        type="submit"
        disabled={saving}
        className="mt-5 w-full bg-prowem-accent px-4 py-3 text-sm font-semibold text-prowem-bg hover:bg-prowem-accentDim disabled:opacity-60"
      >
        {saving ? "Creating..." : "Create ticket"}
      </button>
    </form>
  );
}
