/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    externalDir: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/eval/:path*',
        destination: 'http://20.207.122.201/evaluation-service/:path*',
      },
    ];
  },
};

export default nextConfig;
