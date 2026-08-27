import Image from "next/image";
import { Mail, Phone } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

/**
 * Powtórzone CTA w połowie strony — jedyna sekcja w kolorze akcentu z logo.
 * Tekst jest ciemny, bo biały na #3AFA00 dawałby kontrast 1.3:1.
 */
export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 md:py-20">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-40"
      />

      <Container className="relative">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:justify-between">
          <div className="flex flex-col items-center gap-7 text-center sm:flex-row sm:text-left lg:max-w-3xl">
            {/* Znak rozpoznawczy — żaba jako maskotka marki */}
            <span className="relative block shrink-0">
              <Image
                src="/zaba.jpg"
                alt=""
                aria-hidden="true"
                width={1673}
                height={1017}
                /* Kadr kołowy przycina panoramę 1,64:1, więc źródło musi być
                   znacznie szersze niż 144 px, inaczej wyjdzie rozmycie. */
                sizes="480px"
                className="h-28 w-28 rounded-full object-cover object-[46%_38%] shadow-lift ring-4 ring-forest-950/15 sm:h-36 sm:w-36"
              />
            </span>

            <div>
              <h2 className="text-balance text-3xl font-extrabold leading-tight text-forest-950 sm:text-4xl">
                Front lokalu bez szyldu to codziennie stracone kontakty
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-forest-900/80 sm:text-lg">
                Zadzwoń lub napisz — wycenę z rozbiciem na materiał, projekt i montaż
                przygotujemy w 24 godziny. Bezpłatnie i bez zobowiązań.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0 lg:flex-col xl:flex-row">
            <Button href={siteConfig.contact.phoneHref} variant="dark">
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              {siteConfig.contact.phone}
            </Button>
            <Button
              href={siteConfig.contact.emailHref}
              variant="outline"
              className="border-forest-950/15 shadow-card"
            >
              <Mail className="h-4 w-4 text-primary-800" aria-hidden="true" />
              Napisz do nas
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
