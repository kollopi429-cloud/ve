import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  async redirects() {
    return [
      { source: "/dreametech", destination: "/", permanent: false },
      { source: "/dreametech/x60-max-ultra-complete", destination: "/x60-max-ultra-complete", permanent: false },
      { source: "/dreame", destination: "/x50-ultra", permanent: false },
    ];
  },
};

export default nextConfig;
