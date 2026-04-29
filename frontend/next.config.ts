import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/shared/lib/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "standalone",
  env: {
    API_URL: process.env.API_URL || "http://api:4000",
  },
};

export default withNextIntl(nextConfig);
