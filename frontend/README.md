# Gitano

Landing pública en Next.js App Router. Desde esta carpeta, ejecuta `npm ci` y `npm run dev`, y abre http://localhost:3000. Para revisar la versión de producción, ejecuta `npm run lint`, `npm run build` y `npm start`.

## Portada y material del artista

- **Foto de portada.** Guarda la foto en `public/media/` y configura `NEXT_PUBLIC_HERO_IMAGE` en `.env.local` con su ruta pública. Puede usarse sola o como póster del video. La foto predeterminada del artista es `public/media/gitano-home.webp`.
- **Video de portada.** Guarda el MP4 en `public/media/`, copia `.env.example` a `.env.local` y configura `NEXT_PUBLIC_HERO_VIDEO` con su ruta pública. Al cargar la página, el video se reproduce silenciado y en bucle. El nombre aparece después de la entrada y el visitante puede pausar el fondo. Con movimiento reducido se omite la reproducción automática.
- **Portafolio.** La galería contiene tres láminas de naipes provisionales. Sustituye las láminas en `app/gallery.tsx` por fotografías y pies de foto aprobados.
- **Shows.** Confirma con el artista los nombres y las descripciones de los formatos antes de sustituir los textos de referencia en `app/page.tsx`.
- **Contacto.** Configura `NEXT_PUBLIC_WHATSAPP_NUMBER` con el indicativo del país y el número confirmado, sin espacios ni signo más. Esto habilita la cotización directa.
- **Dominio.** Define `SITE_URL` con la URL pública final para generar enlaces absolutos en los metadatos sociales.

Reinicia el servidor después de cambiar las variables. Para producción vuelve a ejecutar el build. GSAP 3.13.0 se carga desde jsDelivr. Si el navegador no tiene acceso al CDN, la página sigue siendo legible y navegable.
