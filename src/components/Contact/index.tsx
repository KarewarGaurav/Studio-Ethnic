import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Phone, Mail, MapPin, ArrowRight, Clock } from "lucide-react";
import { BRAND } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function Contact(): React.ReactElement {
  const rootRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  useGSAP(
    () => {
      gsap.from(".contact-side > *", {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact-side", start: "top 85%" },
      });
      gsap.from(".contact-form", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact-form", start: "top 85%" },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="contact"
      ref={rootRef}
      className="relative bg-ink-950 py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(165,22,22,0.14)_0%,transparent_55%)]" />
      <div className="container-luxury relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="contact-side lg:col-span-5">
            <div className="section-eyebrow">
              <span className="eyebrow">Book a private appointment</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-bone leading-[1.05] text-balance">
              Visit the atelier,
              <span className="block italic text-crimson-300 mt-2">
                step into couture.
              </span>
            </h2>
            <p className="mt-6 font-serif italic text-bone/70 text-lg max-w-md leading-relaxed">
              Schedule a one-on-one consultation with our master tailors.
              Private fittings, fabric selections, and a complimentary glass of
              chai.
            </p>

            <ul className="mt-10 space-y-5">
              <ContactRow
                icon={<MapPin className="h-4 w-4" />}
                label={BRAND.address.line1}
                sub={`${BRAND.address.line2}, ${BRAND.address.line3}`}
              />
              <ContactRow
                icon={<Phone className="h-4 w-4" />}
                label={BRAND.phoneIntl}
                sub="Mon–Sat · 11:00 — 20:30"
                href={`tel:${BRAND.phoneRaw}`}
              />
              <ContactRow
                icon={<Mail className="h-4 w-4" />}
                label={BRAND.email}
                sub="Bespoke enquiries"
                href={`mailto:${BRAND.email}`}
              />
              <ContactRow
                icon={<Clock className="h-4 w-4" />}
                label={BRAND.hours}
                sub="Sunday by appointment"
              />
            </ul>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="contact-form lg:col-span-7 bg-ink-900/60 border border-bone/10 p-7 sm:p-10 lg:p-12"
          >
            <h3 className="font-serif text-2xl sm:text-3xl text-bone">
              Request your appointment
            </h3>
            <p className="mt-2 font-sans text-[12px] uppercase tracking-widest2 text-bone/55">
              We respond within one business day.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field name="name" label="Full name" placeholder="Aarav Mehra" required />
              <Field name="phone" label="Phone" placeholder="+91 99000 00000" type="tel" required />
              <Field name="email" label="Email" placeholder="you@email.com" type="email" required className="sm:col-span-2" />
              <SelectField
                name="occasion"
                label="Occasion"
                options={["Wedding", "Engagement", "Festive", "Reception", "Other"]}
              />
              <Field name="date" label="Preferred date" type="date" />
            </div>

            <div className="mt-5">
              <label className="font-sans text-[11px] uppercase tracking-widest2 text-bone/55 block mb-2">
                Tell us about your vision
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="A short note about your event, silhouette and timeline."
                className="w-full bg-ink-950 border border-bone/15 px-4 py-3.5 text-bone placeholder:text-bone/30 font-serif text-[15px] focus:outline-none focus:border-crimson-400/70 transition-colors"
              />
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <p className="font-sans text-[10.5px] uppercase tracking-widest2 text-bone/45">
                By submitting you accept our privacy policy.
              </p>
              <button
                type="submit"
                className="btn-primary w-full sm:w-auto"
              >
                {submitted ? "Thank you — we'll be in touch" : "Send request"}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  sub,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  href?: string;
}): React.ReactElement {
  const content = (
    <div className="flex items-start gap-4 group">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-bone/15 text-bone/70 group-hover:border-crimson-400/60 group-hover:text-crimson-300 transition-colors">
        {icon}
      </span>
      <div>
        <p className="font-display text-sm uppercase tracking-widest2 text-bone group-hover:text-crimson-200 transition-colors">
          {label}
        </p>
        <p className="mt-1 font-serif italic text-bone/55 text-sm">{sub}</p>
      </div>
    </div>
  );

  return (
    <li>
      {href ? (
        <a href={href} className="block">
          {content}
        </a>
      ) : (
        content
      )}
    </li>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  required,
  className,
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  className?: string;
}): React.ReactElement {
  return (
    <div className={className}>
      <label className="font-sans text-[11px] uppercase tracking-widest2 text-bone/55 block mb-2">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-ink-950 border border-bone/15 px-4 py-3 text-bone placeholder:text-bone/30 font-serif text-[15px] focus:outline-none focus:border-crimson-400/70 transition-colors"
      />
    </div>
  );
}

function SelectField({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: readonly string[];
}): React.ReactElement {
  return (
    <div>
      <label className="font-sans text-[11px] uppercase tracking-widest2 text-bone/55 block mb-2">
        {label}
      </label>
      <select
        name={name}
        className="w-full bg-ink-950 border border-bone/15 px-4 py-3 text-bone font-serif text-[15px] focus:outline-none focus:border-crimson-400/70 transition-colors"
        defaultValue=""
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
