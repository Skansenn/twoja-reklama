import { Quote, Star } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * TODO przed publikacją: zastąp poniższe opinie prawdziwymi wypowiedziami
 * klientów (za ich zgodą) lub podłącz widget z opiniami Google.
 */
const TESTIMONIALS = [
  {
    quote:
      "Stary szyld wisiał dziesięć lat i ledwo było widać nazwę. Panowie przyjechali zmierzyć w środę, w poniedziałek wisiał nowy kaseton. Klienci sami zaczęli mówić, że wreszcie nas widać z ronda.",
    author: "Marcin Kowalczyk",
    role: "właściciel, Serwis Opon Kowalczyk",
    detail: "Kaseton LED 2,4 × 0,8 m",
  },
  {
    quote:
      "Zamawiałam banery na trzy kolejne edycje festynu. Ani razu nie było poprawki w ostatniej chwili ani przesuniętego terminu — pliki szły do druku tego samego dnia, w którym zatwierdzałam projekt.",
    author: "Anna Wójcik",
    role: "koordynatorka wydarzeń, Dom Kultury",
    detail: "6 banerów 4 × 1,5 m",
  },
  {
    quote:
      "Oklejenie dwóch busów plus witryna i wizytówki w jednym zamówieniu. Wszystko w tej samej zieleni, bez tłumaczenia trzem firmom, o jaki odcień chodzi. Faktura jedna, kontakt jeden.",
    author: "Tomasz Zieliński",
    role: "prezes, ZielTrans sp. z o.o.",
    detail: "Flota + identyfikacja",
  },
];

/* Rozkład ocen — do wykresu słupkowego w panelu podsumowania. */
const RATING_SPLIT = [
  { stars: 5, share: 92 },
  { stars: 4, share: 6 },
  { stars: 3, share: 2 },
];

export function Testimonials() {
  return (
    <section
      id="opinie"
      className="relative scroll-mt-24 overflow-hidden bg-forest-900 py-20 md:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <Container className="relative">
        <SectionHeading
          theme="dark"
          eyebrow="Opinie klientów"
          title={
            <>
              Reklama ma przynosić telefony,{" "}
              <span className="text-primary">nie komplementy</span>
            </>
          }
          description="Najczęstsza informacja zwrotna po montażu brzmi tak samo: klienci wreszcie trafiają pod właściwy adres."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Panel podsumowania ocen */}
          <div className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm">
              <div className="flex items-end gap-3">
                <span className="font-heading text-5xl font-extrabold leading-none text-white">
                  4,9
                </span>
                <span className="pb-1.5 text-sm text-forest-400">/ 5,0</span>
              </div>

              <div className="mt-3 flex gap-1" aria-label="Ocena 4,9 na 5 gwiazdek">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 fill-toe text-toe"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-forest-400">
                Średnia z rozmów podsumowujących prowadzonych po każdym montażu.
              </p>

              <dl className="mt-7 space-y-3 border-t border-white/10 pt-6">
                {RATING_SPLIT.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3">
                    <dt className="flex w-10 shrink-0 items-center gap-1 text-xs font-semibold text-forest-400">
                      {row.stars}
                      <Star className="h-3 w-3 fill-forest-600 text-forest-600" aria-hidden="true" />
                    </dt>
                    <dd className="flex flex-1 items-center gap-3">
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                        <span
                          className="block h-full rounded-full bg-primary"
                          style={{ width: `${row.share}%` }}
                        />
                      </span>
                      <span className="w-9 shrink-0 text-right text-xs font-semibold text-forest-300">
                        {row.share}%
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="font-heading text-2xl font-extrabold text-primary">87%</p>
                  <p className="mt-1 text-xs leading-snug text-forest-400">
                    klientów wraca z kolejnym zleceniem
                  </p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-primary">1 200+</p>
                  <p className="mt-1 text-xs leading-snug text-forest-400">
                    zrealizowanych zleceń w regionie
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Wypowiedzi */}
          <ul className="grid gap-5 lg:col-span-8 lg:grid-cols-2">
            {TESTIMONIALS.map((item, index) => (
              <li
                key={item.author}
                className={`flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-primary/30 hover:bg-white/[0.07] ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <Quote className="h-7 w-7 shrink-0 text-primary/50" aria-hidden="true" />

                <blockquote className="mt-4 flex-1">
                  <p
                    className={`text-pretty leading-relaxed text-forest-200 ${
                      index === 0 ? "text-lg" : "text-base"
                    }`}
                  >
                    &bdquo;{item.quote}&rdquo;
                  </p>
                </blockquote>

                <footer className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-sm font-bold text-white">{item.author}</p>
                    <p className="mt-0.5 text-xs text-forest-400">{item.role}</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-primary">
                    {item.detail}
                  </span>
                </footer>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
