"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";

/**
 * Navbar jest CIEMNY, bo logo ma białe elementy (adres + obrys napisu),
 * które na jasnym tle byłyby niewidoczne. Ciemna belka wtapia się też
 * w rozmyte, leśne tło zdjęcia żaby w sekcji Hero.
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy: podświetla link sekcji aktualnie widocznej na ekranie. */
  useEffect(() => {
    const ids = siteConfig.nav.map((item) => item.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      /* Tło jest w pełni kryjące: przy scrollY=0 belka leży NAD białym tłem
         layoutu, więc półprzezroczystość wypłukiwała ją do szarości i zbijała
         kontrast linków do 3.98:1. */
      className={`sticky top-0 z-50 border-b bg-forest-950 transition-all duration-300 ${
        isScrolled || isOpen ? "border-white/10 shadow-lift" : "border-transparent"
      }`}
    >
      <Container>
        <nav
          aria-label="Nawigacja główna"
          className="flex h-20 items-center justify-between gap-6"
        >
          <Logo priority width={150} onClick={() => setIsOpen(false)} />

          {/* Linki — desktop */}
          <ul className="hidden items-center gap-1 lg:flex">
            {siteConfig.nav.map((item) => {
              const active = activeId === item.href.slice(1);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "location" : undefined}
                    className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      active ? "text-primary" : "text-forest-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-primary transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href={siteConfig.contact.phoneHref}
              className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              {siteConfig.contact.phone}
            </Link>
            <Link
              href="#kontakt"
              className="inline-flex items-center rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-forest-950 shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-400"
            >
              Darmowa wycena
            </Link>
          </div>

          {/* Przełącznik menu — mobile */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </Container>

      {/* Panel mobilny */}
      {isOpen && (
        <div id="mobile-menu" className="border-t border-white/10 bg-forest-950 lg:hidden">
          <Container className="py-5">
            <ul className="flex flex-col gap-1">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-forest-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
              <Link
                href={siteConfig.contact.phoneHref}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-base font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                {siteConfig.contact.phone}
              </Link>
              <Link
                href="#kontakt"
                onClick={() => setIsOpen(false)}
                className="rounded-xl bg-primary px-5 py-3.5 text-center text-base font-bold text-forest-950 shadow-glow"
              >
                Darmowa wycena
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
