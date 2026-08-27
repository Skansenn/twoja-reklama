import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";

const { contact, social } = siteConfig;

const SERVICES = [
  "Banery i druk wielkoformatowy",
  "Szyldy, tablice i kasetony LED",
  "Litery przestrzenne 3D",
  "Oklejanie pojazdów i witryn",
  "Poligrafia, odzież i gadżety",
  "Montaż, serwis i wymiana",
];

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.77-3.89 1.1 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
      {...props}
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-forest-950">
      <Container>
        <div className="grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-8">
          {/* Marka */}
          <div className="lg:col-span-4">
            <Logo width={190} />

            <p className="mt-7 max-w-sm text-sm leading-relaxed text-forest-400">
              Projekt, druk i montaż reklamy zewnętrznej w jednym miejscu. Banery, szyldy,
              kasetony, litery 3D i oklejanie pojazdów — {siteConfig.city} i okolice w promieniu
              100 km.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <Link
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-forest-400 transition-colors hover:border-primary/40 hover:text-primary"
              >
                <FacebookIcon className="h-[18px] w-[18px]" />
              </Link>
              <Link
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-forest-400 transition-colors hover:border-primary/40 hover:text-primary"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </Link>
            </div>

            <div className="mt-8">
              <Button href="#kontakt" size="md">
                Darmowa wycena
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>

          {/* Nawigacja */}
          <nav aria-label="Nawigacja w stopce" className="lg:col-span-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              Nawigacja
            </h2>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-forest-400 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#o-nas"
                  className="text-sm text-forest-400 transition-colors hover:text-primary"
                >
                  O firmie
                </Link>
              </li>
            </ul>
          </nav>

          {/* Usługi */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              Co robimy
            </h2>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service} className="text-sm leading-snug text-forest-400">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              Kontakt
            </h2>
            <ul className="mt-5 space-y-4">
              <li>
                <Link
                  href={contact.phoneHref}
                  className="group flex items-start gap-3 text-sm text-forest-400 transition-colors hover:text-primary"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="font-semibold text-white group-hover:text-primary">
                    {contact.phone}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href={contact.emailHref}
                  className="group flex items-start gap-3 text-sm text-forest-400 transition-colors hover:text-primary"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="break-all">{contact.email}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={contact.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-sm text-forest-400 transition-colors hover:text-primary"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    {contact.street}
                    <br />
                    {contact.postal}
                  </span>
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs text-forest-400">{contact.hours}</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 sm:flex-row">
          <p className="text-xs text-forest-400">
            &copy; {year} {siteConfig.legalName}. Wszelkie prawa zastrzeżone.
          </p>
          <p className="text-xs text-forest-400">{siteConfig.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
