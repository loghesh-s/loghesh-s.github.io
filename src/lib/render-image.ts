// Renders the link-preview image and icons at build time from the same data
// as the page, so they stay correct when the text in profile.ts changes.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

type Style = Record<string, string | number>;
export type El = { type: string; props: { style?: Style; children?: El | El[] | string } };

/** Tiny element helper (Satori takes React-like objects; no JSX needed). */
export const h = (style: Style, children?: El | El[] | string): El => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});

const modules = join(process.cwd(), 'node_modules', '@fontsource');
type Font = { name: string; data: Buffer; weight: 400 | 500 | 600; style: 'normal' };
let fonts: Promise<Font[]> | undefined;

function loadFonts() {
  const load = async (family: string, dir: string, weight: 400 | 500 | 600): Promise<Font> => ({
    name: family,
    data: await readFile(join(modules, dir, 'files', `${dir}-latin-${weight}-normal.woff`)),
    weight,
    style: 'normal',
  });
  fonts ??= Promise.all([
    load('Newsreader', 'newsreader', 400),
    load('IBM Plex Sans', 'ibm-plex-sans', 400),
    load('IBM Plex Sans', 'ibm-plex-sans', 600),
    load('IBM Plex Mono', 'ibm-plex-mono', 400),
  ]);
  return fonts;
}

export async function renderSvg(node: El, width: number, height: number) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return satori(node as any, { width, height, fonts: await loadFonts() });
}

export async function renderPng(node: El, width: number, height: number) {
  const svg = await renderSvg(node, width, height);
  return new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();
}

/** The "LS" monogram used for the favicon and the home-screen icon. */
export function monogram(size: number, radius: number) {
  return h(
    {
      width: '100%',
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#1d1b17',
      borderRadius: radius,
      color: '#f4efe6',
      fontFamily: 'Newsreader',
      fontWeight: 400,
      fontSize: Math.round(size * 0.62),
      letterSpacing: -Math.round(size * 0.05),
    },
    'LS',
  );
}
