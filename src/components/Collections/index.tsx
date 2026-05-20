import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS, type Collection } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function Collections(): React.ReactElement {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".collection-card");
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 1.05,
          ease: "power3.out",
          delay: (i % 3) * 0.08,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.from(".collections-head > *", {
        y: 28,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".collections-head",
          start: "top 85%",
        },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="collections"
      ref={rootRef}
      className="relative bg-ink-950 py-20 sm:py-28 lg:py-32"
    >
      <div className="container-luxury">
        <div className="collections-head max-w-2xl">
          <div className="section-eyebrow">
            <span className="eyebrow">The Collections</span>
          </div>
          <h2 className="font-serif text-balance text-4xl sm:text-5xl lg:text-6xl text-bone leading-[1.05]">
            Six chapters of <em className="italic text-crimson-300">modern ethnic</em> menswear
          </h2>
          <p className="mt-5 font-serif italic text-bone/70 text-lg max-w-xl">
            From everyday refinement to ceremonial couture — each silhouette is
            cut, hand-finished and considered in our Lajpat Nagar atelier.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {COLLECTIONS.map((c) => (
            <CollectionCard key={c.id} collection={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionCard({
  collection,
}: {
  collection: Collection;
}): React.ReactElement {
  return (
    <a
      href="#contact"
      className="collection-card group relative block aspect-[4/5] overflow-hidden bg-ink-900 border border-bone/8 transition-colors duration-500 hover:border-bone/25"
    >
      <img
        src={collection.image}
        alt={`${collection.name} — Studio Ethnic`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 card-overlay" />

      <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
        <span className="font-display text-[10px] uppercase tracking-widest3 text-bone/70">
          {collection.index}
        </span>
        <span className="inline-flex h-9 w-9 items-center justify-center border border-bone/30 text-bone/80 transition-all duration-500 group-hover:bg-crimson-500 group-hover:border-crimson-500 group-hover:text-bone">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-7">
        <div className="overflow-hidden">
          <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
            <p className="eyebrow !text-bone/55 mb-2">{collection.subtitle}</p>
            <h3 className="font-serif text-2xl sm:text-[26px] lg:text-3xl text-bone leading-tight">
              {collection.name}
            </h3>
            <p className="mt-2.5 font-serif italic text-bone/70 text-sm sm:text-base leading-snug max-w-md">
              {collection.description}
            </p>
          </div>
        </div>
        <div className="mt-4 h-px w-10 bg-crimson-400/80 transition-all duration-500 group-hover:w-24" />
      </div>
    </a>
  );
}
