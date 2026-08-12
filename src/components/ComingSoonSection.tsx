import { SectionHeader } from "./Glyph";

type Props = { id: string; title: string; glyph: string; description: string; detail: string };

export default function ComingSoonSection({ id, title, glyph, description, detail }: Props) {
  return (
    <section className="max-w-5xl mx-auto px-6">
      <SectionHeader title={title} glyph={glyph} id={id} description={description} />
      <div className="border border-dashed border-ink/20 bg-cream/40 px-6 py-10 text-center">
        <p className="font-display text-2xl italic text-ink/75">Coming soon.</p>
        <p className="max-w-xl mx-auto mt-3 text-xs leading-relaxed text-ink-light">{detail}</p>
      </div>
    </section>
  );
}
