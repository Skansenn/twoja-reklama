"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  Car,
  Check,
  PartyPopper,
  RotateCcw,
  Wallet,
  Wrench,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

type Cel = "lokal" | "pojazd" | "event" | "druk";
type Trwalosc = "sezon" | "stale";
type Montaz = "tak" | "nie";

const CELE: { value: Cel; label: string; hint: string; icon: typeof Building2 }[] = [
  { value: "lokal", label: "Lokal lub biuro", hint: "Sklep, gabinet, warsztat", icon: Building2 },
  { value: "pojazd", label: "Pojazd", hint: "Auto, bus, cała flota", icon: Car },
  { value: "event", label: "Wydarzenie lub budowa", hint: "Festyn, targi, ogrodzenie", icon: PartyPopper },
  { value: "druk", label: "Materiały do ręki", hint: "Wizytówki, ulotki, odzież", icon: Wallet },
];

const TRWALOSCI: { value: Trwalosc; label: string; hint: string }[] = [
  { value: "stale", label: "Na stałe", hint: "Ma wytrzymać lata" },
  { value: "sezon", label: "Na sezon", hint: "Jednorazowo albo do kilku miesięcy" },
];

const MONTAZE: { value: Montaz; label: string; hint: string }[] = [
  { value: "tak", label: "Tak, montujcie", hint: "Przyjeżdżamy z ekipą i sprzętem" },
  { value: "nie", label: "Nie, odbiorę sam", hint: "Odbiór w Radomiu lub kurier" },
];

type Wynik = {
  produkt: string;
  dlaczego: string;
  cena: string;
  termin: string;
};

function dobierz(cel: Cel, trwalosc: Trwalosc | null): Wynik {
  if (cel === "druk") {
    return {
      produkt: "Poligrafia i materiały firmowe",
      dlaczego:
        "Wizytówki, ulotki i teczki w jednym zamówieniu, w tej samej kolorystyce co oznakowanie lokalu. Spójność widać od elewacji po wizytówkę.",
      cena: "Wizytówki od 79 zł za 100 szt., ulotki A5 od 240 zł za 1 000 szt.",
      termin: "3–5 dni roboczych",
    };
  }

  if (cel === "event") {
    return {
      produkt: "Baner z oczkami plus rollup",
      dlaczego:
        "Baner idzie na ogrodzenie albo scenę, rollup do środka. Po wydarzeniu zwijasz jedno i drugie i używasz przy kolejnej edycji.",
      cena: "Baner od 39 zł/m², rollup 85 × 200 cm od 220 zł",
      termin: "48 h, w trybie ekspresowym 24 h",
    };
  }

  if (cel === "pojazd") {
    return trwalosc === "stale"
      ? {
          produkt: "Oklejenie folią odlewaną",
          dlaczego:
            "Folia odlewana układa się na przetłoczeniach karoserii i nie pęka. Trzyma do 7 lat, więc auto reklamuje Cię codziennie przez cały okres leasingu.",
          cena: "Osobowe od 900 zł, bus lub dostawczy od 2 600 zł",
          termin: "2–3 dni robocze",
        }
      : {
          produkt: "Napisy cięte z folii",
          dlaczego:
            "Samo logo, telefon i adres zamiast pełnego zabudowania. Taniej, a przy sprzedaży auta zdejmuje się bez śladu na lakierze.",
          cena: "od 70 zł/m² wyciętej folii",
          termin: "24–48 h",
        };
  }

  return trwalosc === "stale"
    ? {
        produkt: "Kaseton podświetlany LED albo litery 3D",
        dlaczego:
          "Widoczny również po zmroku, a to właśnie wtedy większość lokali usługowych znika z ulicy. Konstrukcja i moduły LED objęte są u nas 5-letnią gwarancją.",
        cena: "Kaseton od 950 zł/m², litery 3D od 260 zł za literę",
        termin: "5–7 dni roboczych",
      }
    : {
        produkt: "Tablica dibond albo baner na elewację",
        dlaczego:
          "Tańsze wejście, kiedy lokal jest wynajęty na krótko albo oznakowanie ma przetrwać jeden sezon. Później łatwo wymienić sam wydruk.",
        cena: "Dibond od 260 zł/m², baner od 39 zł/m²",
        termin: "48–72 h",
      };
}

