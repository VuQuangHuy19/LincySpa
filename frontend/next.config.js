// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Enable image domains if needed
  images: {
    domains: [],  
  },
};

module.exports = nextConfig;
