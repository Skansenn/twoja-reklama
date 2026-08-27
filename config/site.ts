/**
 * Jedno źródło prawdy dla danych firmy i nawigacji.
 * Dane kontaktowe pochodzą z twojareklama.com.pl.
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
    "Druk wielkoformatowy, szyldy, kasetony, litery 3D i oklejanie pojazdów. Projekt, produkcja i montaż w jednym miejscu — Radom, ul. Okulickiego 32.",
  url: "https://www.twojareklama.com.pl",
  locale: "pl_PL",

  contact: {
    phone: "604 880 167",
    phoneHref: "tel:+48604880167",
    email: "biuro@twojareklama.com.pl",
    emailHref: "mailto:biuro@twojareklama.com.pl",
    street: "ul. Okulickiego 32",
    postal: "26-600 Radom",
    hours: "pon.–pt. 8:00–16:00",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Okulickiego+32,+26-600+Radom",
  },

  social: {
    facebook: "https://www.facebook.com/twojareklamaradom",
    instagram: "https://www.instagram.com/twojareklama_radom/",
  },

  nav: [
    { label: "Usługi", href: "#uslugi" },
    { label: "Jak działamy", href: "#jak-dzialamy" },
    { label: "Cennik", href: "#cennik" },
    { label: "Opinie", href: "#opinie" },
    { label: "FAQ", href: "#faq" },
  ] satisfies NavItem[],
};

export type SiteConfig = typeof siteConfig;
