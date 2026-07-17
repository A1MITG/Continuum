import Link from "next/link";

import { Container } from "@/components/ui/container";

const navItems = [
  "Signals",
  "India Futures",
  "Micro Innovations",
  "Community Notes",
  "Paws & Paths",
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-heading text-lg tracking-wide text-text">
          Continuum
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm text-muted transition-colors duration-200 hover:text-text"
            >
              {item}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-md border border-accent/50 px-3 py-1.5 text-xs font-medium text-accent transition-colors duration-200 hover:bg-accent/10 md:hidden"
          aria-label="Open navigation"
        >
          Menu
        </button>
      </Container>
    </header>
  );
}
