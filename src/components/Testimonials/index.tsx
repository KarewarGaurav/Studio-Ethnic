import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function Testimonials(): React.ReactElement {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".testimonial-card", {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".testimonial-grid", start: "top 85%" },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="relative bg-ink-900 py-20 sm:py-28 lg:py-32 border-y border-bone/8"
    >
      <div className="container-luxury">
        <div className="max-w-2xl">
          <div className="section-eyebrow">
            <span className="eyebrow">Words from our patrons</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-bone leading-[1.05] text-balance">
            A house dressed in <em className="italic text-crimson-300">trust</em>
          </h2>
        </div>

        <div className="testimonial-grid mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className="testimonial-card relative bg-ink-950/60 border border-bone/10 p-7 sm:p-8 hover:border-bone/25 transition-colors duration-500"
            >
              <Quote
                className="h-7 w-7 text-crimson-400/70 mb-5"
                strokeWidth={1.2}
              />
              <p className="font-serif italic text-bone/85 text-lg leading-relaxed">
                "{t.quote}"
              </p>
              <div className="mt-7 pt-5 border-t border-bone/10">
                <p className="font-display text-sm text-bone tracking-widest2 uppercase">
                  {t.name}
                </p>
                <p className="mt-1 font-sans text-[10.5px] uppercase tracking-widest3 text-bone/55">
                  {t.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
