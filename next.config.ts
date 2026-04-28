import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      'customer-[id].cloudflarestream.com',
      '[project].supabase.co',
      'lh3.googleusercontent.com',
      'images.unsplash.com',
      'upload.wikimedia.org',
      'imagedelivery.net',
      'cloudflare-ipfs.com'
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  compress: true,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), geolocation=()'
          }
        ]
      }
    ];
  }
};

export default nextConfig;
