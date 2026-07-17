import { signals } from "@/data/signals";
import { Container } from "@/components/ui/container";

const categoryClassMap: Record<string, string> = {
  AI: "text-[#93C5FD]",
  Economics: "text-[#7DD3FC]",
  Manufacturing: "text-[#A7F3D0]",
  Systems: "text-[#FDE68A]",
  Society: "text-[#DDD6FE]",
};

export function SignalsGrid() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted">Latest</p>
            <h2 className="font-heading text-2xl text-text sm:text-3xl">Signals Feed</h2>
          </div>
          <a
            href="#"
            className="text-sm text-accent transition-opacity duration-200 hover:opacity-80"
          >
            View all
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {signals.map((signal, index) => (
            <article
              key={signal.id}
              className="group rounded-lg border border-white/10 bg-surface p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <p className={`text-xs uppercase tracking-wider ${categoryClassMap[signal.category]}`}>
                {signal.category}
              </p>
              <h3 className="mt-3 font-heading text-xl leading-snug text-text">
                {signal.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{signal.summary}</p>
              <div className="mt-5 flex items-center gap-3 text-xs text-muted">
                <span>{signal.publishedAt}</span>
                <span aria-hidden="true">•</span>
                <span>{signal.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