/**
 * Kwestie Kumka po zaczepieniu go kliknięciem. Kumkanie przeplatane
 * konkretną podpowiedzią, żeby zabawka niosła też trochę treści.
 * Lecą po kolei, nie losowo — dzięki temu nikt nie trafi dwa razy pod rząd
 * na to samo, a render pozostaje deterministyczny.
 */
const KUMKANIA = [
  "Kum! Kum!",
  "Podpowiem: baner 510 g wytrzyma dwa razy dłużej niż 340 g.",
  "Dobry szyld to taki, który da się przeczytać z drugiej strony ulicy.",
  "Kum-kum! Pomiar u Ciebie jest bezpłatny, tak przy okazji.",
  "Im większy nakład, tym niższa cena za sztukę. Zawsze.",
  "Litery 3D robią wrażenie, ale z daleka kaseton bywa czytelniejszy.",
  "Kum. Zieleń to nasz kolor firmowy, nie przypadek.",
  "Połowa lokali znika po zmroku. Podświetlenie to nie fanaberia.",
];

/* Klasy wspólne dla wszystkich kafelków odpowiedzi — jeden wygląd, jeden focus. */
const KAFELEK =
  "group flex w-full items-start gap-4 rounded-2xl border border-ink-200 bg-white p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300 hover:bg-primary-50 hover:shadow-card";

