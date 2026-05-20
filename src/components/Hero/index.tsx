import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, MapPin } from "lucide-react";
import { BRAND } from "@/lib/constants";

const HERO_IMAGE = "/images/hero-sherwani.png";

export function Hero(): React.ReactElement {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 1.1 },
      });

      tl.from(".hero-bg", {
        scale: 1.08,
        opacity: 0,
        duration: 1.8,
        ease: "power2.out",
      })
        .from(".hero-eyebrow", { y: 24, opacity: 0, duration: 0.9 }, "-=1.2")
        .from(
          ".hero-headline .word",
          { yPercent: 110, opacity: 0, stagger: 0.08, duration: 1.05 },
          "-=0.7",
        )
        .from(".hero-sub", { y: 20, opacity: 0, duration: 0.9 }, "-=0.6")
        .from(
          ".hero-cta > *",
          { y: 18, opacity: 0, stagger: 0.12, duration: 0.8 },
          "-=0.55",
        )
        .from(
          ".hero-meta > *",
          { y: 10, opacity: 0, stagger: 0.1, duration: 0.7 },
          "-=0.45",
        );

      gsap.to(".hero-bg", {
        scale: 1.06,
        duration: 18,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });
    },
    { scope: rootRef },
  );

  const headline = "Tradition Tailored With Elegance".split(" ");

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink-950"
    >
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Royal Indian sherwani — Studio Ethnic editorial"
          className="hero-bg h-full w-full object-cover object-[60%_30%] sm:object-[55%_25%]"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/30 to-ink-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(165,22,22,0.18)_0%,transparent_55%)]" />
      </div>

      <div className="relative z-10 container-luxury flex min-h-[100svh] flex-col justify-between pt-28 sm:pt-32 pb-10 sm:pb-14">
        <div className="hero-meta flex items-center justify-between gap-6 text-bone/60">
          <span className="font-sans text-[10px] sm:text-[10.5px] uppercase tracking-widest3">
            Est. {BRAND.parent}
          </span>
          <span className="hidden md:inline font-sans text-[10.5px] uppercase tracking-widest3">
            New Delhi · India
          </span>
        </div>

        <div className="max-w-3xl">
          <div className="hero-eyebrow flex items-center gap-3 text-bone/70">
            <span className="h-px w-10 bg-crimson-500/80" />
            <span className="eyebrow !text-bone/70">
              Designer Ethnic Menswear
            </span>
          </div>

          <h1 className="hero-headline mt-5 sm:mt-6 font-serif text-[2.25rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.25rem] text-balance text-bone">
            {headline.map((w, i) => (
              <span
                key={`${w}-${i}`}
                className="inline-block overflow-hidden align-bottom mr-[0.2em] last:mr-0"
              >
                <span className="word inline-block">{w}</span>
              </span>
            ))}
          </h1>

          <div className="mt-5 sm:mt-6 max-w-xl">
            <p className="hero-sub font-serif italic text-bone/80 text-base sm:text-lg md:text-xl leading-relaxed">
              A modern Indian couture studio crafting sherwanis, kurta pajama
              and indo-western silhouettes for the contemporary groom.
            </p>
          </div>

          <div className="hero-cta mt-8 sm:mt-10">
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#collections"
                className="btn-primary !h-12 flex items-center justify-center whitespace-nowrap w-full sm:w-auto"
              >
                Explore Collection
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="#contact"
                className="btn-ghost !h-12 flex items-center justify-center whitespace-nowrap w-full sm:w-auto"
              >
                Book Consultation
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center sm:justify-start gap-2 font-sans text-[11px] uppercase tracking-widest2 text-bone/70 hover:text-bone transition-colors whitespace-nowrap w-full sm:w-auto lg:ml-1"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                Visit Studio
              </a>
            </div>
          </div>
        </div>

        <div className="hero-meta mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 border-t border-bone/10 pt-7">
          <Stat label="Couture Pieces" value="850+" />
          <Stat label="Weddings Styled" value="1.2K" />
          <Stat label="Years of Craft" value="18" />
          <Stat label="Master Tailors" value="24" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ink-950" />
    </section>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}): React.ReactElement {
  return (
    <div className="flex flex-col">
      <span className="font-display text-2xl md:text-3xl text-bone tracking-wider">
        {value}
      </span>
      <span className="mt-1 font-sans text-[10.5px] uppercase tracking-widest3 text-bone/55">
        {label}
      </span>
    </div>
  );
}
