/** @type {import('next').NextConfig} */

// El nombre de tu repositorio en GitHub. Es crucial para el `basePath`.
const repoName = 'breb-bemovil';

const nextConfig = {
  // Mantenemos esto, es una buena práctica de React.
  reactStrictMode: true,

  // --- CAMBIOS CRÍTICOS PARA DESPLIEGUE EN GITHUB PAGES ---

  // 1. Habilita la exportación estática del sitio.
  // Esto generará una carpeta `out` con archivos HTML, CSS y JS puros.
  output: 'export',

  // 2. Define la ruta base.
  // Como tu sitio vivirá en una sub-URL (tudominio.com/breb-bemovil),
  // esto asegura que todos los archivos (CSS, JS, imágenes) se carguen correctamente.
  basePath: `/${repoName}`,

  // 3. Ajuste VITAL para las imágenes en un sitio estático.
  // La optimización de imágenes de Next.js (`next/image`) necesita un servidor para funcionar.
  // Al exportar a un sitio estático, debemos desactivar esta optimización.
  // La propiedad `unoptimized: true` hace que `next/image` renderice una etiqueta <img> normal,
  // usando la URL de la imagen directamente. Esto evita errores 404 y asegura que tus
  // imágenes de 'cdn.prod.website-files.com' se muestren sin problemas.
  images: {
    unoptimized: true,
  },
  
  // --- FIN DE LOS CAMBIOS ---
};

module.exports = nextConfig;