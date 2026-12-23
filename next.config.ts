import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,

  // Addresses from the old WordPress site on One.com. Links to them exist in
  // bookmarks, search results and other people's pages; without these they
  // land on a 404 the day schiffer.se points here.
  async redirects() {
    return [
      { source: "/dj", destination: "/lasse#dj", permanent: true },
      { source: "/thomas", destination: "/om-oss#thomas", permanent: true },
      { source: "/nyaschifferse", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/wp-admin/:path*", destination: "/", permanent: false },
      { source: "/wp-login.php", destination: "/", permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // This host only, no includeSubDomains: the header must not decide
          // anything for the other sites under the same domain.
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
    ];
  },
};

export default nextConfig;
