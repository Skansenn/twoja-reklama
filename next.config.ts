import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Adresy *.vercel.app to wersja robocza, więc Google ma ich nie pokazywać.
   * Reguła zależy od hosta: po podpięciu domeny firmy strona sama staje się
   * widoczna w wyszukiwarce, bez zmian w kodzie.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
