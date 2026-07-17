import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-heading text-sm text-text">Continuum</p>
        <p className="text-xs uppercase tracking-[0.16em] text-muted">
          High Signal. Low Noise.
        </p>
      </Container>
    </footer>
  );
}
