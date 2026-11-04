// /apple-touch-icon.png: icon used when the site is saved to a phone's home screen.
import type { APIRoute } from 'astro';
import { monogram, renderPng } from '../lib/render-image';

export const GET: APIRoute = async () => {
  const png = await renderPng(monogram(180, 0), 180, 180);
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
