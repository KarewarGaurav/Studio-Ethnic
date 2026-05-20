import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GALLERY_ITEMS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function Gallery(): React.ReactElement {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".gallery-tile", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 85%",
        },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="gallery"
      ref={rootRef}
      className="relative bg-ink-950 py-20 sm:py-28 lg:py-32"
    >
      <div className="container-luxury">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-xl">
            <div className="section-eyebrow">
              <span className="eyebrow">Editorial Gallery</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-bone leading-[1.05] text-balance">
              Ethnic styles,{" "}
              <em className="italic text-crimson-300">photographed</em>
            </h2>
          </div>
          <p className="font-serif italic text-bone/65 text-base sm:text-lg max-w-md">
            A curated frame of campaigns, fittings and finished pieces from the
            studio floor.
          </p>
        </div>

        <div className="gallery-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 auto-rows-[220px] sm:auto-rows-[240px] lg:auto-rows-[260px] gap-3 sm:gap-4">
          {GALLERY_ITEMS.map((item) => (
            <a
              key={item.src}
              href="#collections"
              className={`gallery-tile group relative col-span-1 ${item.span} overflow-hidden border border-bone/8 hover:border-bone/25 transition-colors duration-500 min-h-[220px]`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 card-overlay" />
              <div className="absolute top-4 left-4 right-4">
                <span className="font-display text-[10px] uppercase tracking-widest3 text-bone/75">
                  {item.index}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                <p className="eyebrow !text-bone/60 mb-1.5">{item.tag}</p>
                <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-bone leading-tight">
                  {item.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
