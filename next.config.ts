import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    // Vercel Image Optimization is switched off: on the Hobby plan its 5K transformations/month
    // limit was being exceeded, which pauses the whole deployment. Images are served as-is from
    // the CDN instead, so keep them small: files in /public are pre-compressed (max 1920px) and
    // admin uploads are resized to max 1600px in the browser before saving.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  devIndicators: false,
  // Let browsers keep /public images for 30 days instead of re-checking them on every visit
  // (Vercel's default), which cuts CDN requests and transfer. Not `immutable`, because files
  // keep their names when replaced.
  async headers() {
    return [
      {
        source: '/:all*(\\.jpg|\\.jpeg|\\.png|\\.webp|\\.gif|\\.svg|\\.ico)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
      },
    ];
  },
};

export default nextConfig;
