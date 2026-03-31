import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="card-surface max-w-xl space-y-4 p-8 text-center shadow-glow">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">404</p>
        <h1 className="font-display text-4xl text-stone-900">Page not found</h1>
        <p className="text-stone-600">
          The page you requested does not exist. Head back to ticket submission or sign in to the
          admin dashboard.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-2xl bg-accent px-5 py-3 font-semibold text-white transition hover:bg-teal-700"
          >
            Go to Home
          </Link>
          <Link
            href="/admin/login"
            className="rounded-2xl border border-stone-300 px-5 py-3 font-semibold text-stone-700 transition hover:bg-stone-100"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </main>
  );
}
