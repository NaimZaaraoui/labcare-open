/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Turborepo config
  transpilePackages: ["@labcare/ui", "@labcare/types"],
  // Optimisations
  images: {
    domains: [],
  },
};

export default nextConfig;
