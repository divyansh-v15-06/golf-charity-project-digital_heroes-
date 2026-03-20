import type { NextConfig } from "next";

const nextConfig: any = {
  /* config options here */
  experimental: {
    serverActions: {
      allowedOrigins: ['192.168.56.1']
    }
  }
};

export default nextConfig;
