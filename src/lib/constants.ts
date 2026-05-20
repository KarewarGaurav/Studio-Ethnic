export const BRAND = {
  name: "Studio Ethnic",
  parent: "A Unit of SatRa Inc.",
  tagline: "Luxury Indian Couture Redefined",
  owner: "Satish Sethi",
  phoneIntl: "+91 99111 48971",
  phoneRaw: "+919911148971",
  email: "studio@studioethnic.in",
  whatsapp: "https://wa.me/919911148971",
  instagram: "https://instagram.com/studioethnic",
  facebook: "https://facebook.com/studioethnic",
  address: {
    line1: "A-90, Veer Sarvarkar Marg",
    line2: "Near Bikanerwala, Lajpat Nagar-II",
    line3: "New Delhi – 110024",
    city: "New Delhi",
    country: "India",
  },
  hours: "Mon — Sat · 11:00 — 20:30",
} as const;

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Wedding Wear", href: "#wedding" },
  { label: "Ethnic Styles", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export interface Collection {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly description: string;
  readonly image: string;
  readonly index: string;
}

export const COLLECTIONS: readonly Collection[] = [
  {
    id: "kurta-pajama",
    name: "Kurta Pajama",
    subtitle: "Everyday Refinement",
    description:
      "Hand-loomed cottons and silks tailored for the modern Indian man.",
    image: "/images/col-kurta-pajama.png",
    index: "№ 01",
  },
  {
    id: "pathani",
    name: "Pathani Collection",
    subtitle: "Heritage Reimagined",
    description:
      "Statement Pathani suits with structured silhouettes and tonal embroidery.",
    image: "/images/col-pathani.png",
    index: "№ 02",
  },
  {
    id: "indo-western",
    name: "Indo-Western Wear",
    subtitle: "Modern Crossover",
    description:
      "Bandhgalas, jodhpuris and waistcoats engineered for contemporary occasions.",
    image: "/images/col-indo-western.png",
    index: "№ 03",
  },
  {
    id: "festive",
    name: "Festive Collection",
    subtitle: "Crafted for Celebration",
    description:
      "Jewel-toned silks, hand-finished placket detailing and ceremonial drape.",
    image: "/images/col-festive.png",
    index: "№ 04",
  },
  {
    id: "wedding",
    name: "Wedding Couture",
    subtitle: "Sherwani · Bandhgala · Achkan",
    description:
      "Custom couture for the once-in-a-lifetime ceremony. Bespoke fittings, hand zardozi.",
    image: "/images/col-wedding.png",
    index: "№ 05",
  },
  {
    id: "shirts",
    name: "Designer Shirts",
    subtitle: "Tailored Statements",
    description:
      "Razor-cut shirts in linen, satin and Egyptian cotton with placket embroidery.",
    image: "/images/col-shirts.png",
    index: "№ 06",
  },
] as const;

export interface GalleryItem {
  readonly src: string;
  readonly alt: string;
  readonly index: string;
  readonly title: string;
  readonly tag: string;
  readonly span: string;
}

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    src: "/images/hero-sherwani.png",
    alt: "Royal sherwani wedding couture — Studio Ethnic",
    index: "№ 05",
    title: "Wedding Couture",
    tag: "Sherwani · Bandhgala · Achkan",
    span: "lg:col-span-6 lg:row-span-2",
  },
  {
    src: "/images/wedding-groom.png",
    alt: "The Groom — Royal ethnic styling",
    index: "The Groom",
    title: "Couture, ceremonial, considered",
    tag: "Royal wedding editorial",
    span: "lg:col-span-3 lg:row-span-2",
  },
  {
    src: "/images/col-shirts.png",
    alt: "Designer Shirts — Studio Ethnic",
    index: "№ 06",
    title: "Designer Shirts",
    tag: "Tailored statements",
    span: "lg:col-span-3",
  },
  {
    src: "/images/col-kurta-pajama.png",
    alt: "Kurta Pajama — Studio Ethnic",
    index: "№ 01",
    title: "Kurta Pajama",
    tag: "Everyday refinement",
    span: "lg:col-span-3",
  },
  {
    src: "/images/col-festive.png",
    alt: "Festive Collection — Studio Ethnic",
    index: "№ 04",
    title: "Festive Collection",
    tag: "Crafted for celebration",
    span: "lg:col-span-3",
  },
  {
    src: "/images/col-indo-western.png",
    alt: "Indo-Western Wear — Studio Ethnic",
    index: "№ 03",
    title: "Indo-Western Wear",
    tag: "Modern crossover",
    span: "lg:col-span-3",
  },
  {
    src: "/images/col-pathani.png",
    alt: "Pathani Collection — Studio Ethnic",
    index: "№ 02",
    title: "Pathani Collection",
    tag: "Heritage reimagined",
    span: "lg:col-span-3",
  },
  {
    src: "/images/gallery-1.png",
    alt: "Hand-finished bandhgala detail",
    index: "Atelier",
    title: "Hand finishing",
    tag: "Pearl buttons · zardozi",
    span: "lg:col-span-3",
  },
  {
    src: "/images/gallery-3.png",
    alt: "Embroidered sherwani back detail",
    index: "Detail",
    title: "Embroidery study",
    tag: "Back zardozi pattern",
    span: "lg:col-span-3",
  },
] as const;

export interface Testimonial {
  readonly id: string;
  readonly quote: string;
  readonly name: string;
  readonly role: string;
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "t1",
    quote:
      "Studio Ethnic crafted my wedding sherwani with the kind of care that turns a garment into a memory. Every stitch told a story.",
    name: "Aarav Mehra",
    role: "Groom · Udaipur Wedding",
  },
  {
    id: "t2",
    quote:
      "The pathani fit was impeccable — modern, structured and unmistakably regal. I have never felt more myself in a piece of clothing.",
    name: "Vikram Singh",
    role: "Founder · House of Saanj",
  },
  {
    id: "t3",
    quote:
      "Their bandhgala redefined my idea of indo-western. Heirloom craftsmanship with a perfectly contemporary silhouette.",
    name: "Rohan Kapoor",
    role: "Cinematographer",
  },
] as const;

export const MARQUEE_WORDS: readonly string[] = [
  "Bespoke Couture",
  "Hand Zardozi",
  "Lajpat Nagar · New Delhi",
  "Studio Ethnic",
  "Crafted Since 2006",
  "Heritage · Modern · Tailored",
  "A Unit of SatRa Inc.",
] as const;
