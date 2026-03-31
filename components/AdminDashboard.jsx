"use client";

import { useEffect, useState } from "react";

const statusOptions = [
  { label: "All statuses", value: "" },
  { label: "Open", value: "open" },
  { label: "In Progress", value: "in_progress" },
  { label: "Resolved", value: "resolved" },
  { label: "Closed", value: "closed" }
];

const priorityOptions = [
  { label: "All priorities", value: "" },
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" }
];

const badgeStyles = {
  open: "bg-amber-100 text-amber-800",
  in_progress: "bg-sky-100 text-sky-700",
  resolved: "bg-emerald-100 text-emerald-700",
  closed: "bg-stone-200 text-stone-700",
  low: "bg-emerald-50 text-emerald-700",
  medium: "bg-amber-50 text-amber-700",
  high: "bg-rose-50 text-rose-700"
};

export default function AdminDashboard({ adminName }) {
  const [filters, setFilters] = useState({ status: "", priority: "" });
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadTickets() {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();
        if (filters.status) params.set("status", filters.status);
        if (filters.priority) params.set("priority", filters.priority);

        const query = params.toString();
        const response = await fetch(query ? `/api/tickets?${query}` : "/api/tickets", {
          cache: "no-store"
        });
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.message || "Unable to load tickets.");
        }

        if (active) {
          setTickets(payload.tickets);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError.message || "Unable to load tickets.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadTickets();

    return () => {
      active = false;
    };
  }, [filters]);

  async function updateStatus(id, status) {
    setUpdatingId(id);
    setError("");

    try {
      const response = await fetch(`/api/tickets/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || "Unable to update ticket.");
      }

      setTickets((current) =>
        current.map((ticket) =>
          ticket.id === id ? { ...ticket, status: payload.ticket.status } : ticket
        )
      );
    } catch (updateError) {
      setError(updateError.message || "Unable to update ticket.");
    } finally {
      setUpdatingId(null);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="card-surface overflow-hidden p-6 shadow-glow sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                Admin Dashboard
              </p>
              <h1 className="font-display text-4xl text-stone-900">
                Support pulse at a glance
              </h1>
              <p className="max-w-2xl text-sm text-stone-600 sm:text-base">
                Welcome back, {adminName}. Filter incoming requests, update progress, and keep
                the support queue moving.
              </p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center justify-center rounded-2xl border border-stone-300 px-4 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
            >
              Log out
            </button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <FilterCard
            label="Status"
            value={filters.status}
            options={statusOptions}
            onChange={(value) => setFilters((current) => ({ ...current, status: value }))}
          />
          <FilterCard
            label="Priority"
            value={filters.priority}
            options={priorityOptions}
            onChange={(value) => setFilters((current) => ({ ...current, priority: value }))}
          />
        </section>

        <section className="card-surface overflow-hidden shadow-glow">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-stone-200 text-left">
              <thead className="bg-stone-50">
                <tr className="text-sm uppercase tracking-wide text-stone-500">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Created At</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 bg-white/80">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-stone-500">
                      Loading tickets...
                    </td>
                  </tr>
                ) : tickets.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-stone-500">
                      No tickets matched the selected filters.
                    </td>
                  </tr>
                ) : (
                  tickets.map((ticket) => (
                    <tr key={ticket.id} className="align-top">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-stone-800">{ticket.name}</div>
                        <div className="text-sm text-stone-500">{ticket.subject}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-stone-600">{ticket.email}</td>
                      <td className="px-6 py-4">
                        <Badge value={ticket.priority} />
                      </td>
                      <td className="px-6 py-4">
                        <Badge value={ticket.status} />
                      </td>
                      <td className="px-6 py-4 text-sm text-stone-600">
                        {new Date(ticket.created_at).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          <ActionButton
                            disabled={updatingId === ticket.id || ticket.status === "in_progress"}
                            onClick={() => updateStatus(ticket.id, "in_progress")}
                          >
                            Mark In Progress
                          </ActionButton>
                          <ActionButton
                            disabled={updatingId === ticket.id || ticket.status === "resolved"}
                            onClick={() => updateStatus(ticket.id, "resolved")}
                          >
                            Resolve
                          </ActionButton>
                          <ActionButton
                            disabled={updatingId === ticket.id || ticket.status === "closed"}
                            onClick={() => updateStatus(ticket.id, "closed")}
                          >
                            Close
                          </ActionButton>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {error ? (
            <div className="border-t border-rose-100 bg-rose-50 px-6 py-4 text-sm text-rose-700">
              {error}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function FilterCard({ label, value, onChange, options }) {
  return (
    <div className="card-surface p-5">
      <label className="space-y-2">
        <span className="block text-sm font-semibold text-stone-700">Filter by {label}</span>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3"
        >
          {options.map((option) => (
            <option key={option.value || "all"} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

function Badge({ value }) {
  const label = value.replaceAll("_", " ");
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${badgeStyles[value]}`}
    >
      {label}
    </span>
  );
}

function ActionButton({ children, disabled, onClick }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  );
}
