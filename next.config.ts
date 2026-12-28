import type { NextConfig } from "next";

// Konfiguracja Next.js — traktuje pakiet "pg" jako zewnętrzną zależność serwerową Node.js.
const nextConfig: NextConfig = {
  serverExternalPackages: ["pg"],
};

export default nextConfig;
