export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#05070f] text-white">
      <header className="border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="/" className="text-sm font-semibold">
            ← Back to Home
          </a>
          <div className="text-sm text-white/70">MediNova</div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="max-w-3xl">
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
            About MediNova
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            A premium health platform UI for your portfolio.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
            MediNova is a modern doctors + hospitals + diseases platform built with
            Next.js, React, Tailwind CSS and TypeScript. It focuses on clean design,
            smooth user experience, and premium branded UI.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "No extra packages",
                desc: "No framer-motion, no UI libraries, no icons packages.",
              },
              {
                title: "Premium UI",
                desc: "Glow cards, gradients, modals, search and smooth scrolling.",
              },
              {
                title: "Portfolio-ready",
                desc: "Looks like a real startup product landing + platform.",
              },
              {
                title: "Fast & responsive",
                desc: "Optimized layout, mobile friendly, clean TypeScript.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"
              >
                <div className="text-sm font-semibold">{f.title}</div>
                <p className="mt-2 text-sm text-white/70">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/5 to-fuchsia-500/10 p-6">
            <h2 className="text-lg font-semibold">Future Upgrade Ideas</h2>
            <p className="mt-2 text-sm text-white/70">
              Want to make it real? Add API routes, database, authentication, and
              an admin panel for hospitals & doctors.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {["Admin Panel", "API Booking", "Database", "Auth", "Dashboard"].map(
                (x) => (
                  <span
                    key={x}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                  >
                    {x}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <footer className="mt-14 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          © {new Date().getFullYear()} MediNova — About Page
        </footer>
      </section>
    </main>
  );
}
