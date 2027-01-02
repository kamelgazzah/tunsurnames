// The identity of SmartLink Tunisia (2.0.0, formerly TunSurnames, which stays the name of the family-names section), shared by the pages (tools/build.mjs) and the share images (tools/share.mjs):
// the name in two colours (« Tun » flag red, « Surnames » Sidi Bou Said blue), the flag logo, the map of Tunisia at the top of the home page (1.20) and the door of Sidi Bou Said (share images).
import { MAP } from "./share-map.mjs";   // 1.20 the 24 wilayas (the map at the top of the pages)
export const NAME = "SmartLink Tunisia";
export const AR_NAME = "روابط تونس";   // 2.0.0 the Arabic name of the platform (« ألقاب تونس » stays the family-names section)
export const COLORS = { tun: "#cf0a1d", sur: "#1d5a9e", tunOnDark: "#ff7a7f", surOnDark: "#8cc0f0" };
export const nameHtml = `<span class="ts-name" translate="no"><span class="ts-tun">Smart</span><span class="ts-sur">Link</span> <span class="ts-tn">Tunisia</span></span>`;
// the door of Sidi Bou Said: blue, its studs drawn as a frame, an eight-pointed star and rows (hand-made, no image taken)
/** 1.20 the map of Tunisia at the top of the pages, in place of the door: the 24 wilayas (INS Tunisie via OCHA/HDX, CC BY-IGO,
 *  simplified) as tiles parted by thin white joints, a gradient from the blue of Sidi Bou Said in the north to the ochres of
 *  the Sahara in the south, a small red zellige star on Tunis; the wilayas appear one after another, from north to south */
export function tunisiaMap() {
  const top = d => Math.min(...(d.match(/-?\d+(?:\.\d+)?/g) || []).filter((_, i) => i % 2).map(Number));
  const order = [...MAP.shapes].sort((a, b) => top(a.d) - top(b.d));
  const paths = order.map((x, i) => `<path d="${x.d}" style="--i:${i}"/>`).join("");
  const cx = 236, cy = 80, R = 20, pts = [];
  for (let k = 0; k < 16; k++) { const t = (k * 22.5 - 90) * Math.PI / 180, q = k % 2 ? R * 0.55 : R; pts.push(`${(cx + q * Math.cos(t)).toFixed(1)},${(cy + q * Math.sin(t)).toFixed(1)}`); }
  return `<svg class="tnmap" viewBox="-8 -8 388 804" focusable="false"><defs><linearGradient id="tnmap-g" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="788">`
    + `<stop offset="0" stop-color="#1d5a9e"/><stop offset=".3" stop-color="#2f7fa8"/><stop offset=".55" stop-color="#7fa59a"/><stop offset=".72" stop-color="#d1aa72"/><stop offset="1" stop-color="#c0603a"/></linearGradient></defs>`
    + `<g class="tnmap-w" fill="url(#tnmap-g)" stroke="#fbf9f4" stroke-width="2.4" stroke-linejoin="round">${paths}</g>`
    + `<g class="tnmap-star"><circle cx="${cx}" cy="${cy}" r="34" fill="#cf0a1d" opacity=".12"/><polygon points="${pts.join(" ")}" fill="#cf0a1d" stroke="#fbf9f4" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="5.5" fill="#fbf9f4"/></g></svg>`;
}
export function door() {
  const st = [];
  const stud = (x, y, r = 2.4) => st.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`);
  for (let y = 124; y <= 280; y += 10.4) { stud(42, y); stud(158, y); }
  for (let a = 180; a >= 0; a -= 10) { const t = a * Math.PI / 180; stud(100 + 58 * Math.cos(t), 124 - 58 * Math.sin(t)); }
  const star = (cx, cy, R) => {
    for (const rot of [0, 45]) {
      const pts = [0, 1, 2, 3].map(k => { const t = (rot + 45 + 90 * k) * Math.PI / 180; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
      for (let k = 0; k < 4; k++) { const [x1, y1] = pts[k], [x2, y2] = pts[(k + 1) % 4]; for (let i = 0; i < 6; i++) stud(x1 + (x2 - x1) * i / 6, y1 + (y2 - y1) * i / 6, 2); }
    }
    stud(cx, cy, 3.4);
  };
  star(100, 150, 27);
  for (let x = 58; x <= 142; x += 10.5) { stud(x, 206, 2); stud(x, 270, 2); }
  for (let y = 216; y <= 260; y += 11) { stud(58, y, 2); stud(142, y, 2); }
  const flowers = [[24, 70], [33, 58], [46, 50], [18, 86], [40, 66], [28, 46], [56, 44]].map(([x, y], i) =>
    `<circle cx="${x}" cy="${y}" r="${i % 2 ? 6 : 7.5}" fill="${i % 3 ? "#c2185b" : "#d81b60"}" opacity=".9"/>`).join("");
  return `<svg class="door" viewBox="0 0 200 300" aria-hidden="true" focusable="false">
  <defs><linearGradient id="door-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d72bc"/><stop offset="1" stop-color="#174a87"/></linearGradient></defs>
  <path d="M14 300V124a86 86 0 0 1 172 0v176z" fill="#fbf9f4" stroke="#e4dccd" stroke-width="2"/>
  <path d="M22 300V124a78 78 0 0 1 156 0v176" fill="none" stroke="#c99a3e" stroke-width="2.2" stroke-dasharray="1 5" stroke-linecap="round"/>
  <path d="M30 300V124a70 70 0 0 1 140 0v176z" fill="url(#door-blue)"/>
  <path d="M100 54v246" stroke="#123c70" stroke-width="1.5" opacity=".55"/>
  <g fill="#0f1d36" opacity=".88">${st.join("")}</g>
  <circle cx="124" cy="196" r="7.5" fill="none" stroke="#0f1d36" stroke-width="2.4"/>
  <path d="M8 13c10 4 22 2 30 10M6 30c10-2 18 4 24 12" stroke="#4f7a32" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g transform="translate(-4 -6)">${flowers}</g>
  <rect x="6" y="292" width="188" height="8" rx="2" fill="#e4dccd"/>
</svg>`;
}
export const logo = `<svg class="logo" viewBox="-60 -40 120 80" role="img" aria-label="Tunisie · تونس"><rect x="-60" y="-40" width="120" height="80" rx="6" fill="#e70013"/><circle r="20" fill="#fff"/><circle r="15" fill="#e70013"/><circle cx="4" r="12" fill="#fff"/><path d="M-5 0l16.281-5.29L1.22 8.56V-8.56l10.06 13.85z" fill="#e70013"/></svg>`;

