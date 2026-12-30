// The identity of TunSurnames, shared by the pages (tools/build.mjs) and the share images (tools/share.mjs):
// the name in two colours (« Tun » flag red, « Surnames » Sidi Bou Said blue), the flag logo and the door of Sidi Bou Said.
export const NAME = "TunSurnames";
export const COLORS = { tun: "#cf0a1d", sur: "#1d5a9e", tunOnDark: "#ff7a7f", surOnDark: "#8cc0f0" };
export const nameHtml = `<span class="ts-name" translate="no"><span class="ts-tun">Tun</span><span class="ts-sur">Surnames</span></span>`;
// the door of Sidi Bou Said: blue, its studs drawn as a frame, an eight-pointed star and rows (hand-made, no image taken)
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
