import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/resume", destination: "/DEV_DALIA_Resume.pdf" }];
  },
};

export default nextConfig;
