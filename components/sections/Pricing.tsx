import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Car,
  Clock,
  HardHat,
  Info,
  Layers,
  Printer,
  Ruler,
  Shirt,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Cennik JEDNOSTKOWY, nie pakietowy.
 *
 * Reklama zewnętrzna wycenia się na metry, sztuki i godziny montażu. Trzy
 * „pakiety” w stylu SaaS nie dają się tu porównać kolumnami, bo każda kolumna
 * zawierałaby inny produkt. Klient szuka ceny za m² banera albo za kaseton —
 * nie abonamentu.
 */
const GROUPS = [
  {
    icon: Printer,
    name: "Druk wielkoformatowy",
    note: "Cena za metr kwadratowy gotowego wydruku",
    items: [
      { label: "Baner 510 g, zgrzewane brzegi i oczka", price: "od 39 zł", unit: "/ m²" },
      { label: "Siatka mesh na rusztowanie lub ogrodzenie", price: "od 49 zł", unit: "/ m²" },
      { label: "Wydruk wnętrzowy, plakaty, fototapeta", price: "od 45 zł", unit: "/ m²" },
      { label: "Rollup 85 × 200 cm z kasetą i torbą", price: "od 220 zł", unit: "/ szt." },
    ],
  },
  {
    icon: Boxes,
    name: "Szyldy, tablice i kasetony",
    note: "Najczęściej zamawiane oznakowanie lokalu",
    items: [
      { label: "Tablica dibond 3 mm z wydrukiem i laminatem", price: "od 260 zł", unit: "/ m²" },
      { label: "Kaseton podświetlany LED, plexi lub dibond", price: "od 950 zł", unit: "/ m²" },
      { label: "Litery przestrzenne 3D, podświetlane", price: "od 260 zł", unit: "/ literę" },
      { label: "Litery ze styroduru bez podświetlenia", price: "od 55 zł", unit: "/ literę" },
    ],
  },
  {
    icon: Car,
    name: "Pojazdy i witryny",
    note: "Folie odlewane z trwałością do 7 lat",
    items: [
      { label: "Napisy cięte z folii — auto, witryna, drzwi", price: "od 70 zł", unit: "/ m²" },
      { label: "Oklejenie częściowe auta osobowego", price: "od 900 zł", unit: "/ auto" },
      { label: "Oklejenie busa lub dostawczego", price: "od 2 600 zł", unit: "/ auto" },
      { label: "Folia mrożona albo One Way Vision", price: "od 95 zł", unit: "/ m²" },
    ],
  },
  {
    icon: Shirt,
    name: "Poligrafia i odzież",
    note: "Im większy nakład, tym niższa cena sztuki",
    items: [
      { label: "Wizytówki 350 g, dwustronne, 100 szt.", price: "od 79 zł", unit: "/ komplet" },
      { label: "Ulotki A5, kreda 130 g, 1 000 szt.", price: "od 240 zł", unit: "/ nakład" },
      { label: "Koszulka polo z haftowanym logo", price: "od 65 zł", unit: "/ szt." },
      { label: "Bluza robocza z nadrukiem", price: "od 89 zł", unit: "/ szt." },
    ],
  },
  {
    icon: HardHat,
    name: "Projekt i montaż",
    note: "Doliczane tylko wtedy, gdy są potrzebne",
    items: [
      {
        label: "Projekt graficzny z wizualizacją na zdjęciu",
        price: "od 180 zł",
        unit: "/ projekt",
      },
      { label: "Montaż ekipy na miejscu", price: "od 180 zł", unit: "/ godz." },
      { label: "Podnośnik koszowy do 18 m", price: "od 550 zł", unit: "/ dzień" },
      { label: "Pomiar i wycena u Ciebie", price: "0 zł", unit: "bezpłatnie", free: true },
    ],
  },
];

