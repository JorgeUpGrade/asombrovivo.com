# asombrovivo.com

La web de Asombro: páginas estáticas hechas con [Astro](https://astro.build) y publicadas con GitHub Pages.
El diseño y sus decisiones están en `asombro/web/diseno-web.md`, en el Mac de Jorge.

## Qué hay

| Ruta | Para qué |
| --- | --- |
| `src/content/episodios/` | Un archivo por episodio: datos arriba (número, tema, vídeo, idea, sobremesa, invitación, palabras, fuentes) y el texto debajo |
| `src/content/temas/` | Un archivo por gran tema: la pregunta y el texto fijo |
| `src/content/palabras/` | Un archivo por palabra del glosario |
| `src/lib/datos.ts` | Fecha y duración de cada vídeo de YouTube, y miniaturas propias |
| `src/config.ts` | Redes, dirección de Substack y código de GoatCounter |
| `src/pages/` | Las páginas. `og/` genera la imagen para compartir de cada una |
| `src/styles/global.css` | Colores y tipografías de la marca |
| `public/privacidad/`, `public/terminos/`, `public/eliminacion-de-datos/` | Páginas legales. **No se tocan sin motivo**: Google, Meta y TikTok las tienen enlazadas para las apps de Postiz. Usan `public/estilos.css` y `public/fuentes/` |
| `public/CNAME` | El dominio que sirve GitHub Pages |

## Añadir un episodio

1. Un archivo nuevo en `src/content/episodios/`, copiando la forma de uno que ya exista. Solo citas y datos que estén en el guion aprobado.
2. Su línea en `YOUTUBE` de `src/lib/datos.ts` (fecha y duración del vídeo) y su miniatura en `public/img/` y en `PORTADAS`. Sin miniatura propia se usa la imagen para compartir; nunca se carga nada de YouTube antes de pulsar el vídeo, como promete la política de privacidad.
3. Sus palabras nuevas en `src/content/palabras/`.
4. Si abre un tema nuevo, su archivo en `src/content/temas/` y su nombre en `NOMBRE_TEMA` y en el `enum` de `src/content.config.ts`.

## Verla en local

```bash
npm install
npm run dev
```

## Cómo se publica

Cada cambio en `main` lo compila y publica `.github/workflows/publicar.yml`. Para que funcione, en *Settings › Pages* la fuente tiene que ser **GitHub Actions**.

## Al cambiar las páginas legales

Actualiza la fecha de «Última actualización» de la página que cambies.

## DNS en Namecheap

- `asombrovivo.com`: cuatro registros A hacia GitHub Pages.
- `www`: CNAME hacia `jorgeupgrade.github.io`.
- `postiz`: CNAME hacia Railway, para la herramienta de publicación.
