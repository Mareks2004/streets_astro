import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/* Sitio estático: se publica en https://mareks2004.github.io/streets_astro/
   (repo separado de "streets" para no mezclar la versión vieja con la Astro).
   `base` deja las rutas relativas al subdirectorio de GitHub Pages y `format: 'file'`
   genera destacados.html, coleccion.html, … (las 4 páginas de respaldo de la rúbrica). */
export default defineConfig({
  site: 'https://mareks2004.github.io',
  base: '/streets_astro',
  output: 'static',
  build: {
    format: 'file',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
