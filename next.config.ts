import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [50, 75, 90, 100],
  },
  // Pages of the old site that the Zenia redesign replaced.
  async redirects() {
    return [
      // Separate rules: on OpenNext an empty :path* is left in the destination literally.
      { source: "/zenit", destination: "/", permanent: true },
      { source: "/zenit/:path+", destination: "/:path+", permanent: true },
      { source: "/ContactPage", destination: "/contact", permanent: true },
      { source: "/faqs", destination: "/faq", permanent: true },
      // The /services page is built but not ready to show. Temporary (307) so
      // search engines keep the URL: delete this line to bring the page back,
      // and restore the nav links in zenia/components/Navigation.jsx.
      { source: "/services", destination: "/#services", permanent: false },
      // One host for search engines: www serves the same pages as the apex.
      { source: "/", has: [{ type: "host", value: "www.zeniadigital.se" }], destination: "https://zeniadigital.se/", permanent: true },
      { source: "/:path+", has: [{ type: "host", value: "www.zeniadigital.se" }], destination: "https://zeniadigital.se/:path+", permanent: true },
    ];
  },
};

if (process.env.NODE_ENV === "development") {
  // Loaded dynamically so the Cloudflare/miniflare runtime never spins up during `next build`.
  void import("@opennextjs/cloudflare").then(({ initOpenNextCloudflareForDev }) => {
    initOpenNextCloudflareForDev();
  });
}

export default nextConfig;
