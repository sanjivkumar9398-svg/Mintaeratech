/** @type {import('next').NextConfig} */

// Images in /public are cached by browsers for 30 days (fonts, CSS and JS are already cached for a year).
// When you replace an image, give the new file a new name so visitors get it straight away.
const imageCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];

const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  async headers() {
    return [
      { source: "/hero/:path*", headers: imageCache },
      { source: "/case-studies/:file(.*\\.(?:webp|jpg|png))", headers: imageCache },
      { source: "/team/:path*", headers: imageCache },
      { source: "/clients/:path*", headers: imageCache },
      { source: "/menu/:path*", headers: imageCache },
      { source: "/:file(world-dots\\.webp|og-image\\.png)", headers: imageCache },
    ];
  },
};
export default nextConfig;
