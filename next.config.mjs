/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    // Cache public videos and images for 1 day, and allow serving a cached
    // copy for up to 7 days while refreshing in the background. Not
    // `immutable`, because files can be replaced under the same filename.
    const mediaCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=86400, stale-while-revalidate=604800",
      },
    ];

    return [
      {
        // Basic security headers for every route.
        // No Content-Security-Policy yet: the inline no-flash theme script
        // in app/[lang]/layout.tsx would need a nonce or hash first.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/videos/:path*", headers: mediaCache },
      { source: "/images/:path*", headers: mediaCache },
    ];
  },
};

export default nextConfig;
