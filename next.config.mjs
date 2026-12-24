/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
    // 60 is used for gallery photos (smaller files on mobile), 75 for everything else
    qualities: [60, 75],
    // Keep optimised images cached for 7 days instead of 4 hours
    minimumCacheTTL: 604800,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/experiences/cosmic-imperial-triad",
        destination: "/experiences/the-crown-of-jaipur",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;