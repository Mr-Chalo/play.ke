/** @type {import('next').NextConfig} */
// The booking engine needs server routes (M-Pesa and the database), so the site no longer
// builds as plain static files. Set STATIC_DEMO=1 to build a static copy that runs fully in demo mode.
const nextConfig = {
  reactStrictMode: true,
  ...(process.env.STATIC_DEMO ? { output: 'export' } : {}),
  basePath: '',
  trailingSlash: true,
};

export default nextConfig;
