import { getCollection, type CollectionEntry } from 'astro:content';

// Fecha de publicación y duración de cada vídeo, leídas de YouTube el 21 dic 2026.
// Al publicar un episodio nuevo se añade aquí su línea.
export const YOUTUBE: Record<string, { fecha: string; segundos: number }> = {
  dvBGaD3B7XY: { fecha: '2026-11-10T13:15:28-08:00', segundos: 1362 },
  '0btSbX7HjXE': { fecha: '2026-11-10T13:47:26-08:00', segundos: 1553 },
  'W6CL-Dh-GyI': { fecha: '2026-11-25T14:13:19-08:00', segundos: 1209 },
  Sx7ATPTXJlM: { fecha: '2026-11-25T14:50:51-08:00', segundos: 1399 },
  GdZL3T_WfPg: { fecha: '2026-12-09T14:07:58-08:00', segundos: 1468 },
};

// Miniaturas propias, en public/img. Añade la de cada episodio nuevo.
const PORTADAS: Record<string, string> = {
  '1': '/img/ep01.jpg',
  '1.5': '/img/ep015.jpg',
  '2': '/img/ep02.jpg',
  '2.5': '/img/ep025.jpg',
  '3': '/img/ep03.jpg',
};

export const NOMBRE_TEMA = { asombro: 'Asombro', libertad: 'Libertad', aburrimiento: 'Aburrimiento' } as const;

export function portada(ep: CollectionEntry<'episodios'>) {
  // Sin miniatura propia, la imagen para compartir del episodio: así la web nunca llama a YouTube antes de pulsar.
  return PORTADAS[ep.data.numero] ?? `/og/episodios/${ep.id}.png`;
}

export function minutos(ep: CollectionEntry<'episodios'>) {
  const s = YOUTUBE[ep.data.youtube]?.segundos;
  return s ? `${Math.round(s / 60)} min` : ep.data.duracion ?? '';
}

export function isoDuracion(ep: CollectionEntry<'episodios'>) {
  const s = YOUTUBE[ep.data.youtube]?.segundos;
  return s ? `PT${Math.floor(s / 60)}M${s % 60}S` : undefined;
}

export function fecha(ep: CollectionEntry<'episodios'>) {
  const f = YOUTUBE[ep.data.youtube]?.fecha ?? ep.data.fecha?.toISOString();
  return f ? new Date(f) : undefined;
}

export const fechaLarga = (d?: Date) =>
  d ? d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' }) : '';

export async function episodios() {
  return (await getCollection('episodios')).sort((a, b) => b.data.orden - a.data.orden);
}
export async function temas() {
  return (await getCollection('temas')).sort((a, b) => a.data.orden - b.data.orden);
}
export async function palabras() {
  const eps = await episodios();
  const orden = (p: CollectionEntry<'palabras'>) => eps.find((e) => e.id === p.data.episodio)?.data.orden ?? 99;
  return (await getCollection('palabras')).sort((a, b) => orden(a) - orden(b) || a.data.palabra.localeCompare(b.data.palabra, 'es'));
}

export const AUTOR = { '@type': 'Person', name: 'Jorge Vázquez', url: 'https://asombrovivo.com/manifiesto/' };
export const SERIE = {
  '@type': 'PodcastSeries',
  '@id': 'https://asombrovivo.com/#asombro',
  name: 'Asombro',
  url: 'https://asombrovivo.com/',
  inLanguage: 'es',
  author: AUTOR,
};
export const migas = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `https://asombrovivo.com${url}` })),
});
