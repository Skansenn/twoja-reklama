import { Banknote, CalendarX2, CloudRain, EyeOff, Users } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROBLEMS = [
  {
    icon: EyeOff,
    title: "Klienci mijają Twój lokal",
    body: "Wyblakła tabliczka nad drzwiami albo szyld schowany za drzewem. Kierowca ma 3 sekundy na decyzję — jeśli nie odczyta nazwy, jedzie dalej do konkurencji.",
    metric: "3 s",
    metricLabel: "tyle trwa decyzja przy 50 km/h",
  },
  {
    icon: CloudRain,
    title: "Baner nie dożył drugiego sezonu",
    body: "Tani wydruk na cienkiej folii blaknie po kilku miesiącach, a źle wzmocnione brzegi puszczają przy pierwszej wichurze. Zamiast reklamy masz szmatę na płocie.",
    metric: "2×",
    metricLabel: "częstsza wymiana przy materiale 340 g",
  },
  {
    icon: Users,
    title: "Trzy firmy, zero odpowiedzialności",
    body: "Grafik odsyła do drukarni, drukarnia do montażysty, a montażysta twierdzi, że plik był zły. Ty tracisz tydzień na telefony i nikt nie bierze sprawy na siebie.",
    metric: "3",
    metricLabel: "podmioty w typowym zleceniu",
  },
  {
    icon: CalendarX2,
    title: "Termin puszcza tuż przed otwarciem",
    body: "Data otwarcia lub targów jest sztywna. Kiedy druk ślizga się o dwa dni, reklama pojawia się już po tym, jak wydałeś budżet na wydarzenie.",
    metric: "48 h",
    metricLabel: "typowe opóźnienie w sezonie",
  },
  {
    icon: Banknote,
    title: "Wycena bez konkretów",
    body: "Dostajesz jedną kwotę bez rozbicia na materiał, projekt i montaż. Nie wiesz, za co płacisz, ani czy da się to zrobić taniej bez utraty jakości.",
    metric: "0",
    metricLabel: "pozycji w typowej ofercie mailowej",
  },
];

export function PainPoints() {
  return (
    <section id="problemy" className="relative scroll-mt-24 bg-white py-20 md:py-28">
      <Container>
        <SectionHeading
          align="left"
          eyebrow="Dlaczego reklama nie działa"
          title={
            <>
              Pięć powodów, dla których budżet na reklamę{" "}
              <span className="text-brand-600">wyparowuje</span>
            </>
          }
          description="Zebraliśmy je z rozmów z klientami, którzy trafili do nas po nieudanej współpracy z kimś innym. Jeśli rozpoznajesz choć jeden punkt — da się to naprawić raz a dobrze."
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((problem, index) => {
            const Icon = problem.icon;
            /* Ostatnia karta wchodzi na pełną szerokość w układzie 2-kolumnowym. */
            const isLast = index === PROBLEMS.length - 1;

            return (
              <li
                key={problem.title}
                className={`group relative overflow-hidden rounded-2xl border border-ink-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift sm:p-7 ${
                  isLast ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-6 font-heading text-[7rem] font-extrabold leading-none text-ink-100 transition-colors duration-300 group-hover:text-brand-50"
                >
                  {index + 1}
                </span>

                <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-brand-50 ring-1 ring-inset ring-brand-100">
                  <Icon className="h-5 w-5 text-brand-600" aria-hidden="true" />
                </span>

                <h3 className="relative mt-5 text-lg font-bold text-ink-900">{problem.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-ink-600">
                  {problem.body}
                </p>

                <div className="relative mt-6 flex items-baseline gap-2.5 border-t border-ink-200 pt-4">
                  <span className="font-heading text-2xl font-extrabold text-brand-600">
                    {problem.metric}
                  </span>
                  <span className="text-xs leading-snug text-ink-500">
                    {problem.metricLabel}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
