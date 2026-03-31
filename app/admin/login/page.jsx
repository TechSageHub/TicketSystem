export default function AdminLoginPage({ searchParams }) {
  const hasInvalidCredentials = searchParams?.error === "invalid";

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 shadow-glow backdrop-blur lg:grid-cols-[1fr_0.9fr]">
        <section className="bg-stone-900 p-8 text-white sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-300">
            Admin Access
          </p>
          <h1 className="mt-4 font-display text-5xl leading-tight">
            Keep the support desk moving without losing the human touch.
          </h1>
          <p className="mt-4 max-w-md text-stone-300">
            Sign in with the admin credentials you seeded in MySQL to review tickets, filter the
            queue, and update statuses.
          </p>
        </section>

        <section className="p-8 sm:p-10">
          <form action="/api/auth/login" method="POST" className="space-y-5">
            {hasInvalidCredentials ? (
              <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                Invalid email or password. Try the seeded admin credentials.
              </div>
            ) : null}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-700" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-2xl border border-stone-200 px-4 py-3"
                placeholder="admin@ticketsystem.local"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-700" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full rounded-2xl border border-stone-200 px-4 py-3"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-accent px-5 py-3 font-semibold text-white transition hover:bg-teal-700"
            >
              Log in to Dashboard
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
