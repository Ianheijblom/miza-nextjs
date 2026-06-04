import type { Settings } from "@/types/cms";

/**
 * Fallback/placeholder-instellingen voor fase 2 & 3.
 * Wordt in fase 4 vervangen door een CMS Settings-singleton.
 * Waarden komen uit de bron-HTML (zie CLAUDE.md "Placeholder-waarden").
 * De echte gegevens vult Ian later in via het CMS of `.env.local`.
 */
export const settings: Settings = {
  phone: "010 123 4567",
  phoneRaw: "0101234567",
  email: "info@mizagroup.nl",
  whatsapp: "31101234567",
  whatsappLabel: "Stuur ons een WhatsApp-bericht",

  workArea: "Randstad: Rotterdam tot Apeldoorn",

  socials: {
    instagram: "#instagram",
    facebook: "#facebook",
    linkedin: "#linkedin",
    tiktok: "#tiktok",
  },

  kvk: "12345678",

  trustItems: [
    { label: "5-sterren reviews" },
    { label: "Duidelijke communicatie" },
    { label: "Vrijblijvende offerte" },
    { label: "Garantie op werkzaamheden" },
  ],

  seo: {
    defaultTitle: "Miza Group — Aannemer in de Randstad",
    titleTemplate: "%s | Miza Group",
    defaultDescription:
      "Miza Group BV. Aannemer voor renovatie, verbouw en onderhoud in de Randstad. Voor particuliere woningeigenaren én zakelijke opdrachtgevers.",
    defaultOgImage: "/og-default.jpg",
    siteUrl: "https://mizagroup.nl",
  },
};
