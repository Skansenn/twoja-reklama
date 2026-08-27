import { ChevronDown, MessagesSquare } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

const QUESTIONS = [
  {
    q: "Ile trwa realizacja zamówienia?",
    a: "Sam wydruk banera zamykamy w 48 godzinach od zatwierdzenia projektu, a w trybie ekspresowym nawet tego samego dnia. Szyld lub kaseton z pomiarem, projektem i montażem to zwykle 5–7 dni roboczych. Kompleksowa identyfikacja wizualna zajmuje 3–4 tygodnie, bo obejmuje kilka odrębnych produkcji.",
  },
  {
    q: "Czy przygotowujecie projekt graficzny, czy muszę dostarczyć gotowy plik?",
    a: "Robimy oba warianty. Jeśli masz gotowy plik, sprawdzamy go bezpłatnie pod kątem spadów, rozdzielczości i profilu kolorów. Jeśli nie masz — projektujemy od zera na podstawie Twojego logo i przygotowujemy wizualizację nałożoną na zdjęcie budynku, żebyś zobaczył efekt przed drukiem. Dwie rundy poprawek są wliczone w cenę.",
  },
  {
    q: "Jakie pliki przyjmujecie do druku?",
    a: "Najchętniej PDF, AI lub EPS z czcionkami zamienionymi na krzywe i grafiką w CMYK. Przyjmujemy też TIFF i JPG w rozdzielczości minimum 100 dpi w skali 1:1 dla dużych formatów. Pliki powyżej 20 MB najwygodniej przesłać przez WeTransfer na nasz adres e-mail.",
  },
  {
    q: "Czy montujecie reklamy na wysokości i czy załatwiacie formalności?",
    a: "Tak. Mamy własny podnośnik koszowy sięgający 18 metrów oraz uprawnienia do pracy na wysokości. Doradzamy też w kwestii zgód: w Radomiu część ulic objęta jest uchwałą krajobrazową, a montaż na budynku wspólnoty wymaga zgody zarządu. Podpowiadamy, jakie dokumenty przygotować, ale wniosek składa właściciel lokalu.",
  },
  {
    q: "Jak długo wytrzyma baner albo kaseton na zewnątrz?",
    a: "Baner 510 g z zabezpieczeniem UV zachowuje kolory przez około 2–3 sezony, przy czym brzegi i oczka decydują o tym, czy przetrwa wichury. Kasetony i tablice z dibondu objęte są u nas 5-letnią gwarancją na konstrukcję i moduły LED. Folie odlewane na pojazdach wytrzymują do 7 lat.",
  },
  {
    q: "Czy realizujecie zlecenia poza Radomiem?",
    a: "Tak, standardowo obsługujemy okolicę w promieniu około 100 kilometrów — między innymi Kozienice, Zwoleń, Szydłowiec, Białobrzegi, Grójec i Pionki. Dalsze wyjazdy też są możliwe, wtedy koszt dojazdu ekipy podajemy osobną pozycją w wycenie. Same wydruki bez montażu wysyłamy kurierem w całej Polsce.",
  },
  {
    q: "Jak wygląda wycena i płatność?",
    a: "Wycena jest bezpłatna i dostajesz ją w ciągu 24 godzin od kontaktu, rozbitą na materiał, projekt i montaż. Przy większych zleceniach pobieramy 30% zaliczki przed rozpoczęciem produkcji, resztę po odbiorze. Dla stałych klientów wystawiamy faktury z odroczonym terminem płatności.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-forest-50 py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Nagłówek przyklejony przy przewijaniu */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                align="left"
                eyebrow="FAQ"
                title={
                  <>
                    Pytania, które słyszymy{" "}
                    <span className="text-primary-800">najczęściej</span>
                  </>
                }
                description="Zebraliśmy odpowiedzi na siedem rzeczy, o które klienci pytają jeszcze przed wysłaniem zapytania."
              />

              <div className="mt-9 rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50">
                  <MessagesSquare className="h-5 w-5 text-primary-800" aria-hidden="true" />
                </span>
                <p className="mt-5 text-base font-bold text-ink-900">
                  Nie ma tu Twojego pytania?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  Zadzwoń pod {siteConfig.contact.phone} — odpowiadamy w godzinach{" "}
                  {siteConfig.contact.hours}.
                </p>
                <div className="mt-5">
                  <Button href="#kontakt" variant="outline" size="md" className="w-full">
                    Zadaj pytanie
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Akordeon oparty na natywnym details/summary */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-ink-200 overflow-hidden rounded-2xl border border-ink-200 bg-white">
              {QUESTIONS.map((item, index) => (
                /* Pierwsze pytanie otwarte — od razu widać, że lista jest rozwijalna. */
                <details key={item.q} open={index === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 px-6 py-5 transition-colors hover:bg-forest-50 sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base font-semibold leading-snug text-ink-900 sm:text-lg">
                      {item.q}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-ink-100 text-ink-600 transition-all duration-300 group-open:rotate-180 group-open:bg-primary group-open:text-forest-950"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </summary>
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                    <p className="max-w-prose text-sm leading-relaxed text-ink-600 sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
