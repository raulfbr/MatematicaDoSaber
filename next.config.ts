import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://matematicadosaber.com.br/",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
