import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function About(): React.ReactElement {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-image", {
        y: 60,
        opacity: 0,
        scale: 1.04,
        duration: 1.3,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-image", start: "top 85%" },
      });
      gsap.from(".about-copy > *", {
        y: 28,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-copy", start: "top 85%" },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative bg-ink-950 py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="about-copy lg:col-span-6 order-2 lg:order-1">
            <div className="section-eyebrow">
              <span className="eyebrow">The Groom</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-bone leading-[1.05] text-balance">
              Couture, ceremonial,
              <span className="block italic text-crimson-300 mt-2">
                considered.
              </span>
            </h2>
            <p className="mt-6 font-serif italic text-bone/75 text-lg leading-relaxed max-w-lg">
              Studio Ethnic is a modern Indian couture house dressing the
              contemporary groom. Eighteen years of practiced tailoring, hand
              embroidery passed down through three generations, and a single
              quiet rule — every garment is finished by hand.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-5 sm:gap-8 border-t border-bone/10 pt-7">
              <Stat n="18" label="Years of craft" />
              <Stat n="3" label="Master ateliers" />
              <Stat n="24" label="Tailors on floor" />
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">
                Visit The Atelier
              </a>
              <a href="#wedding" className="btn-ghost">
                Wedding Couture
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="about-image relative aspect-[4/5] overflow-hidden bg-ink-900 border border-bone/10">
              <img
                src="/images/wedding-groom.png"
                alt="Royal turban detail — The Groom"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="frame-ornament" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-bone">
                <div>
                  <p className="eyebrow !text-bone/60">The Groom</p>
                  <p className="font-serif text-xl mt-1">Couture · Ceremonial · Considered</p>
                </div>
                <span className="font-display text-xs tracking-widest3 text-bone/55">№ 07</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }): React.ReactElement {
  return (
    <div>
      <p className="font-display text-3xl sm:text-4xl text-bone tracking-wider">{n}</p>
      <p className="mt-1.5 font-sans text-[10.5px] uppercase tracking-widest3 text-bone/55">
        {label}
      </p>
    </div>
  );
}
