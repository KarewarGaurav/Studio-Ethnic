import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar(): React.ReactElement {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = (): void => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-[background-color,backdrop-filter,border-color,padding] duration-500 ease-out",
        scrolled
          ? "bg-ink-950/92 backdrop-blur-lg border-b border-bone/10 py-3"
          : "bg-gradient-to-b from-ink-950/85 via-ink-950/40 to-transparent border-b border-transparent py-4 lg:py-5",
      )}
    >
      <div className="flex w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
        <a
          href="#home"
          className="flex items-center gap-3 sm:gap-3.5 group min-w-0 shrink-0"
          aria-label="Studio Ethnic — Home"
        >
          <span className="relative inline-flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 shrink-0">
            <img
              src="/Favicon.png"
              alt="Studio Ethnic — a unit of SatRa Inc."
              width={128}
              height={128}
              decoding="async"
              loading="eager"
              draggable={false}
              className="h-full w-full object-contain select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
              style={{ imageRendering: "auto" }}
            />
          </span>
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-display text-[12px] sm:text-[13px] lg:text-[14px] uppercase tracking-widest2 text-bone whitespace-nowrap">
              Studio Ethnic
            </span>
            <span className="hidden sm:inline font-sans text-[8.5px] lg:text-[9px] uppercase tracking-widest3 text-bone/50 whitespace-nowrap">
              {BRAND.parent}
            </span>
          </span>
        </a>

        <nav
          className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-9 2xl:gap-11 min-w-0 px-4 overflow-hidden"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4 xl:gap-5 shrink-0">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            aria-label={`Call ${BRAND.phoneIntl}`}
            className="hidden xl:inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest2 text-bone/75 hover:text-bone transition-colors whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            {BRAND.phoneIntl}
          </a>
          <span
            aria-hidden="true"
            className="hidden xl:inline-block h-5 w-px bg-bone/15"
          />
          <a
            href="#contact"
            className="btn-primary !py-2.5 !px-4 xl:!px-5 !text-[10px] xl:!text-[10.5px] whitespace-nowrap shrink-0"
          >
            Book Consultation
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden relative inline-flex h-10 w-10 shrink-0 items-center justify-center border border-bone/15 text-bone hover:border-bone/40 transition-colors"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-out",
          open ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="px-4 sm:px-6 pt-6 pb-8 border-t border-bone/10 mt-3 bg-ink-950/95 backdrop-blur-md">
          <nav className="flex flex-col gap-5" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-serif text-2xl text-bone/90 hover:text-crimson-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="divider-line mt-7" />
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="btn-ghost !justify-start"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
              {BRAND.phoneIntl}
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary !justify-center"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
