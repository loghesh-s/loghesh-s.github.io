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

const fontDir = join(process.cwd(), 'node_modules', '@fontsource', 'ibm-plex-sans', 'files');
let fonts: Promise<{ name: string; data: Buffer; weight: 400 | 600; style: 'normal' }[]> | undefined;

function loadFonts() {
  fonts ??= Promise.all(
    ([400, 600] as const).map(async (weight) => ({
      name: 'IBM Plex Sans',
      data: await readFile(join(fontDir, `ibm-plex-sans-latin-${weight}-normal.woff`)),
      weight,
      style: 'normal' as const,
    })),
  );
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
      background: '#0b1322',
      borderRadius: radius,
      color: '#5aa2ff',
      fontFamily: 'IBM Plex Sans',
      fontWeight: 600,
      fontSize: Math.round(size * 0.5),
      letterSpacing: -Math.round(size * 0.03),
    },
    'LS',
  );
}
