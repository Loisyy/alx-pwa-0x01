import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";

/** @type {import('next').NextConfig} */

const withPWA = withPWAInit({
  dest: "public",
});

const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  images: {
    domains: ["m.media-amazon.com"],
  },
  // ✅ This disables Turbopack so next-pwa works
  turbopack: {},
};

export default withPWA({
  ...nextConfig,
});