export function Konfigurator() {
  const [cel, setCel] = useState<Cel | null>(null);
  const [trwalosc, setTrwalosc] = useState<Trwalosc | null>(null);
  const [montaz, setMontaz] = useState<Montaz | null>(null);
  /* Kwestia wypowiedziana po kliknięciu — nadpisuje dymek na chwilę. */
  const [kumkanie, setKumkanie] = useState<string | null>(null);

  const zabaRef = useRef<HTMLButtonElement>(null);
  const indeksKwestii = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /* Uchwyt do bieżącej animacji — bez tego szybkie klikanie nakłada je na siebie. */
  const animacjaRef = useRef<Animation | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      animacjaRef.current?.cancel();
    };
  }, []);

  /**
   * Skok odpalany przez Web Animations API, a nie przez zmianę `key`.
   * Zmiana klucza przemontowałaby obrazek, co przy każdej odpowiedzi
   * powodowałoby mignięcie obrazka. Tu element zostaje ten sam.
   */
  const hop = (mocny = false) => {
    const el = zabaRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animacjaRef.current?.cancel();
    animacjaRef.current = el.animate(
      mocny
        ? [
            { transform: "translateY(0) scale(1) rotate(0deg)" },
            { transform: "translateY(7%) scale(1.06, 0.9) rotate(0deg)", offset: 0.14 },
            { transform: "translateY(-30%) scale(0.95, 1.1) rotate(-6deg)", offset: 0.42 },
            { transform: "translateY(0) scale(1.04, 0.94) rotate(3deg)", offset: 0.7 },
            { transform: "translateY(-8%) scale(1) rotate(-1deg)", offset: 0.86 },
            { transform: "translateY(0) scale(1) rotate(0deg)" },
          ]
        : [
            { transform: "translateY(0) scaleY(1)" },
            { transform: "translateY(4%) scaleY(0.92)", offset: 0.18 },
            { transform: "translateY(-16%) scaleY(1.04)", offset: 0.45 },
            { transform: "translateY(0) scaleY(0.97)", offset: 0.72 },
            { transform: "translateY(-5%) scaleY(1)", offset: 0.86 },
            { transform: "translateY(0) scaleY(1)" },
          ],
      { duration: mocny ? 950 : 750, easing: "cubic-bezier(0.34, 1.3, 0.64, 1)" },
    );
  };

  /** Kliknięcie w samego Kumka: mocniejszy skok plus kwestia w dymku. */
  const kumknij = () => {
    hop(true);
    setKumkanie(KUMKANIA[indeksKwestii.current % KUMKANIA.length]);
    indeksKwestii.current += 1;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setKumkanie(null), 3200);
  };

  const pomijaTrwalosc = cel === "druk";
  const gotowe = cel !== null && (pomijaTrwalosc || (trwalosc !== null && montaz !== null));
  const wynik = gotowe && cel ? dobierz(cel, trwalosc) : null;

  const krok = cel === null ? 1 : pomijaTrwalosc ? 3 : trwalosc === null ? 2 : montaz === null ? 3 : 3;

  const dymekKroku = !cel
    ? "Cześć, jestem Kumek. Powiedz, co chcesz oznakować, a wskażę Ci, co się u Ciebie sprawdzi."
    : !gotowe && trwalosc === null
      ? "Dobrze. A jak długo ma to służyć?"
      : !gotowe
        ? "Ostatnie pytanie — montaż bierzemy na siebie?"
        : "Mam. Przy takim zestawie najlepiej wychodzi to:";

  /* Kwestia po kliknięciu ma pierwszeństwo, ale tylko na chwilę. */
  const dymek = kumkanie ?? dymekKroku;

  const reset = () => {
    setCel(null);
    setTrwalosc(null);
    setMontaz(null);
    hop();
  };

  return (
    <section id="pomocnik" className="scroll-mt-24 bg-white py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Pomocnik doboru"
          title={
            <>
              Nie wiesz, czego potrzebujesz?{" "}
              <span className="text-primary-800">Zapytaj Kumka</span>
            </>
          }
          description="Kumek zada Ci trzy pytania i wskaże, który produkt ma sens przy Twoim zastosowaniu — razem z widełkami ceny i realnym terminem."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Żaba z dymkiem */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-ink-200 bg-forest-50 p-7 shadow-card">
                <div className="flex justify-center">
                  <button
                    type="button"
                    ref={zabaRef}
                    onClick={kumknij}
                    aria-label="Zaczep Kumka — powie coś od siebie"
                    className="group inline-block rounded-2xl will-change-transform"
                  >
                    {/*
                     * Animowany WebP (6 klatek, pętla 1,08 s) idzie z pominięciem
                     * `next/image` — optymalizator Next.js spłaszczyłby go do
                     * pojedynczej klatki. Dlatego zwykły <picture>.
                     *
                     * <source media> podaje statyczny PNG użytkownikom, którzy
                     * poprosili system o ograniczenie animacji. Zapętlony ruch
                     * to dokładnie ten przypadek, dla którego ta preferencja
                     * istnieje.
                     */}
                    <picture>
                      <source
                        srcSet="/zaba-pixel-animacja.webp"
                        media="(prefers-reduced-motion: no-preference)"
                        type="image/webp"
                      />
                      <img
                        src="/zaba-pixel-static.png"
                        alt=""
                        aria-hidden="true"
                        width={512}
                        height={512}
                        loading="lazy"
                        decoding="async"
                        /* Rozmiar zmniejszony z w-40/w-48: w klatkach 3 i 6
                           eksportu lewa łapa jest ścięta na krawędzi płótna,
                           a mniejszy render czyni to mniej widocznym.
                           To maskowanie — właściwa naprawa to nowy eksport. */
                        className="pixelated h-auto w-28 transition-transform duration-150 group-active:scale-95 sm:w-32"
                      />
                    </picture>
                  </button>
                </div>

                <p className="mt-3 text-center">
                  <span className="font-heading text-base font-extrabold text-ink-900">Kumek</span>
                  <span className="mt-0.5 block text-xs text-ink-600">
                    doradca do spraw widoczności
                  </span>
                </p>

                <p
                  aria-live="polite"
                  className="mt-4 rounded-2xl bg-white px-5 py-4 text-center text-sm leading-relaxed text-ink-700 shadow-card"
                >
                  {dymek}
                </p>

                <p className="mt-2 text-center text-[11px] text-ink-600">
                  Kliknij Kumka, a coś powie
                </p>

                {/* Postęp */}
                <div className="mt-6 flex items-center justify-center gap-2">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      aria-hidden="true"
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        gotowe || n < krok
                          ? "w-8 bg-primary"
                          : n === krok
                            ? "w-8 bg-primary-300"
                            : "w-3 bg-ink-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-3 text-center text-xs font-medium text-ink-600">
                  {gotowe ? "Gotowe" : `Krok ${krok} z 3`}
                </p>
              </div>
            </div>
          </div>

          {/* Pytania albo wynik */}
          <div className="lg:col-span-8">
            {!gotowe && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-ink-900">
                  {!cel
                    ? "Co chcesz oznakować?"
                    : trwalosc === null
                      ? "Jak długo ma służyć?"
                      : "Montaż bierzemy na siebie?"}
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  {!cel &&
                    CELE.map((opcja) => {
                      const Icon = opcja.icon;
                      return (
                        <button
                          key={opcja.value}
                          type="button"
                          onClick={() => {
                            setCel(opcja.value);
                            hop();
                          }}
                          className={KAFELEK}
                        >
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-800 transition-colors group-hover:bg-primary group-hover:text-forest-950">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block font-bold text-ink-900">{opcja.label}</span>
                            <span className="mt-0.5 block text-sm text-ink-600">{opcja.hint}</span>
                          </span>
                        </button>
                      );
                    })}

                  {cel &&
                    trwalosc === null &&
                    TRWALOSCI.map((opcja) => (
                      <button
                        key={opcja.value}
                        type="button"
                        onClick={() => {
                          setTrwalosc(opcja.value);
                          hop();
                        }}
                        className={KAFELEK}
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-800 transition-colors group-hover:bg-primary group-hover:text-forest-950">
                          <Check className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-bold text-ink-900">{opcja.label}</span>
                          <span className="mt-0.5 block text-sm text-ink-600">{opcja.hint}</span>
                        </span>
                      </button>
                    ))}

                  {cel &&
                    trwalosc !== null &&
                    MONTAZE.map((opcja) => (
                      <button
                        key={opcja.value}
                        type="button"
                        onClick={() => {
                          setMontaz(opcja.value);
                          hop();
                        }}
                        className={KAFELEK}
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-800 transition-colors group-hover:bg-primary group-hover:text-forest-950">
                          <Wrench className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-bold text-ink-900">{opcja.label}</span>
                          <span className="mt-0.5 block text-sm text-ink-600">{opcja.hint}</span>
                        </span>
                      </button>
                    ))}
                </div>

                {cel && (
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-ink-600 underline decoration-ink-300 underline-offset-4 transition-colors hover:text-primary-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Zacznij od nowa
                  </button>
                )}
              </div>
            )}

            {wynik && (
              <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-card">
                <div className="border-b border-ink-200 bg-forest-900 px-7 py-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                    Nasza rekomendacja
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-extrabold text-white">
                    {wynik.produkt}
                  </h3>
                </div>

                <div className="space-y-6 px-7 py-7">
                  <p className="text-base leading-relaxed text-ink-700">{wynik.dlaczego}</p>

                  <dl className="grid gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 sm:grid-cols-2">
                    <div className="bg-white px-5 py-4">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                        Orientacyjnie
                      </dt>
                      <dd className="mt-1 text-sm font-semibold leading-snug text-ink-900">
                        {wynik.cena}
                      </dd>
                    </div>
                    <div className="bg-white px-5 py-4">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                        Termin
                      </dt>
                      <dd className="mt-1 text-sm font-semibold leading-snug text-ink-900">
                        {wynik.termin}
                      </dd>
                    </div>
                  </dl>

                  {montaz && (
                    <p className="flex gap-3 rounded-xl bg-primary-50 px-5 py-4 text-sm leading-relaxed text-primary-900">
                      <Wrench className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      {montaz === "tak"
                        ? "Do powyższego doliczamy montaż od 180 zł za godzinę pracy ekipy, a przy pracy na wysokości podnośnik od 550 zł za dzień."
                        : `Bez montażu — odbierzesz osobiście przy ${siteConfig.contact.streetLocative} albo wyślemy kurierem.`}
                    </p>
                  )}

                  <div className="flex flex-col gap-4 border-t border-ink-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600 underline decoration-ink-300 underline-offset-4 transition-colors hover:text-primary-800"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Policz jeszcze raz
                    </button>

                    <Link
                      href="#kontakt"
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-base font-bold text-forest-950 shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-400"
                    >
                      Wyceń to dokładnie
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <p className="text-xs leading-relaxed text-ink-500">
                    To podpowiedź, nie oferta handlowa. Dokładną cenę podamy po pomiarze —
                    bezpłatnie i bez zobowiązań.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
