# Lo que guardo

Portfolio interactivo en React y Vite. El archivo HTML independiente funciona sin instalar el proyecto. Esta carpeta contiene el código editable.

## Personalizar

Cambiá los textos y el correo de ejemplo en `src/contenido.js`. Las imágenes están en `public/objetos`. Para conservar la disposición inicial, mantené los nombres de archivo y las proporciones de cada recorte con transparencia. Las posiciones de escritorio y celular están en `src/styles.css`. El título de la pestaña se cambia en `index.html`.

## Desarrollo

Con Node.js y npm, ejecutá `npm ci` y luego `npm run dev`. Abrí la dirección local que indique Vite.

## Compilar

Ejecutá `npm run build` para generar la versión web en `dist/client` y `npm run test:sites` para verificar el paquete. Para revisar la compilación usá `npm run preview`. Vercel publica el contenido de `dist/client`.

## Cajón de recuerdos

Los cinco primeros proyectos de `src/contenido.js` se muestran en la mesa. Los siguientes aparecen en el cajón, en el mismo orden. Para agregar uno copiá un registro del cajón, cambiá sus textos y asignale un identificador único, por ejemplo `taller`. Guardá la imagen con fondo transparente en `public/objetos/taller.webp`. La lista, el contador y la navegación se actualizan a partir de ese arreglo. Conservá los identificadores de los cinco objetos iniciales o ajustá sus reglas de posición en el CSS.
