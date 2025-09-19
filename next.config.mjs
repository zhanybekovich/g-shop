/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "goshop.leader.kg",
        port: "",
        pathname: "**",
        search: "",
      },
      {
        protocol: "http",
        hostname: "goshop-new.test",
        port: "",
        pathname: "**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