// 1.5 friezes: six motifs of the Tunisian zellige and ceramics (hand-drawn, 28 px high); the pages draw one at random for
// each frieze at every visit (assets/site.js), the share images use two of them
export const FRIEZES = {
  m1: { w: 48, svg: "<path d='M24.0 3.0 L26.4 8.3 L31.8 6.2 L29.7 11.6 L35.0 14.0 L29.7 16.4 L31.8 21.8 L26.4 19.7 L24.0 25.0 L21.6 19.7 L16.2 21.8 L18.3 16.4 L13.0 14.0 L18.3 11.6 L16.2 6.2 L21.6 8.3Z' fill='#1d5a9e'/><circle cx='24' cy='14' r='3.4' fill='#fbf9f4'/><path d='M0 9l5 5-5 5-5-5zM48 9l5 5-5 5-5-5z' fill='#c0603a'/>" },
  m2: { w: 32, svg: "<rect x='5' y='3' width='22' height='22' rx='2' fill='none' stroke='#5f7a2e' stroke-width='1' opacity='.55'/><g fill='#c0603a'><ellipse cx='16' cy='8.6' rx='3' ry='5.2'/><ellipse cx='16' cy='19.4' rx='3' ry='5.2'/><ellipse cx='10.6' cy='14' rx='5.2' ry='3'/><ellipse cx='21.4' cy='14' rx='5.2' ry='3'/></g><circle cx='16' cy='14' r='2.6' fill='#c99a3e'/><path d='M0 11l3 3-3 3-3-3zM32 11l3 3-3 3-3-3z' fill='#5f7a2e'/>" },
  m3: { w: 34, svg: "<path d='M0 6 L17 22 L34 6' fill='none' stroke='#1d5a9e' stroke-width='2' stroke-linejoin='round'/><path d='M0 22 L17 6 L34 22' fill='none' stroke='#1d5a9e' stroke-width='2' stroke-linejoin='round' opacity='.55'/><circle cx='8.5' cy='14' r='2' fill='#c99a3e'/><circle cx='25.5' cy='14' r='2' fill='#c99a3e'/>" },
  m4: { w: 32, svg: "<path d='M9 26 V15.5 A8 8 0 1 1 23 15.5 V26' fill='none' stroke='#1d5a9e' stroke-width='1.5'/><path d='M11.5 26 V15.8 A5.6 5.6 0 1 1 20.5 15.8 V26' fill='none' stroke='#c99a3e' stroke-width='1'/><path d='M0.0 7.0 L0.9 9.1 L3.0 10.0 L0.9 10.9 L0.0 13.0 L-0.9 10.9 L-3.0 10.0 L-0.9 9.1Z' fill='#c0603a'/><path d='M32.0 7.0 L32.9 9.1 L35.0 10.0 L32.9 10.9 L32.0 13.0 L31.1 10.9 L29.0 10.0 L31.1 9.1Z' fill='#c0603a'/><path d='M0 26.2 H32' stroke='#14213d' stroke-width='1' opacity='.5'/>" },
  m5: { w: 40, svg: "<path d='M10.0 5.0 L11.8 9.8 L16.4 7.6 L14.2 12.2 L19.0 14.0 L14.2 15.8 L16.4 20.4 L11.8 18.2 L10.0 23.0 L8.2 18.2 L3.6 20.4 L5.8 15.8 L1.0 14.0 L5.8 12.2 L3.6 7.6 L8.2 9.8Z' fill='#1a9e8f'/><circle cx='10' cy='14' r='2.2' fill='#fbf9f4'/><path d='M30.0 6.0 L31.8 12.2 L38.0 14.0 L31.8 15.8 L30.0 22.0 L28.2 15.8 L22.0 14.0 L28.2 12.2Z' fill='#c0603a'/>" },
  m6: { w: 24, svg: "<path d='M0 9 L12 17 L24 9' fill='none' stroke='#5f7a2e' stroke-width='2' stroke-linejoin='round'/><path d='M0 15 L12 23 L24 15' fill='none' stroke='#c99a3e' stroke-width='1.4' stroke-linejoin='round'/><path d='M12 3l3 3-3 3-3-3z' fill='#c0603a'/>" },
};
export const friezeUrl = id => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${FRIEZES[id].w}' height='28' viewBox='0 0 ${FRIEZES[id].w} 28'>${FRIEZES[id].svg}</svg>`).replace(/'/g, "%27")}")`;
/** the CSS of the friezes (assets/friezes.css, written by tools/build.mjs): .frieze.fz-m1 … .fz-m6 */
export const friezeCss = () => `/* TunSurnames 1.5 — friezes of zellige motifs (written by tools/build.mjs from tools/brand.mjs: do not edit) */\n`
  + Object.keys(FRIEZES).map(id => `.frieze.fz-${id} { background-image: ${friezeUrl(id)}; background-size: ${FRIEZES[id].w}px 28px; }`).join("\n") + "\n";
