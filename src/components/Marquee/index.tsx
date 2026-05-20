import { MARQUEE_WORDS } from "@/lib/constants";

export function Marquee(): React.ReactElement {
  const items = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <section
      aria-hidden="true"
      className="relative bg-ink-900 border-y border-bone/8 py-5 sm:py-6 overflow-hidden"
    >
      <div className="flex w-max animate-marquee">
        {items.map((word, i) => (
          <div key={`${word}-${i}`} className="flex items-center px-8 sm:px-10">
            <span className="font-display text-base sm:text-lg uppercase tracking-widest2 text-bone/65 whitespace-nowrap">
              {word}
            </span>
            <span className="ml-8 sm:ml-10 text-crimson-500/60">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
