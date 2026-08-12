import { SectionHeader } from "./Glyph";
import Image from "next/image";

export default function Inspirations() {
  return (
    <section className="max-w-5xl mx-auto px-6">
      <SectionHeader
        title="An Inspiration"
        glyph="◇"
        id="inspiration"
        description="Claude Shannon and the joy of figuring things out"
      />
      <article className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-8 items-start border border-ink/10 bg-cream/45 p-6 sm:p-8">
        <div className="relative mx-auto w-40 h-52 bg-ink/10 overflow-hidden rotate-[-2deg] shadow-[5px_5px_0_var(--color-coral)]">
          <Image src="/claude-shannon.jpg" alt="Claude Shannon" fill className="object-cover grayscale" sizes="160px" />
          <span className="absolute bottom-0 left-0 right-0 bg-cream/85 px-2 py-1 text-center text-[0.5rem] uppercase tracking-[0.14em] text-ink-light">Claude Shannon</span>
        </div>
        <div className="text-sm leading-relaxed text-ink-light">
          <p className="text-ink text-lg font-display italic mb-4">“The best work often begins as play.”</p>
          <p>Claude Shannon is one of the people I return to when I think about what it means to be a serious researcher without becoming a narrow one. He helped establish information theory, showed how Boolean algebra could become working electrical circuits, and worked on cryptography, early machine learning, and communication.</p>
          <p className="mt-4">What stays with me is the combination of depth and play. Shannon built an electromechanical mouse that learned to navigate a maze, cycled and juggled through Bell Labs, and filled his home with strange experiments and machines. He treated curiosity as something to practice with both a theorem and a hammer.</p>
          <p className="mt-4">That is the kind of researcher I hope to become: rigorous enough to understand difficult ideas, playful enough to follow unexpected connections, and willing to build something just to see what it teaches me.</p>
          <div className="mt-6 flex flex-wrap gap-4 text-[0.65rem] uppercase tracking-[0.14em] text-coral">
            <a href="https://www.founderspodcast.com/episodes/95" target="_blank" rel="noopener noreferrer">Founders #95 →</a>
            <a href="https://news.mit.edu/2001/shannon" target="_blank" rel="noopener noreferrer">MIT remembrance →</a>
          </div>
        </div>
      </article>
    </section>
  );
}
