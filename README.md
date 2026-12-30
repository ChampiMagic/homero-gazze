# Lo que guardo · Homero Gazze

[Portfolio](https://homero-gazze.vercel.app/) en Astro, React, TypeScript y Motion. Astro genera HTML estático. React activa la mesa, la lista y el cajón en la portada.

## Desarrollo

Con Node 24 actualizado, ejecutá `npm ci` y `npm run dev`. Antes de publicar, corré `npm run check && npm run build && npm test`. Para recorrer la versión compilada usá `npm run preview`. Vercel publica `dist/` desde main.

## Contenido

- Editá el nombre, el correo y la bio en `src/perfil.ts`. Cambiá `ejemplo` a false cuando sean datos reales.
- Cada archivo de `src/proyectos/` representa un proyecto. Copiá un MDX, asignale un nombre de archivo único en minúsculas sin espacios, editá los campos y guardá el recorte en `public/objetos/<nombre>.webp`. El nombre del archivo define la URL. Usá un orden único.
- El campo historia aparece en el diálogo y en la página. Podés escribir el caso de estudio en MDX debajo del segundo delimitador. Marcá cada trabajo real con `ejemplo: false`.
- Los primeros cinco objetos van sobre la mesa. La posición de cada uno se configura en `src/styles.css`. El resto aparece en el cajón.

## Rastreo

Desde la portada hay un enlace HTML a /proyectos/ y desde allí a cada ficha. El sitemap y /llms.txt se regeneran al compilar. Para verificar producción ejecutá `TEST_SITE=https://homero-gazze.vercel.app npm test`. Si cambia el dominio, actualizá astro.config.mjs, public/robots.txt y el dominio esperado en los tests.
