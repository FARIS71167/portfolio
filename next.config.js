/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Using local /public images by default (see src/data/*).
    // If you switch to remote image URLs (e.g. Unsplash, a CMS, S3),
    // add the domain(s) here:
    // remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
};

module.exports = nextConfig;
