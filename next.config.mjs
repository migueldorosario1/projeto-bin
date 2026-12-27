/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true
  },
  headers: async () => [
    {
      source: "/.well-known/assetlinks.json",
      headers: [{ key: "Content-Type", value: "application/json" }]
    },
    {
      source: "/manifest.webmanifest",
      headers: [{ key: "Content-Type", value: "application/manifest+json" }]
    }
  ]
};

export default nextConfig;
