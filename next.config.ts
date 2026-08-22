import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Spanish is the default: the bare domain lands on it.
      { source: "/", destination: "/es", permanent: false },
      // Keeps the pre-i18n URLs alive.
      { source: "/work/:slug", destination: "/es/work/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
