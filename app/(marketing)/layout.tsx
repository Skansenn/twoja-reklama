import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/layout/Navbar";

/**
 * Layout grupy `(marketing)` – wspólna ramka stron publicznych.
 * Nazwa grupy nie pojawia się w adresie URL.
 */
export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
