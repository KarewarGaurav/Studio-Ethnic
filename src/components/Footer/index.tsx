import { Phone, Mail, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/icons/Brand";
import { BRAND, NAV_LINKS } from "@/lib/constants";

export function Footer(): React.ReactElement {
  return (
    <footer className="relative bg-ink-950 border-t border-bone/10 pt-16 sm:pt-20 pb-8">
      <div className="container-luxury">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14">
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="relative inline-block h-12 w-12 overflow-hidden rounded-full ring-1 ring-bone/15">
                <img
                  src="/Favicon.png"
                  alt="Studio Ethnic"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-[15px] uppercase tracking-widest2 text-bone">
                  {BRAND.name}
                </span>
                <span className="font-sans text-[9.5px] uppercase tracking-widest3 text-bone/55">
                  {BRAND.parent}
                </span>
              </span>
            </a>
            <p className="mt-6 font-serif italic text-bone/65 text-base leading-relaxed max-w-sm">
              {BRAND.tagline}. A modern Indian couture studio, dressing the
              contemporary groom from our Lajpat Nagar atelier.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-bone/20 text-bone/80 hover:border-crimson-400 hover:text-crimson-300 transition-colors"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                aria-label="Phone"
                className="inline-flex h-10 w-10 items-center justify-center border border-bone/20 text-bone/80 hover:border-crimson-400 hover:text-crimson-300 transition-colors"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center border border-bone/20 text-bone/80 hover:border-crimson-400 hover:text-crimson-300 transition-colors"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-sans text-[10.5px] uppercase tracking-widest3 text-bone/55 mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-serif text-bone/80 hover:text-bone transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-sans text-[10.5px] uppercase tracking-widest3 text-bone/55 mb-5">
              The Atelier
            </h4>
            <ul className="space-y-4 text-bone/75">
              <li className="flex items-start gap-3 font-serif text-[15px]">
                <MapPin className="h-4 w-4 mt-1 shrink-0 text-bone/55" strokeWidth={1.5} />
                <span>
                  {BRAND.address.line1}
                  <br />
                  {BRAND.address.line2}
                  <br />
                  {BRAND.address.line3}
                </span>
              </li>
              <li className="flex items-start gap-3 font-serif text-[15px]">
                <Phone className="h-4 w-4 mt-1 shrink-0 text-bone/55" strokeWidth={1.5} />
                <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-bone">
                  {BRAND.phoneIntl}
                </a>
              </li>
              <li className="flex items-start gap-3 font-serif text-[15px]">
                <Mail className="h-4 w-4 mt-1 shrink-0 text-bone/55" strokeWidth={1.5} />
                <a href={`mailto:${BRAND.email}`} className="hover:text-bone">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-line mt-14" />

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-bone/45">
          <p className="font-sans text-[10.5px] uppercase tracking-widest2">
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.parent}
          </p>
          <p className="font-serif italic text-sm">
            Designed in New Delhi. Tailored by hand.
          </p>
        </div>
      </div>
    </footer>
  );
}
