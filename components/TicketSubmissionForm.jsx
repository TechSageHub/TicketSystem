"use client";

import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  subject: "",
  description: "",
  priority: "medium"
};

export default function TicketSubmissionForm() {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(values) {
    const nextErrors = {};

    if (!values.name.trim()) nextErrors.name = "Name is required.";
    if (!values.email.trim()) nextErrors.email = "Email is required.";
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!values.subject.trim()) nextErrors.subject = "Subject is required.";
    if (!values.description.trim()) nextErrors.description = "Description is required.";
    if (!["low", "medium", "high"].includes(values.priority)) {
      nextErrors.priority = "Select a valid priority.";
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(formData);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || "Unable to submit your ticket.");
      }

      setFormData(initialState);
      setStatus({
        type: "success",
        message: `Ticket #${payload.ticket.id} submitted successfully.`
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6 shadow-glow sm:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name" error={errors.name}>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3"
            placeholder="Jane Doe"
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3"
            placeholder="jane@example.com"
          />
        </Field>
      </div>

      <Field label="Subject" error={errors.subject}>
        <input
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3"
          placeholder="Payment issue on my account"
        />
      </Field>

      <Field label="Description" error={errors.description}>
        <textarea
          name="description"
          rows={6}
          value={formData.description}
          onChange={handleChange}
          className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3"
          placeholder="Share the issue, what you expected, and any steps you've already tried."
        />
      </Field>

      <Field label="Priority" error={errors.priority}>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </Field>

      {status.message ? (
        <div
          className={`rounded-2xl px-4 py-3 text-sm ${
            status.type === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {status.message}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center rounded-2xl bg-accent px-5 py-3 text-base font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Submitting..." : "Submit Ticket"}
      </button>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-stone-700">{label}</span>
      {children}
      {error ? <span className="text-sm text-rose-600">{error}</span> : null}
    </label>
  );
}
