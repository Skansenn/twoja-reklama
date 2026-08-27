import { ArrowRight, PenTool, Printer, Ruler, Wrench } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    icon: Ruler,
    title: "Pomiar i wycena",
    body: "Przyjeżdżamy na miejsce, mierzymy elewację lub konstrukcję i sprawdzamy, co da się zamontować. Wycena rozbita na materiał, projekt i montaż.",
    duration: "24 h",
  },
  {
    icon: PenTool,
    title: "Projekt graficzny",
    body: "Przygotowujemy wizualizację na zdjęciu Twojego budynku, żebyś zobaczył efekt przed drukiem. Dwie rundy poprawek w cenie.",
    duration: "1–2 dni",
  },
  {
    icon: Printer,
    title: "Druk i konfekcja",
    body: "Druk solwentowy 1440 dpi, zgrzewanie brzegów, oczkowanie, frezowanie płyt. Wszystko na miejscu, bez wysyłania w Polskę.",
    duration: "48–72 h",
  },
  {
    icon: Wrench,
    title: "Montaż i odbiór",
    body: "Nasza ekipa z własnym sprzętem, także na wysokości. Sprzątamy po sobie i przekazujemy dokumentację zdjęciową.",
    duration: "1 dzień",
  },
];

const PROOFS = [
  "Jedna umowa i jedna faktura zamiast trzech podwykonawców",
  "Materiały z gramaturą podaną wprost w ofercie — wiesz, co kupujesz",
  "Termin montażu zapisany w zamówieniu, nie ustalany na telefon",
];

export function Solution() {
  return (
    <section id="jak-dzialamy" className="scroll-mt-24 bg-forest-50 py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Wizual po LEWEJ — odwrotnie niż w Hero */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <ol className="relative space-y-3">
              {/* Pionowa oś procesu */}
              <span
                aria-hidden="true"
                className="absolute bottom-10 left-[27px] top-10 w-px bg-gradient-to-b from-primary via-primary-200 to-transparent"
              />

              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    className="relative flex gap-5 rounded-2xl border border-ink-200 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-lift sm:p-6"
                  >
                    <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-forest-900 text-primary">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-500">
                          Etap {index + 1}
                        </span>
                        <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-bold text-primary-800">
                          {step.duration}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold text-ink-900">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-forest-900 px-6 py-5">
              <p className="text-sm font-medium text-forest-300">
                Od pierwszego telefonu do gotowej reklamy
              </p>
              <p className="font-heading text-2xl font-extrabold text-primary">5–7 dni roboczych</p>
            </div>
          </div>

          {/* Tekst po PRAWEJ */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Nasze rozwiązanie"
              title={
                <>
                  Jeden zespół od projektu{" "}
                  <span className="text-primary-800">po ostatnią śrubę</span>
                </>
              }
              description="Nie zlecamy druku na zewnątrz i nie wynajmujemy montażystów z ogłoszenia. Cały proces zamykamy u siebie w Radomiu, dzięki czemu za termin i jakość odpowiada jedna osoba — Twój opiekun zlecenia."
            />

            <ul className="mt-8 space-y-4">
              {PROOFS.map((proof) => (
                <li key={proof} className="flex gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary ring-4 ring-primary-100"
                  />
                  <span className="text-base leading-relaxed text-ink-700">{proof}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button href="#kontakt">
                Umów bezpłatny pomiar
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
