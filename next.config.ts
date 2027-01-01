import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const nextConfig: NextConfig = {
  images: {
    remotePatterns: supabaseUrl ? [new URL(`${supabaseUrl}/storage/v1/object/public/media/**`)] : [],
  },
  experimental: {
    serverActions: { bodySizeLimit: "4mb" }, // untuk unggah gambar (maks. 3 MB)
  },
  allowedDevOrigins: ["10.173.18.37", "192.168.50.251", "192.168.1.10", "192.168.1.8"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
