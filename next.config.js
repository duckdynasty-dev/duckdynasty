/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "aggregator.walrus-testnet.walrus.space",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "skysharelabs.mypinata.cloud",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;
