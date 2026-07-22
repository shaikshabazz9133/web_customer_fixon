/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "placeholder.com",
      },
    ],
  },
  outputFileTracingRoot: __dirname,
  // Pin Turbopack's workspace root to this project so it never mis-infers the
  // root from stray lockfiles higher up the tree (the cause of the
  // "Next.js package not found" HMR panic).
  turbopack: {
    root: __dirname,
  },
};

module.exports = nextConfig;
