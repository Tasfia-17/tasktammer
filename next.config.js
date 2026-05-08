/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'yce-us.s3-accelerate.amazonaws.com' },
      { protocol: 'https', hostname: 'yce-api-01.makeupar.com' },
    ],
  },
}
module.exports = nextConfig
