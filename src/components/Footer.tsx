const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sai-nithin-pokala" },
  { label: "GitHub", href: "https://github.com/Nithyon" },
  { label: "Email", href: "mailto:sainithinpokala@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-ink-light tracking-wide">
          <span className="glyph text-coral mr-1">◇</span>
          Built by Pokala Sai Nithin
        </p>
        <div className="flex items-center gap-6 flex-wrap justify-center">
          {socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="accent-link text-xs uppercase tracking-widest text-ink-light hover:text-coral transition-colors">
              {social.label} <span className="glyph text-[10px] ml-0.5">→</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
