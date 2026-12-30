# Lo que guardo · Homero Gazze

[Portfolio](https://homero-gazze.vercel.app/) en Astro, React, TypeScript y Motion. Astro genera HTML estático. React activa la mesa, la lista y el cajón en la portada.

## Desarrollo

Con Node 24 actualizado, ejecutá `npm ci` y `npm run dev`. Antes de publicar, corré `npm run check && npm run build && npm test`. Para recorrer la versión compilada usá `npm run preview`. Vercel publica `dist/` desde main.

## Contenido

- Editá la presentación, el correo profesional y los perfiles públicos en `src/perfil.ts`. La portada, los datos estructurados y la guía de rastreo comparten esta información.
- Cada archivo de `src/proyectos/` representa un proyecto. Copiá un MDX, asignale un nombre de archivo único en minúsculas sin espacios, editá los campos y guardá el recorte en `public/objetos/<nombre>.webp`. El nombre del archivo define la URL. Usá un orden único.
- El campo historia aparece en el diálogo y en la página. Podés escribir el caso de estudio en MDX debajo del segundo delimitador. Marcá cada trabajo real con `ejemplo: false`.
- Los primeros cinco objetos van sobre la mesa. La posición de cada uno se configura en `src/styles.css`. El resto aparece en el cajón.

## Rastreo

Desde la portada hay un enlace HTML a /proyectos/ y desde allí a cada ficha. El sitemap y /llms.txt se regeneran al compilar. Para verificar producción ejecutá `TEST_SITE=https://homero-gazze.vercel.app npm test`. Si cambia el dominio, actualizá astro.config.mjs, public/robots.txt y el dominio esperado en los tests.

## Cajón de recuerdos

El campo `categoria` de cada MDX alimenta los filtros. La vista inicial y la navegación dentro de cada filtro conservan el orden editorial de `orden`. Para las fichas documentales usá `recorrido: true`.

La ruta `/demos/<id>/` carga la experiencia registrada en `src/demos/Drawer.tsx`. Cada entrada define componente, ícono, color, introducción y tres objetivos. El componente recibe `mark` para señalar los objetivos completados con índices de 0 a 2. El simulador monta la experiencia de nuevo al reiniciar. Usá únicamente datos de prueba y explicá en la ficha qué partes se simulan.

Al modificar el catálogo, revisá la prioridad esperada en `tests/rastreo.test.mjs`. Probá abrir el cajón, aplicar un filtro, cambiar de ficha con las flechas, completar la guía, reiniciar y regresar al mismo objeto en móvil y escritorio.
