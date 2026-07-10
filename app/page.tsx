import { flavors } from "@/lib/flavors";
import IceCreamMachine from "@/components/IceCreamMachine";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-xl font-bold tracking-tight text-steel-800">
          Frostworks
        </span>
        <nav className="hidden gap-8 text-sm font-medium text-steel-600 sm:flex">
          <a href="#flavors" className="hover:text-steel-900">Flavors</a>
          <a href="#build" className="hover:text-steel-900">Build a cone</a>
          <a href="#visit" className="hover:text-steel-900">Visit us</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-8 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-cherry">
              Small-batch soft serve
            </p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] text-steel-800 sm:text-6xl">
              Churned to order.
              <br />
              Twisted by you.
            </h1>
            <p className="mt-6 max-w-md text-steel-600">
              Every flavor is a small batch, folded fresh each morning and held
              at soft-serve temperature — never a shortcut, never a mix from a
              bag. Pick your combination below and pull the handle yourself.
            </p>
            <a
              href="#build"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-steel-800 px-6 py-3 font-display text-sm font-semibold text-cream shadow-button transition-transform hover:-translate-y-0.5"
            >
              Build your own
            </a>
          </div>

          <div className="relative flex justify-center">
            <svg
              viewBox="0 0 320 380"
              className="w-64 sm:w-80"
              role="img"
              aria-label="Illustration of a stainless steel soft-serve machine"
            >
              <rect x="60" y="40" width="200" height="120" rx="24" fill="#C9CDD1" stroke="#2E3235" strokeWidth="4" />
              <rect x="80" y="60" width="70" height="60" rx="12" fill="#E4E7E9" stroke="#3F4448" strokeWidth="3" />
              <rect x="170" y="60" width="70" height="60" rx="12" fill="#E4E7E9" stroke="#3F4448" strokeWidth="3" />
              <rect x="90" y="160" width="140" height="150" rx="16" fill="#A9AFB5" stroke="#2E3235" strokeWidth="4" />
              <rect x="110" y="300" width="30" height="20" rx="6" fill="#5A6167" stroke="#2E3235" strokeWidth="3" />
              <rect x="180" y="300" width="30" height="20" rx="6" fill="#5A6167" stroke="#2E3235" strokeWidth="3" />
              <path d="M150 210 L170 210 L165 250 L155 250 Z" fill="#7C848B" stroke="#2E3235" strokeWidth="3" />
              <ellipse cx="160" cy="255" rx="16" ry="8" fill="#F16D86" />
              <ellipse cx="160" cy="245" rx="13" ry="7" fill="#F3E4C2" />
              <ellipse cx="160" cy="236" rx="10" ry="6" fill="#FFB347" />
              <rect x="255" y="150" width="8" height="70" rx="4" fill="#2E3235" />
              <circle cx="259" cy="225" r="12" fill="#E4463A" stroke="#2E3235" strokeWidth="3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Flavors */}
      <section id="flavors" className="border-y-2 border-steel-200 bg-white/50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-bold text-steel-800">
            The lineup
          </h2>
          <p className="mt-2 max-w-xl text-steel-600">
            Eight flavors in rotation. Mix any three in the machine below.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {flavors.map((f) => (
              <div
                key={f.id}
                className="rounded-2xl border-2 border-steel-200 bg-cream p-4"
              >
                <span
                  className="mb-3 block h-10 w-10 rounded-full border-2 border-white shadow-inner"
                  style={{ backgroundColor: f.color }}
                  aria-hidden="true"
                />
                <p className="font-display text-sm font-semibold text-steel-800">
                  {f.name}
                </p>
                <p className="text-xs text-steel-500">{f.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Build a cone game */}
      <section id="build" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl font-bold text-steel-800">
          Build your own
        </h2>
        <p className="mt-2 max-w-xl text-steel-600">
          Choose your flavors, vessel, and toppings, then pull the handle to
          serve it up.
        </p>
        <div className="mt-8">
          <IceCreamMachine />
        </div>
      </section>

      {/* Footer */}
      <footer id="visit" className="border-t-2 border-steel-200 bg-steel-800 py-10">
        <div className="mx-auto max-w-6xl px-6 text-cream">
          <p className="font-display text-lg font-semibold">Frostworks</p>
          <p className="mt-1 text-sm text-steel-300">
            Open daily, 12pm – 9pm. Come pull the handle in person.
          </p>
        </div>
      </footer>
    </main>
  );
}
