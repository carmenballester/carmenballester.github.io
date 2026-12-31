# Enlaces de congreso desde la terminal

Cambia el vídeo y el póster de `contact.html` sin tocar el HTML. El QR impreso apunta a esa página, así que nunca cambia.

Primero, entra en la carpeta de la web:

```sh
cd ~/webpage/carmenballester.github.io
```

Lo básico:

- Cada opción cambia solo lo suyo; el resto se queda como estaba.
- Los textos y enlaces van siempre entre comillas.
- Sin `--publish`, todo se queda en tu ordenador: abre `contact.html` en el navegador y mira cómo queda.

## Ver qué hay puesto ahora

```sh
node tools/conference.mjs --status
```

No cambia nada.

## Antes del congreso

Borra lo anterior y pone el nombre y el póster nuevos:

```sh
node tools/conference.mjs --reset --name "ICRA 2026" --poster "https://doi.org/TU_DOI"
```

El nombre solo se ve cuando hay un vídeo o un póster.

## La noche antes: cambiar solo el vídeo

```sh
node tools/conference.mjs --video "https://youtu.be/TU_VIDEO"
```

Si le habías puesto un título propio, se conserva. Para cambiarlo:

```sh
node tools/conference.mjs --video-title "Demo en directo"
```

Para volver al título por defecto: `--video-title ""`.

## Poner o quitar el póster (el vídeo no se toca)

```sh
node tools/conference.mjs --poster "https://doi.org/TU_DOI" --poster-title "Mi artículo"
node tools/conference.mjs --clear-poster
```

Para quitar solo el vídeo: `--clear-video`.

## Después del congreso

```sh
node tools/conference.mjs --reset
```

Quita el nombre, el vídeo y el póster. Se queda el enlace a Proyectos.

## Publicar en la web

Cuando te guste cómo queda:

```sh
node tools/conference.mjs --publish
```

O todo de una vez:

```sh
node tools/conference.mjs --video "https://youtu.be/TU_VIDEO" --publish
```

- **Ojo:** publica todos los commits de la rama en la que estás, no solo los enlaces. Desde `html-css`, eso incluye el rediseño completo.
- Si hay otros cambios sin guardar en git, se para y te dice cuáles.
- Si falla la conexión, repite `node tools/conference.mjs --publish`.
- La web tarda uno o dos minutos en actualizarse. Después, prueba el enlace en el móvil.

## Idiomas

Los textos por defecto se traducen solos. Los títulos que escribas tú salen igual en inglés y en español.

## Ayuda

```sh
node tools/conference.mjs --help
```
