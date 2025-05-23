/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'fbas23storage.blob.core.windows.net',
        pathname: '/**',
      },
    ],
  },
};
export default nextConfig;