const FACTORS = [
  {
    icon: Ruler,
    title: "Format i nakład",
    body: "Jeden baner 2 × 1 m kosztuje więcej za metr niż pięć takich samych. Przy powtarzalnych wydrukach cena jednostkowa spada nawet o jedną trzecią.",
  },
  {
    icon: Layers,
    title: "Materiał i gramatura",
    body: "Baner 510 g wytrzyma dwa razy dłużej niż 340 g przy różnicy kilku złotych na metrze. Gramaturę podajemy wprost, żebyś wiedział, co porównujesz.",
  },
  {
    icon: HardHat,
    title: "Wysokość i dostęp",
    body: "Montaż z drabiny nad wejściem to inny koszt niż praca z podnośnika nad ruchliwą ulicą, gdzie dochodzi zajęcie pasa i zabezpieczenie terenu.",
  },
  {
    icon: Clock,
    title: "Termin",
    body: "Standard to 48–72 godziny od zatwierdzenia projektu. Tryb ekspresowy na ten sam dzień oznacza dopłatę, bo zlecenie wchodzi przed kolejkę.",
  },
];

export function Pricing() {
  return (
    <section id="cennik" className="scroll-mt-24 bg-forest-50 py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Cennik"
          title={
            <>
              Stawki, od których{" "}
              <span className="text-primary-800">zaczyna się wycena</span>
            </>
          }
          description="Ceny liczymy od metra, sztuki i godziny montażu. Twoją wycenę rozbijemy dokładnie na te same pozycje — materiał, projekt i montaż osobno, żebyś widział, za co płacisz."
        />

        {/* Tabele cen jednostkowych */}
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {GROUPS.map((group, index) => {
            const Icon = group.icon;
            /* Ostatnia grupa (projekt i montaż) idzie na pełną szerokość. */
            const isLast = index === GROUPS.length - 1;

            return (
              <div
                key={group.name}
                className={`overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-card ${
                  isLast ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-start gap-4 border-b border-ink-200 px-6 py-5 sm:px-7">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ink-900">{group.name}</h3>
                    <p className="mt-0.5 text-sm text-ink-600">{group.note}</p>
                  </div>
                </div>

                <dl
                  className={`divide-y divide-ink-200 ${
                    isLast ? "lg:grid lg:grid-cols-2 lg:gap-x-8 lg:divide-y-0" : ""
                  }`}
                >
                  {group.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-5 px-6 py-4 sm:px-7"
                    >
                      <dt className="text-sm leading-snug text-ink-700">{item.label}</dt>
                      <dd className="shrink-0 text-right">
                        <span
                          className={`font-heading text-base font-extrabold ${
                            item.free ? "text-primary-800" : "text-ink-900"
                          }`}
                        >
                          {item.price}
                        </span>
                        <span className="ml-1 text-xs font-medium text-ink-500">{item.unit}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>

        <p className="mx-auto mt-8 flex max-w-3xl items-start justify-center gap-2.5 text-sm leading-relaxed text-ink-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
          <span>
            Wszystkie kwoty netto, bez VAT. To stawki wyjściowe dla typowych realizacji —
            dokładną cenę podajemy po pomiarze, rozbitą na materiał, projekt i montaż.
          </span>
        </p>

        {/* Co wpływa na cenę */}
        <div className="mt-16 rounded-2xl bg-forest-900 p-8 sm:p-10 lg:p-12">
          <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
            Dlaczego dwie podobne reklamy mogą kosztować inaczej
          </h3>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-forest-300">
            Cztery rzeczy przesuwają wycenę najmocniej. Jeśli budżet jest sztywny, powiedz to
            od razu — dobierzemy materiał i format tak, żeby się w nim zmieścić.
          </p>

          <ul className="mt-9 grid gap-6 sm:grid-cols-2">
            {FACTORS.map((factor) => {
              const Icon = factor.icon;
              return (
                <li key={factor.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-forest-950">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-white">{factor.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-forest-300">{factor.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-forest-300">
              Nie wiesz, który produkt jest u Ciebie właściwy? Kumek podpowie.
            </p>
            <Link
              href="#pomocnik"
              className="group inline-flex items-center gap-2 text-base font-bold text-primary underline decoration-primary decoration-2 underline-offset-8 hover:text-primary-400"
            >
              Zapytaj Kumka
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button href="#kontakt">
            Poproś o wycenę swojego zlecenia
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </Container>
    </section>
  );
}
