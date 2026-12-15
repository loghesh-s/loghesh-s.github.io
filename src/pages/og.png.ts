// /og.png: the image shown when the site link is shared (LinkedIn, WhatsApp, Slack).
import type { APIRoute } from 'astro';
import { h, renderPng } from '../lib/render-image';
import { person } from '../data/profile';

export const GET: APIRoute = async ({ site }) => {
  const host = site?.host ?? '';
  const mono = { fontFamily: 'IBM Plex Mono', fontSize: 21, color: '#5c564c' };
  const png = await renderPng(
    h(
      {
        // Satori sizes boxes without their padding and border, so subtract them here.
        width: 1200 - 144,
        height: 630 - 56 - 22,
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#f4efe6',
        color: '#1d1b17',
        fontFamily: 'IBM Plex Sans',
        padding: '56px 72px 0',
        borderBottom: '22px solid #ff5a1f',
      },
      [
        h(
          {
            width: 1056,
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 14,
            paddingBottom: 14,
            borderTop: '2px solid #1d1b17',
            borderBottom: '2px solid #1d1b17',
          },
          [
            h(mono, person.role),
            h(mono, person.location),
            h({ ...mono, alignItems: 'center' }, [h({ width: 14, height: 14, borderRadius: 7, background: '#ff5a1f', marginRight: 12 }), 'Available']),
          ],
        ),
        h({ flexDirection: 'column' }, [
          h({ fontFamily: 'Newsreader', fontSize: 220, letterSpacing: -10, lineHeight: 1, marginLeft: -7 }, person.name),
          h({ fontSize: 32, color: '#1d1b17', marginTop: 8 }, 'Enterprise SaaS support & implementation · APIs · SSO (SAML)'),
          h({ ...mono, fontSize: 24, marginTop: 14, marginBottom: 40 }, host),
        ]),
      ],
    ),
    1200,
    630,
  );
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
