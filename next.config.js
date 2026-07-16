/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // DUMMY: add real remote image hosts here if blog/project cover images
    // ever move to a CDN instead of /public.
    remotePatterns: [],
  },
};

module.exports = nextConfig;
