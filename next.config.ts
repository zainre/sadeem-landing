import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
      {
        protocol: "https",
        hostname: "phmspsawyqvsezisldqy.supabase.co",
      },
    ],
  },
};

export default nextConfig;
