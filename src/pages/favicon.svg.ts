// /favicon.svg: browser tab icon (letters drawn as shapes, so no font is needed).
import type { APIRoute } from 'astro';
import { monogram, renderSvg } from '../lib/render-image';

export const GET: APIRoute = async () => {
  const svg = await renderSvg(monogram(64, 12), 64, 64);
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
