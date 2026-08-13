import { Glyph } from "./Glyph";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sai-nithin-pokala" },
  { label: "GitHub", href: "https://github.com/Nithyon" },
  { label: "Email", href: "mailto:sainithinpokala@gmail.com" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex flex-col justify-center max-w-5xl mx-auto px-6 pt-24"
    >
      <div className="relative">
        <span className="absolute -top-8 -left-2 text-gold/30 text-2xl glyph select-none hidden sm:block">
          ✦
        </span>
        <span className="absolute top-2 -right-4 text-blue/20 text-lg glyph select-none hidden sm:block">
          ⬡
        </span>

        <h1 className="font-display text-5xl sm:text-7xl font-extrabold tracking-tight text-ink leading-[1.1] animate-float">
          Pokala Sai
          <br />
          Nithin
          <span className="inline-block text-coral ml-2">
            <Glyph symbol="◆" className="text-2xl sm:text-3xl" />
          </span>
        </h1>

        <div className="mt-5 flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-widest text-ink-light/50 hover:text-coral transition-colors"
            >
              {s.label} <span className="text-[10px]">→</span>
            </a>
          ))}
        </div>

        <div className="mt-6">
          <a
            href="mailto:sainithinpokala@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block stamp text-ink hover:text-coral hover:border-coral transition-colors cursor-pointer"
          >
            Let&apos;s Chat ↗
          </a>
        </div>

        <div className="mt-8 max-w-xl relative">
          <span className="margin-note hidden lg:block">welcome</span>
          <div className="mb-5 border-l-2 border-coral/60 pl-4 text-base sm:text-lg leading-relaxed text-ink">
            <p>“What are you working on?”</p>
            <p className="text-ink-light">“Whatever helps me understand the world a little better.”</p>
          </div>
          <p className="text-sm leading-relaxed text-ink-light">
            Welcome to my digital living room. This is where I share some of
            what I&apos;m building, reading, listening to, and thinking about.
            Pull up a chair — look around. Everything here, like me, is a work
            in progress.
          </p>
        </div>

        <div className="mt-16 flex items-center gap-2 text-ink-light/40">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <span className="text-sm animate-bounce">↓</span>
        </div>
      </div>
    </section>
  );
}
