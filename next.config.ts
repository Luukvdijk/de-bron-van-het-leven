import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The proposals are the site for now. Temporary, so browsers don't cache it past the final choice.
  async redirects() {
    return [{ source: "/", destination: "/ontwerp-1", permanent: false }];
  },
  images: {
    // Concept uses the church's own photos straight from their current site.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.bronvhlevendewoord.nl",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
