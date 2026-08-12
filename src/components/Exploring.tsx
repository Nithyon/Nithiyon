import { SectionHeader } from "./Glyph";

const areas = [
  {
    mark: "◎",
    title: "AI safety & governance",
    text: "How can increasingly capable systems preserve human agency, accountability, fairness, and safety?",
    color: "border-l-coral",
  },
  {
    mark: "◇",
    title: "Open source",
    text: "Learning from communities that make knowledge, tools, and opportunities more accessible to everyone.",
    color: "border-l-blue",
  },
  {
    mark: "✦",
    title: "Quantum computing",
    text: "Exploring a different model of computation and the ideas that may become possible through it.",
    color: "border-l-gold",
  },
  {
    mark: "△",
    title: "Immersive technology",
    text: "Experimenting with the ways spatial and interactive systems can change how we learn, create, and connect.",
    color: "border-l-green",
  },
];

export default function Exploring() {
  return (
    <section className="max-w-5xl mx-auto px-6">
      <SectionHeader
        title="Currently Exploring"
        glyph="✦"
        id="exploring"
        description="Questions I’m spending time with"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {areas.map((area) => (
          <article
            key={area.title}
            className={`border border-ink/10 border-l-4 ${area.color} bg-cream/50 p-5 transition-all hover:bg-white/60 hover:-translate-y-0.5`}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-coral text-lg glyph" aria-hidden="true">{area.mark}</span>
              <span className="text-[0.6rem] uppercase tracking-[0.18em] text-ink-light/40">in progress</span>
            </div>
            <h3 className="font-display text-xl font-semibold text-ink mt-5 mb-2">{area.title}</h3>
            <p className="text-xs leading-relaxed text-ink-light">{area.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
