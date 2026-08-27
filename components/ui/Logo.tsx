import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";

type LogoProps = {
  /** Szerokość renderowania w px (proporcje 444:131 z pliku źródłowego). */
  width?: number;
  className?: string;
  priority?: boolean;
  onClick?: () => void;
};

/**
 * Logo firmowe z `public/logo.png`.
 *
 * UWAGA: plik ma przezroczyste tło, ale linia „OKULICKIEGO 32” oraz obrys
 * napisu REKLAMA są BIAŁE — na jasnym tle znikają. Dlatego logo umieszczamy
 * wyłącznie na ciemnych powierzchniach (navbar, stopka, ciemne sekcje).
 */
export function Logo({
  width = 168,
  className = "",
  priority = false,
  onClick,
}: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name} ${siteConfig.city} — strona główna`}
      className={`inline-flex shrink-0 items-center ${className}`}
    >
      <Image
        src="/logo.png"
        alt={`${siteConfig.name} ${siteConfig.city}, ${siteConfig.contact.street}`}
        width={444}
        height={131}
        priority={priority}
        style={{ width, height: "auto" }}
        className="select-none"
      />
    </Link>
  );
}
