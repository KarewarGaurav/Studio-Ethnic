import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function WeddingCouture(): React.ReactElement {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".wedding-image", {
        scale: 1.08,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".wedding-image",
          start: "top 85%",
        },
      });

      gsap.from(".wedding-copy > *", {
        y: 32,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".wedding-copy",
          start: "top 85%",
        },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="wedding"
      ref={rootRef}
      className="relative bg-ink-900 py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(165,22,22,0.12)_0%,transparent_55%)]" />

      <div className="container-luxury relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-950">
              <img
                src="/images/col-wedding.png"
                alt="Hand-embroidered wedding sherwani — Studio Ethnic"
                className="wedding-image h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
              <div className="frame-ornament" />
              <div className="absolute left-6 bottom-6 right-6">
                <span className="eyebrow !text-bone/75">The Groom</span>
                <p className="mt-2 font-serif text-2xl md:text-3xl text-bone leading-tight">
                  Couture, ceremonial, considered.
                </p>
              </div>
            </div>
            <div className="hidden lg:block absolute -bottom-8 -right-8 w-48 aspect-[3/4] overflow-hidden border border-bone/15 bg-ink-950">
              <img
                src="/images/wedding-groom.png"
                alt="Royal turban detail"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="wedding-copy lg:col-span-6 lg:pl-6">
            <div className="section-eyebrow">
              <span className="eyebrow">№ 05 · Wedding Couture</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-bone leading-[1.05] text-balance">
              The wedding sherwani,
              <span className="block italic text-crimson-300 mt-2">
                reimagined as heirloom.
              </span>
            </h2>
            <p className="mt-6 font-serif italic text-bone/75 text-lg leading-relaxed max-w-lg">
              Hand zardozi, raw silk, and ceremonial drape — tailored to a
              single groom for a single occasion. Eight to twelve fittings, two
              master artisans, one couture piece that becomes a family
              heirloom.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-bone/80">
              {[
                "Bespoke 1-on-1 design consultation",
                "Hand zardozi & gota patti work",
                "Raw silk · brocade · velvet",
                "Sherwani · Bandhgala · Achkan",
                "8–12 personal fittings",
                "Heirloom-grade hand finishing",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-sans text-[12.5px] sm:text-[13px] tracking-wide"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-crimson-400" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">
                Begin Your Couture
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a href="#gallery" className="btn-ghost">
                View Editorial
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
