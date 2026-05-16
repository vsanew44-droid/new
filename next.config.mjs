/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ['@supabase/supabase-js'],
  experimental: {
    turbo: {
      resolveAlias: {
        '@': '/workspace/project_files',
      },
    },
  },
}

export default nextConfig
