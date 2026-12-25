import { Building2, Radius, Ruler, Users } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

const FACTS = [
  {
    icon: Building2,
    value: "Radom",
    label: `Siedziba przy ${siteConfig.contact.streetLocative}`,
  },
  {
    icon: Radius,
    value: "100 km",
    label: "Promień dojazdu z montażem i serwisem",
  },
  {
    icon: Users,
    value: "4 osoby",
    label: "Stała ekipa montażowa, bez podwykonawców",
  },
  {
    icon: Ruler,
    value: "3,2 m",
    label: "Maksymalna szerokość druku bez łączeń",
  },
];

export function About() {
  return (
    /* Bez górnego odstępu: nad sekcją jest biały pomocnik, który ma już swój. */
    <section id="o-nas" className="scroll-mt-28 bg-white pb-20 md:pb-28">
      <Container>
        <div className="overflow-hidden rounded-2xl border border-ink-200 bg-forest-50">
          <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:gap-16 lg:p-16">
            {/* Narracja */}
            <div className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="O firmie"
                title={
                  <>
                    Lokalna pracownia, która{" "}
                    <span className="text-primary-800">sama montuje</span> to, co drukuje
                  </>
                }
              />

              <div className="mt-7 space-y-5 text-base leading-relaxed text-ink-600">
                <p>
                  Jesteśmy agencją reklamową z Radomia, znajdziesz nas przy{" "}
                  {siteConfig.contact.streetLocative}. Mamy własny ploter, spawarkę do banerów i
                  stół montażowy, więc każde zlecenie, które przyjmujemy, powstaje u nas. Nie
                  pośredniczymy w druku i nie odsyłamy klientów do zaprzyjaźnionej firmy.
                </p>
                <p>
                  Zaczynamy od pytania, kto ma zobaczyć Twoją reklamę i z jakiej odległości.
                  Dopiero potem dobieramy format, materiał i sposób podświetlenia. Dzięki temu
                  szyld nad małym gabinetem nie kosztuje jak konstrukcja przy trasie, a baner
                  przy obwodnicy jest czytelny z pasa ruchu, a nie z chodnika.
                </p>
                <p>
                  Największą część zleceń stanowią u nas firmy, które wracają po drugą, trzecią i
                  czwartą realizację — najpierw szyld, potem oklejone auto, potem odzież dla
                  ekipy. To dla nas najuczciwszy miernik tego, czy robimy dobrą robotę.
                </p>
              </div>

              <div className="mt-8 border-l-2 border-primary pl-5">
                <p className="font-heading text-lg font-bold text-ink-900">
                  {siteConfig.tagline}
                </p>
                <p className="mt-1 text-sm text-ink-600">
                  — zespół {siteConfig.name} {siteConfig.city}
                </p>
              </div>
            </div>

            {/* Twarde dane */}
            <div className="lg:col-span-6">
              <dl className="grid gap-4 sm:grid-cols-2">
                {FACTS.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.value}
                      className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50">
                        <Icon className="h-5 w-5 text-primary-800" aria-hidden="true" />
                      </span>
                      <dt className="sr-only">{fact.label}</dt>
                      <dd className="mt-5">
                        <span className="block font-heading text-2xl font-extrabold tracking-tight text-ink-900">
                          {fact.value}
                        </span>
                        <span className="mt-2 block text-sm leading-snug text-ink-500">
                          {fact.label}
                        </span>
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-4 rounded-2xl bg-forest-900 p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  Park maszynowy
                </p>
                <ul className="mt-5 space-y-3.5">
                  {[
                    "Ploter solwentowy 1440 dpi, szerokość 3,2 m",
                    "Ploter tnący do folii i oklein samochodowych",
                    "Zgrzewarka do banerów i konfekcja na miejscu",
                    "Podnośnik koszowy do montażu na 18 m",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-forest-300">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
