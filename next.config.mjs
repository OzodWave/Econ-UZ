/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Login is hidden until real accounts exist.
      { source: "/kirish", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
