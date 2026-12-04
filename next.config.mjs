/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  devIndicators: false,
  images: {
    qualities: [75, 80, 95, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd3940l4tk6h6e9.cloudfront.net',
      },
    ],
  },
};

export default nextConfig;
