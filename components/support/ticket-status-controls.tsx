"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Ticket, TicketStatus } from "@/lib/types";

const transitions: TicketStatus[] = [
  "OPEN",
  "IN_PROGRESS",
  "WAITING",
  "RESOLVED",
  "REOPENED",
];

export function TicketStatusControls({ ticket }: { ticket: Ticket }) {
  const router = useRouter();
  const [status, setStatus] = useState<TicketStatus>(ticket.status);
  const [internalNote, setInternalNote] = useState(ticket.internalNote ?? "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setMessage(null);
    const res = await fetch(`/api/tickets/${ticket.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, internalNote }),
    });
    setSaving(false);
    if (!res.ok) {
      setMessage("Update failed");
      return;
    }
    setMessage("Saved");
    router.refresh();
  }

  return (
    <div className="glass-panel neon-border-cyan p-5">
      <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
        Agent actions
      </h2>
      <label className="mt-4 block text-xs uppercase tracking-[0.15em] text-prowem-muted">
        Status
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as TicketStatus)}
          className="mt-2 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm"
        >
          {transitions.map((s) => (
            <option key={s} value={s}>
              {s.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-4 block text-xs uppercase tracking-[0.15em] text-prowem-muted">
        Internal note
        <textarea
          rows={4}
          value={internalNote}
          onChange={(e) => setInternalNote(e.target.value)}
          className="mt-2 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm"
        />
      </label>
      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="btn-primary-glow mt-4 disabled:opacity-60"
      >
        {saving ? "Saving..." : "Update ticket"}
      </button>
      {message ? <p className="mt-2 text-sm text-prowem-muted">{message}</p> : null}
    </div>
  );
}
