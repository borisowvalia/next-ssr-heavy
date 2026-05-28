/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: false,
  experimental: {
    serverComponentsExternalPackages: ['sharp'],
  },
  compiler: {
    emotion: true,
  },
};
module.exports = nextConfig;
