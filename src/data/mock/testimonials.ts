import type { Testimonial } from "@/types/cms";

/** 5 testimonials — letterlijk uit index.html homepage carousel. */
export const testimonials: Testimonial[] = [
  {
    _id: "t1",
    quote:
      "Onze hele renovatie liep precies zoals afgesproken. Dezelfde contactpersoon van begin tot eind, en ze stonden naast je in plaats van tegenover je.",
    authorName: "Familie van der Berg",
    authorRole: "Renovatie woning · Utrecht",
    authorAvatar: {
      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
      alt: "Portret van familie van der Berg",
    },
    audience: "particulier",
    featured: true,
    order: 1,
  },
  {
    _id: "t2",
    quote:
      "Wij beheren 14 complexen. Met Miza weten we dat afspraken worden nagekomen. Rapportages kloppen, planning klopt, kwaliteit klopt.",
    authorName: "Marc de Vries",
    authorRole: "Vastgoedbeheerder · Den Haag",
    authorAvatar: {
      src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80",
      alt: "Portret van Marc de Vries",
    },
    audience: "zakelijk",
    featured: true,
    order: 2,
  },
  {
    _id: "t3",
    quote:
      "De aanbouw is precies geworden wat we voor ogen hadden. Vakwerk, op tijd opgeleverd, en ze hebben ons door het hele vergunningstraject heen geholpen.",
    authorName: "Sanne & Joris",
    authorRole: "Aanbouw · Tuinwijk Utrecht",
    authorAvatar: {
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
      alt: "Portret van Sanne en Joris",
    },
    audience: "particulier",
    featured: true,
    order: 3,
  },
  {
    _id: "t4",
    quote:
      "De transformatie van het kantoor naar 8 appartementen was complex. Miza heeft het traject volledig gedragen, van constructie tot oplevering aan de huurders.",
    authorName: "Pieter Janssen",
    authorRole: "Vastgoedbelegger · Rotterdam",
    authorAvatar: {
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
      alt: "Portret van Pieter Janssen",
    },
    audience: "zakelijk",
    featured: true,
    order: 4,
  },
  {
    _id: "t5",
    quote:
      "We hebben een dakopbouw én een nieuwe badkamer laten doen. Alles in één traject geregeld, en wij konden tijdens het werk gewoon blijven wonen.",
    authorName: "Familie El Amrani",
    authorRole: "Dakopbouw · Amsterdam West",
    authorAvatar: {
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
      alt: "Portret van familie El Amrani",
    },
    audience: "particulier",
    featured: true,
    order: 5,
  },
];
