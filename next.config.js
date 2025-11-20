/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Tell Next where your project root is (silences the workspace-root warning)
  outputFileTracingRoot: __dirname,
};

module.exports = nextConfig;
