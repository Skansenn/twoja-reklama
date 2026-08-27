import { Boxes, Car, HardHat, Lightbulb, Printer, Shirt } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SERVICES = [
  {
    icon: Printer,
    title: "Druk wielkoformatowy i banery",
    body: "Banery reklamowe, siatki mesh, plakaty i rollupy. Druk solwentowy odporny na UV, zgrzewane brzegi i oczka montażowe w standardzie.",
    spec: "do 3,2 m szerokości · 1440 dpi",
    featured: true,
  },
  {
    icon: Lightbulb,
    title: "Szyldy i kasetony podświetlane",
    body: "Kasetony z plexi i dibondu, tablice na elewację, podświetlenie LED o niskim poborze prądu. Dopasowane do wysokości i kolorystyki budynku.",
    spec: "LED · 5 lat gwarancji",
  },
  {
    icon: Boxes,
    title: "Litery przestrzenne 3D",
    body: "Litery ze styroduru, plexi lub dibondu, z podświetleniem frontowym albo halo. Najbardziej prestiżowa forma oznakowania lokalu.",
    spec: "grubość 20–100 mm",
  },
  {
    icon: Car,
    title: "Oklejanie pojazdów i witryn",
    body: "Auta firmowe, busy i floty, a także folie na szyby: mrożone, One Way Vision i wycinane napisy. Twoja reklama jeździ po mieście codziennie.",
    spec: "folie odlewane 3M · 7 lat",
  },
  {
    icon: Shirt,
    title: "Poligrafia, odzież i gadżety",
    body: "Wizytówki, ulotki, teczki, a do tego koszulki polo, bluzy robocze i długopisy z nadrukiem. Spójna identyfikacja od elewacji po wizytówkę.",
    spec: "haft i sitodruk · od 10 szt.",
  },
  {
    icon: HardHat,
    title: "Montaż, serwis i wymiana",
    body: "Własna ekipa, podnośnik i uprawnienia do pracy na wysokości. Serwisujemy też reklamy wykonane przez kogoś innego.",
    spec: "podnośnik do 18 m",
  },
];

export function Features() {
  return (
    <section id="uslugi" className="relative scroll-mt-24 bg-white py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Zakres usług"
          title={
            <>
              Wszystko, co widać na zewnątrz{" "}
              <span className="text-primary-800">i wewnątrz</span> Twojej firmy
            </>
          }
          description="Sześć obszarów, które prowadzimy od projektu do montażu. Możesz zamówić pojedynczy baner albo całą identyfikację wizualną lokalu."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;

            return (
              <li
                key={service.title}
                className={`group flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
                  service.featured
                    ? "border-forest-800 bg-forest-900 shadow-lift"
                    : "border-ink-200 bg-white shadow-card hover:border-primary-200 hover:shadow-lift"
                }`}
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-xl transition-colors duration-300 ${
                    service.featured
                      ? "bg-primary text-forest-950"
                      : "bg-primary-50 text-primary-800 group-hover:bg-primary group-hover:text-forest-950"
                  }`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>

                <h3
                  className={`mt-6 text-lg font-bold ${
                    service.featured ? "text-white" : "text-ink-900"
                  }`}
                >
                  {service.title}
                </h3>

                <p
                  className={`mt-3 flex-1 text-sm leading-relaxed ${
                    service.featured ? "text-forest-300" : "text-ink-600"
                  }`}
                >
                  {service.body}
                </p>

                <p
                  className={`mt-6 border-t pt-4 text-xs font-semibold uppercase tracking-wider ${
                    service.featured
                      ? "border-white/10 text-primary"
                      : "border-ink-200 text-primary-800"
                  }`}
                >
                  {service.spec}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
