/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    '/docs/view': ['./content/docs/**/*'],
  },
  async rewrites() {
    return [
      {
        source: '/docs/:section/:page',
        destination: '/docs/view?section=:section&page=:page',
      },
    ];
  },
};

export default nextConfig;
