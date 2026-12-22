// Imagen para compartir (1200×630) de cada página, con la marca: cartel fuego y el título.
import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { episodios, temas, palabras, NOMBRE_TEMA } from '../../lib/datos';

const fuente = (f: string) => readFileSync(join(process.cwd(), 'src/og/fuentes', f));
const FUENTES = [
  { name: 'Fraunces', data: fuente('Fraunces-Black-Monumental.ttf'), weight: 900 as const, style: 'normal' as const },
  { name: 'Fraunces', data: fuente('Fraunces-Italic-Entrada.ttf'), weight: 600 as const, style: 'italic' as const },
  { name: 'DM Mono', data: fuente('DMMono-Medium.ttf'), weight: 500 as const, style: 'normal' as const },
];

type Tarjeta = { etiqueta: string; arriba: string; titulo: string };

export async function getStaticPaths() {
  const fijas: [string, Tarjeta][] = [
    ['inicio', { etiqueta: 'Videopodcast', arriba: 'contagiamos', titulo: 'Curiosidad y entusiasmo' }],
    ['episodios', { etiqueta: 'Asombro', arriba: 'todos los', titulo: 'Episodios' }],
    ['temas', { etiqueta: 'Asombro', arriba: 'los grandes', titulo: 'Temas' }],
    ['palabras', { etiqueta: 'Etimologías', arriba: 'palabras que', titulo: 'Esconden otra' }],
    ['manifiesto', { etiqueta: 'Manifiesto', arriba: 'somos', titulo: 'Asombro vivo' }],
    ['carta', { etiqueta: 'Newsletter', arriba: 'cada semana', titulo: 'La carta de Asombro' }],
    ['404', { etiqueta: 'Asombro', arriba: 'a la', titulo: 'Sombra' }],
  ];
  const eps = (await episodios()).map((e): [string, Tarjeta] => [
    `episodios/${e.id}`,
    { etiqueta: `Nº ${e.data.numero} · ${NOMBRE_TEMA[e.data.tema]}`, arriba: 'asombro', titulo: e.data.titulo },
  ]);
  const ts = (await temas()).map((t): [string, Tarjeta] => [`temas/${t.id}`, { etiqueta: 'Tema', arriba: 'filosofía de', titulo: t.data.nombre }]);
  const ps = (await palabras()).map((p): [string, Tarjeta] => [
    `palabras/${p.id}`,
    { etiqueta: p.data.origen, arriba: 'de dónde viene', titulo: p.data.palabra },
  ]);
  return [...fijas, ...eps, ...ts, ...ps].map(([ruta, t]) => ({ params: { ruta }, props: t }));
}

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { etiqueta, arriba, titulo } = props as Tarjeta;
  const tam = titulo.length > 32 ? 64 : titulo.length > 20 ? 80 : 100;
  const raya = (top: number) => h('div', { position: 'absolute', left: 0, top, width: 1200, height: 3, background: '#5E1F22' });
  const arbol = h('div', { width: 1200, height: 630, display: 'flex', position: 'relative', background: '#E8553A', fontFamily: 'Fraunces' }, [
    h('div', { position: 'absolute', left: 640, top: 160, width: 720, height: 720, borderRadius: 360, background: 'rgba(251,239,223,0.08)' }),
    h('div', { position: 'absolute', left: 760, top: 280, width: 480, height: 480, borderRadius: 240, background: '#FFC93C' }),
    h('div', { position: 'absolute', left: 0, top: 530, width: 1200, height: 100, background: '#8E3530', display: 'flex' }, [raya(16), raya(36), raya(58), raya(82)]),
    h('div', { position: 'absolute', left: 72, top: 60, display: 'flex', flexDirection: 'column', width: 760 }, [
      h('div', { fontFamily: 'DM Mono', fontSize: 24, letterSpacing: 3, color: '#1F1A3A', textTransform: 'uppercase' }, `asombrovivo.com · ${etiqueta}`),
      h('div', { marginTop: 40, fontSize: 54, fontStyle: 'italic', fontWeight: 600, color: '#1F1A3A' }, arriba),
      h('div', { fontSize: tam, fontWeight: 900, lineHeight: 0.95, color: '#FBEFDF', textTransform: 'uppercase' }, titulo),
    ]),
  ]);
  const svg = await satori(arbol as never, { width: 1200, height: 630, fonts: FUENTES });
  const png = new Resvg(svg).render().asPng();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
