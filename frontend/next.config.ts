import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "9000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
    ],
    /** Локальный MinIO резолвится в 127.0.0.1 — без этого next/image блокирует загрузку (SSRF). Только для dev / доверенной сети. */
    dangerouslyAllowLocalIP: true,
  },
  /* config options here */
};

export default nextConfig;
