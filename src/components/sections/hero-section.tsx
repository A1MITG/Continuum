import { Container } from "@/components/ui/container";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
        <div className="absolute -left-24 top-1/3 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -right-24 top-0 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      </div>

      <Container className="relative">
        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">
          Editorial Intelligence Platform
        </p>
        <h1 className="max-w-4xl font-heading text-4xl leading-tight text-text sm:text-5xl lg:text-6xl">
          Signals. Systems. Civilization.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Continuum curates high-signal editorial briefings on frontier technology,
          economics, and future systems with calm, structured, and human-centered
          analysis.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-[#0B0F14] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Explore Signals
          </button>
          <button
            type="button"
            className="rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-text transition-colors duration-200 hover:border-white/40 hover:bg-white/5"
          >
            Join Newsletter
          </button>
        </div>
      </Container>
    </section>
  );
}
