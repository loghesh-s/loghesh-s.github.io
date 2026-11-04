// /og.png: the image shown when the site link is shared (LinkedIn, WhatsApp, Slack).
import type { APIRoute } from 'astro';
import { h, renderPng } from '../lib/render-image';
import { person } from '../data/profile';

export const GET: APIRoute = async ({ site }) => {
  const host = site?.host ?? '';
  const png = await renderPng(
    h(
      {
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#0b1322',
        color: '#e9eef6',
        fontFamily: 'IBM Plex Sans',
        padding: '72px 84px 0',
      },
      [
        h({ fontSize: 30, color: '#abb7c9' }, host),
        h({ flexDirection: 'column' }, [
          h({ fontSize: 156, fontWeight: 600, letterSpacing: -7, lineHeight: 1 }, person.name),
          h({ fontSize: 48, fontWeight: 600, letterSpacing: -1, color: '#8cc0ff', marginTop: 30 }, person.role),
          h({ fontSize: 32, color: '#abb7c9', marginTop: 22, marginBottom: 72 }, 'SaaS integrations · REST APIs · SSO (SAML) · Chennai, India'),
        ]),
      ],
    ),
    1200,
    630,
  );
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
