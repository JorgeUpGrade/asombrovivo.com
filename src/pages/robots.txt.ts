export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: https://asombrovivo.com/sitemap-index.xml\n`, { headers: { 'Content-Type': 'text/plain' } });
