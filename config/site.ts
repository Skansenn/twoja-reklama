/**
 * Jedno źródło prawdy dla danych firmy i nawigacji.
 * Dane kontaktowe pochodzą z twojareklama.com.pl (stan na 25.12.2026).
 */
export type NavItem = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Twoja Reklama",
  city: "Radom",
  legalName: "Twoja Reklama Radom",
  tagline: "Od pomysłu po realizację",
  description:
    "Druk wielkoformatowy, szyldy, kasetony, litery 3D i oklejanie pojazdów. Projekt, produkcja i montaż w jednym miejscu — Radom, ul. Tartaczna 3/5.",
  url: "https://www.twojareklama.com.pl",
  locale: "pl_PL",

  contact: {
    phone: "731 730 700",
    phoneHref: "tel:+48731730700",
    email: "biuro@twojareklama.com.pl",
    emailHref: "mailto:biuro@twojareklama.com.pl",
    street: "ul. Tartaczna 3/5",
    /* Miejscownik, do zdań typu „przy ul. …”. */
    streetLocative: "ul. Tartacznej 3/5",
    postal: "26-600 Radom",
    hours: "pon.–pt. 9:00–17:00",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Tartaczna+3%2F5,+26-600+Radom",
  },

  social: {
    facebook: "https://www.facebook.com/twojareklamaradom",
    instagram: "https://www.instagram.com/twojareklama_radom/",
  },

  nav: [
    { label: "Usługi", href: "#uslugi" },
    { label: "Jak działamy", href: "#jak-dzialamy" },
    { label: "Cennik", href: "#cennik" },
    { label: "FAQ", href: "#faq" },
  ] satisfies NavItem[],
};

export type SiteConfig = typeof siteConfig;
