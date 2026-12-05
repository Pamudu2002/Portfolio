/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    // Images uploaded from the admin panel
    remotePatterns: [
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
    ],
  },
  // These pages are now sections of the home page.
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: true },
      { source: '/services', destination: '/#about', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
    ]
  },
}

module.exports = nextConfig
