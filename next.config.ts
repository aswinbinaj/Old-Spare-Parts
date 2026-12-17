import type { NextConfig } from "next";

const wpUrl = process.env.WORDPRESS_URL || "https://cms.example.com";
const wpHostname = new URL(wpUrl).hostname;

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: wpUrl.startsWith("https") ? "https" : "http",
        hostname: wpHostname,
        port: "",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
