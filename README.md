# asombrovivo.com

La web de Asombro. HTML y CSS estáticos, sin compilar nada, publicados con GitHub Pages.

## Qué hay

| Ruta | Para qué |
| --- | --- |
| `/` | Portada: qué es Asombro y dónde verlo |
| `/privacidad/` | Política de privacidad. La piden Google, Meta y TikTok |
| `/terminos/` | Términos del servicio. Los pide TikTok |
| `/eliminacion-de-datos/` | Instrucciones para borrar datos. Las pide Meta |
| `estilos.css` | Estilos de todas las páginas |
| `fuentes/` | Literata, servida desde el propio dominio (licencia OFL en `OFL.txt`) |
| `CNAME` | El dominio que GitHub Pages sirve |

## Cómo se publica

Cada cambio en `main` se publica solo en unos minutos. No hay paso de compilación.

## DNS en Namecheap

- `asombrovivo.com`: cuatro registros A hacia GitHub Pages.
- `www`: CNAME hacia `jorgeupgrade.github.io`.
- `postiz`: CNAME hacia Railway, para la herramienta de publicación.

## Al cambiar las páginas legales

Actualiza la fecha de «Última actualización» de la página que cambies.
