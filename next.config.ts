import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The old Unity Pledge page was replaced by the Break the Algorithm
      // campaign. Old links and QR codes forward there. Kept temporary
      // (307) so the destination can change after the campaign without
      // browsers having cached it forever.
      {
        source: "/unity-pledge",
        destination: "/break-the-algorithm",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
