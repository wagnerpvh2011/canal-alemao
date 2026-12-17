// Fonts served from public/fonts (the render browser cannot reach Google Fonts here).
import {continueRender, delayRender, staticFile} from 'remotion';

const LATIN = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2190-2199, U+2212, U+2215, U+FEFF, U+FFFD';
const EXT = 'U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF';
const FACES: [string, string, string, string][] = [   // family, file stem, style, weight
  ['Oswald', 'Oswald', 'normal', '500'], ['Oswald', 'Oswald', 'normal', '600'], ['Oswald', 'Oswald', 'normal', '700'],
  ['Lora', 'Lora', 'normal', '400'], ['Lora', 'Lora', 'normal', '700'], ['Lora', 'Lora', 'italic', '400'],
  ['Pirata One', 'PirataOne', 'normal', '400'], ['Permanent Marker', 'PermanentMarker', 'normal', '400'],
];
const handle = delayRender('fonts');
const loads: Promise<unknown>[] = [];
for (const [family, stem, style, weight] of FACES) {
  for (const [sub, range] of [['latin', LATIN], ['latin-ext', EXT]] as const) {
    if (stem === 'PermanentMarker' && sub === 'latin-ext') continue;
    const face = new FontFace(family, `url(${staticFile(`fonts/${stem}-${style}-${weight}-${sub}.woff2`)}) format('woff2')`, {style, weight, unicodeRange: range});
    document.fonts.add(face); loads.push(face.load());
  }
}
Promise.all(loads).then(() => continueRender(handle)).catch((e) => { console.error(e); continueRender(handle); });
