import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FAQ } from "@/components/sections/FAQ";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Konfigurator } from "@/components/sections/Konfigurator";
import { PainPoints } from "@/components/sections/PainPoints";
import { Pricing } from "@/components/sections/Pricing";
import { Solution } from "@/components/sections/Solution";
import { Testimonials } from "@/components/sections/Testimonials";

/**
 * Rytm sekcji (tło): DŻUNGLA → biel → szałwia → biel → ZIELEŃ Z LOGO →
 * szałwia → biel (pomocnik) → dżungla → biel → szałwia → biel → stopka dżungla.
 * CTA powtórzone trzy razy: Hero, CtaBanner (po Features) i Contact.
 */
export default function HomePage() {
  return (
    <main className="flex-1">
      <Hero />
      <PainPoints />
      <Solution />
      <Features />
      <CtaBanner />
      <Pricing />
      <Konfigurator />
      <Testimonials />
      <About />
      <FAQ />
      <Contact />
    </main>
  );
}
