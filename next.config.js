/** @type {import('next').NextConfig} */
const nextConfig = {
  // Aquí va tu configuración (ej: images, webpack, etc.)
  reactStrictMode: true,
  
  // 🚀 SOLUCIÓN AL ERROR DE HOST DE IMAGEN
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.prod.website-files.com',
        // El pathname es vital para que Next.js sepa qué rutas permite optimizar
        pathname: '/67e310fc26a7ea5ef01f179f/**', 
      },
    ],
  },
  
  // ... otras configuraciones
};

module.exports = nextConfig;