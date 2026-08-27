import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

const STATS = [
  { value: "1 200+", label: "zrealizowanych zleceń" },
  { value: "48 h", label: "druk w trybie ekspres" },
  { value: "5 lat", label: "gwarancji na kasetony" },
  { value: "100%", label: "montaż własną ekipą" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-950 pb-16 pt-14 md:pb-24 md:pt-20">
      {/* Tło: siatka techniczna + poświata w kolorze logo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid-dark mask-fade-b absolute inset-0 opacity-70" />
        <div className="absolute -right-32 -top-40 h-[38rem] w-[38rem] rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-primary-900/50 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Kolumna tekstowa */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-forest-300 backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {siteConfig.city}, {siteConfig.contact.street} — realizacje w całym regionie
            </span>

            <h1 className="mt-7 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Twoja reklama{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10 text-primary">widoczna</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1.5 -z-0 h-4 rounded bg-primary/20 sm:bottom-2 sm:h-5"
                />
              </span>{" "}
              z drugiej strony ulicy
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-forest-300">
              Projektujemy, drukujemy i montujemy banery, szyldy, kasetony podświetlane oraz
              litery 3D. Jeden zespół prowadzi zlecenie od pomysłu po ostatnią śrubę — bez
              podwykonawców i przesuwanych terminów.
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {["Wycena w 24 h", "Własna ekipa montażowa", "Projekt graficzny w cenie"].map(
                (item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-forest-200"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ),
              )}
            </ul>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button href="#kontakt">
                Wyceń swoją reklamę
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button href="#uslugi" variant="linkDark">
                Zobacz zakres usług
              </Button>
            </div>
          </div>

          {/* Kolumna wizualna — żaba jako znak rozpoznawczy marki */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:ml-auto lg:mr-0">
              {/* Poświata pod zdjęciem */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 -z-10 rounded-[2rem] bg-primary/10 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-lift">
                <Image
                  src="/zaba.jpg"
                  alt="Rzekotka drzewna na liściu — znak rozpoznawczy Twojej Reklamy Radom"
                  width={1673}
                  height={1017}
                  priority
                  /* Kadr jest niemal kwadratowy, a zdjęcie to panorama 1,645:1.
                     Przy object-cover o rozmiarze źródła decyduje WYSOKOŚĆ
                     kadru, nie szerokość — stąd wartości większe niż 100vw.
                     Trzy progi odpowiadają h-[21rem] / sm:h-[26rem] / lg:h-[30rem]:
                     336×1,645≈553 px, 416×1,645≈684 px, 480×1,645≈790 px. */
                  sizes="(min-width: 1024px) 50rem, (min-width: 640px) 43rem, 35rem"
                  className="h-[21rem] w-full object-cover object-[42%_45%] sm:h-[26rem] lg:h-[30rem]"
                />

                {/* Wygaszenie dołu, żeby zdjęcie wtapiało się w sekcję */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/10 to-transparent"
                />

                {/* Pasek statusu na zdjęciu */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-forest-950/70 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  Radom i okolice
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pasek liczb */}
        <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:mt-24 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-forest-950 px-6 py-7 text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-heading text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1.5 block text-sm text-forest-400">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
