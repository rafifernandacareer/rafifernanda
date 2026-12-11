// Next.js configuration
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `images` domain
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Enable static export
  output: 'export',
  // trailingSlash: true,
  // reactStrictMode: true,
}

module.exports = nextConfig;
