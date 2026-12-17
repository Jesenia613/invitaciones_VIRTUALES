import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Usar el compilador Webpack en lugar de SWC cuando SWC no está disponible
  experimental: {
    forceSwcTransforms: false,
  },
}

export default nextConfig
