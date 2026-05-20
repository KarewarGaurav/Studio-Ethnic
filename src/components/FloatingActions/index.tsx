import { useEffect, useState } from "react";
import { Phone, ArrowUp } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { BRAND } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function FloatingActions(): React.ReactElement {
  const [show, setShow] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = (): void => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed z-40 bottom-5 right-5 sm:bottom-7 sm:right-7 flex flex-col gap-3 items-end">
      <a
        href={BRAND.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Studio Ethnic"
        className="group inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-10px_rgba(37,211,102,0.6)] hover:scale-105 transition-transform"
      >
        <WhatsAppIcon size={20} />
      </a>
      <a
        href={`tel:${BRAND.phoneRaw}`}
        aria-label="Call Studio Ethnic"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-crimson-500 text-bone shadow-[0_10px_30px_-10px_rgba(165,22,22,0.65)] hover:bg-crimson-600 hover:scale-105 transition-all"
      >
        <Phone className="h-5 w-5" strokeWidth={1.5} />
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 border border-bone/15 text-bone/80 transition-all duration-300 hover:border-bone/40 hover:text-bone",
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none",
        )}
      >
        <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}

