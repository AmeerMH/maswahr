/** @type {import('next').NextConfig} */
const nextConfig = {
  // Our shared core ships as TypeScript source, so let Next compile it.
  transpilePackages: ['@maswahr/core'],
  images: {
    // Demo car photos come from Unsplash (swap for real agency photos later).
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
};

export default nextConfig;
