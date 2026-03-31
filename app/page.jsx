import TicketSubmissionForm from "../components/TicketSubmissionForm";

export default function HomePage() {
  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="flex flex-col justify-between rounded-[2rem] bg-stone-900 px-6 py-8 text-white shadow-glow sm:px-10 sm:py-12">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-300">
              Support Ticket System
            </p>
            <div className="space-y-4">
              <h1 className="max-w-2xl font-display text-5xl leading-tight sm:text-6xl">
                Submit issues with clarity and track the queue with confidence.
              </h1>
              <p className="max-w-xl text-base text-stone-300 sm:text-lg">
                A polished public intake experience for customers, paired with a simple admin
                workspace for support teams to manage priority and progress.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Metric label="Priorities" value="3" />
            <Metric label="Statuses" value="4" />
            <Metric label="Admin Access" value="Protected" />
          </div>
        </section>

        <section className="space-y-4">
          <div className="space-y-2 px-1">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              Public Submission
            </p>
            <h2 className="font-display text-3xl text-stone-900">Tell us what went wrong</h2>
            <p className="text-sm text-stone-600 sm:text-base">
              Fill in all required fields and choose the urgency that best fits your issue.
            </p>
          </div>
          <TicketSubmissionForm />
        </section>
      </div>
    </main>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
      <div className="text-2xl font-bold text-orange-300">{value}</div>
      <div className="mt-1 text-sm text-stone-300">{label}</div>
    </div>
  );
}
