import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

const { contact } = siteConfig;

const CHANNELS = [
  {
    icon: Phone,
    label: "Zadzwoń",
    value: contact.phone,
    note: contact.hours,
    href: contact.phoneHref,
  },
  {
    icon: Mail,
    label: "Napisz",
    value: contact.email,
    note: "Odpowiadamy w ciągu 24 godzin",
    href: contact.emailHref,
  },
  {
    icon: MapPin,
    label: "Przyjedź",
    value: contact.street,
    note: contact.postal,
    href: contact.mapsHref,
  },
];

const BEFORE = [
  "Wymiary miejsca albo zdjęcie elewacji z telefonu",
  "Logo w pliku wektorowym, jeśli je masz",
  "Termin, na który reklama ma być gotowa",
  "Informacja, czy potrzebny jest montaż u Ciebie",
];

const AFTER = [
  "Wycena rozbita na materiał, projekt i montaż",
  "Konkretna data gotowości, nie widełki",
  "Wizualizacja na zdjęciu Twojego budynku",
];

export function Contact() {
  return (
    <section id="kontakt" className="scroll-mt-24 bg-white py-20 md:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-forest-950">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="bg-grid-dark absolute inset-0 opacity-50" />
            <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
          </div>

          <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:gap-16 lg:p-16">
            {/* Kanały kontaktu */}
            <div className="min-w-0 lg:col-span-7">
              <SectionHeading
                theme="dark"
                align="left"
                eyebrow="Kontakt"
                title={
                  <>
                    Opisz pomysł — <span className="text-primary">resztę policzymy</span> my
                  </>
                }
                description="Najszybciej działa telefon: w pięć minut ustalimy format, materiał i realny termin. Wycena jest bezpłatna i nie zobowiązuje do zamówienia."
              />

              <ul className="mt-9 space-y-3">
                {CHANNELS.map((channel) => {
                  const Icon = channel.icon;
                  const isExternal = channel.href.startsWith("http");

                  return (
                    <li key={channel.label}>
                      <Link
                        href={channel.href}
                        {...(isExternal
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white/[0.08] sm:gap-5 sm:p-5"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-forest-950 sm:h-12 sm:w-12">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-forest-400">
                            {channel.label}
                          </p>
                          {/* break-words, nie truncate: adres e-mail ma się
                              zawinąć, a nie zostać ucięty wielokropkiem. */}
                          <p className="mt-1 break-words font-heading text-base font-bold text-white sm:text-lg">
                            {channel.value}
                          </p>
                          <p className="mt-0.5 text-xs text-forest-400">{channel.note}</p>
                        </div>

                        {/* Strzałka to czysta dekoracja — na wąskich ekranach
                            oddaje miejsce adresowi e-mail. */}
                        <ArrowUpRight
                          className="hidden h-5 w-5 shrink-0 text-forest-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:block"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-6 flex items-center gap-2.5 text-sm text-forest-400">
                <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Pracownia czynna {contact.hours}. Montaże realizujemy również w soboty po
                wcześniejszym ustaleniu.
              </p>
            </div>

            {/* Checklisty */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  Przygotuj do rozmowy
                </p>
                <ul className="mt-5 space-y-3.5">
                  {BEFORE.map((item, index) => (
                    <li key={item} className="flex gap-3.5">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-white/10 text-[11px] font-bold text-primary">
                        {index + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-forest-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-2xl bg-primary p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-forest-900/70">
                  Dostaniesz w odpowiedzi
                </p>
                <ul className="mt-5 space-y-3.5">
                  {AFTER.map((item) => (
                    <li key={item} className="flex gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-forest-950"
                      />
                      <span className="text-sm font-medium leading-relaxed text-forest-950">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-forest-900/20 pt-5 font-heading text-sm font-bold text-forest-950">
                  Wszystko w ciągu 24 godzin roboczych.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
