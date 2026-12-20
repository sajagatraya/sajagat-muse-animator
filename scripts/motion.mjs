// Composition for authored motion scenes. SVG geometry uses a 640×640 stage.
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => 1 - (1 - clamp(v)) ** 3;
const beat = (t, start, duration = 0.8) => ease((t - start) / duration);
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line = (d, color, sw = 8) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const label = (s, x, y, size, fill, props = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="700" ${props}>${String(s)
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')}</text>`;
const rect = (x, y, w, h, r, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const transform = (x, y, scale, body) => `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;

function mascot(t, a, ink, mode) {
  const motion = beat(t, 0.1, 2.2);
  const travel = mode === 'story' ? 215 : 125;
  const walk = (t < 2.4 ? 23 : 5) * Math.sin(t * 11);
  const jump = Math.sin(Math.PI * clamp((t - 2.55) / 0.75)) * 87;
  const blink = t % 3.6 > 3.42 ? 1.3 : 9;
  const scale = 1 + 0.045 * Math.sin(t * 3);
  const spot = 176 + travel * motion;
  return [
    `<ellipse cx="${spot}" cy="474" rx="${91 - jump * 0.34}" ry="14" fill="${ink}" opacity="0.25"/>`,
    transform(spot, 382 - jump - Math.abs(walk) / 4, scale,
      line(`M-34 41 Q-42 62 ${-53 + walk} 83 M35 41 Q45 60 ${59 - walk} 83`, ink, 19)
      + line(`M-57 -17 Q-81 9 ${-87 + walk} 16 M57 -22 Q89 -15 ${102 - walk} ${-26 - jump / 2}`, ink, 16)
      + rect(-77, -83, 154, 145, 43, a)
      + rect(-59, -69, 118, 80, 30, ink)
      + `<ellipse cx="-21" cy="-35" rx="6" ry="${blink}" fill="white"/><ellipse cx="23" cy="-35" rx="6" ry="${blink}" fill="white"/>`
      + line('M-12 -19 Q0 -8 12 -19', a, 3)
      + line('M0 -80 V-106', ink, 7) + circle(0, -108, 10, '#fff4cf')
      + circle(0, 35, 11, '#fff4cf')),
  ].join('');
}

function product(t, a, ink, flavor) {
  const open = beat(t, 0.17, 1.2);
  const spin = Math.sin(t * 2.1) * 12;
  const hover = Math.sin(t * 2.3) * 10;
  const unbox = flavor === 'affiliate';
  const reveal = beat(t, 1.15, 0.9);
  const flash = beat(t, 2.05, 0.8);
  return `<g opacity="${open}">${rect(112, 443, 416, 53, 26, ink)}
    <ellipse cx="320" cy="443" rx="208" ry="32" fill="${a}" opacity="0.36"/>
    <g transform="translate(320 ${322 - hover - 100 * open}) rotate(${spin})">
      ${rect(-89, -112, 178, 224, 33, '#fff4cf')}
      ${rect(-75, -98, 150, 177, 22, ink)}
      ${circle(0, -9, 43, a)}
      ${line(unbox ? 'M-18 -8 L-3 8 L21 -21' : 'M-19 9 L0 -20 L19 9 Z', ink, 7)}
      ${rect(-25, 93, 50, 7, 3, '#a39791')}
    </g>
    <g opacity="${reveal}">${circle(470 + (1 - reveal) * 32, 181, 32, a)}${line('M457 181 L468 192 L484 173', ink, 6)}</g>
    <g opacity="${flash}">${line('M121 290 L93 277 M126 319 L97 329 M505 300 L537 291 M507 327 L541 340', '#fff4cf', 7)}</g>
    </g>`;
}

function diagram(t, a, ink) {
  const p = (t * 0.55) % 1;
  const x = 128 + p * 385;
  const y = 365 - 125 * Math.sin(Math.PI * p);
  const nodes = [128, 320, 512].map((cx, i) => {
    const fill = beat(t, 0.13 + i * 0.54);
    return `<g opacity="${fill}">${circle(cx, i === 1 ? 240 : 365, 52, ink)}
      ${circle(cx, i === 1 ? 240 : 365, 41, a)}
      ${label(i + 1, cx, i === 1 ? 254 : 379, 35, ink, 'text-anchor="middle"')}</g>`;
  }).join('');
  return `${line('M128 365 Q320 116 512 365', '#fff4cf', 13)}${nodes}
  ${circle(x, y, 10, 'white')}${circle(x, y, 19, '#fff4cf').replace('<circle ', '<circle opacity="0.35" ')}`;
}

function music(t, a, ink, bpm) {
  const pulse = t * bpm / 60;
  const bars = Array.from({ length: 11 }, (_, n) => {
    const h = 39 + 210 * Math.abs(Math.sin(pulse * Math.PI + n * 0.47)) ** 2;
    return rect(127 + n * 35, 322 - h / 2, 19, h, 9, n % 3 ? a : '#fff4cf');
  }).join('');
  const wave = Math.sin(pulse * 2 * Math.PI) * 15;
  return `${circle(320, 322, 193 + wave, ink)}${circle(320, 322, 159 + wave / 2, '#36316c')}${bars}`;
}

// Optional custom hero paths in normalized stage coordinates. Each group
// supports translation, scale and opacity from one pose to another.
export function validArt(art) {
  if (art === undefined) return true;
  if (!Array.isArray(art) || art.length === 0 || art.length > 32) return false;
  return art.every((layer) => {
    return Boolean(layer && typeof layer.d === 'string' && layer.d.length <= 2500 &&
      /^[Mm][MmZzLlHhVvCcSsQqTtAa0-9eE+.,\- \t\r\n]+$/.test(layer.d) &&
      /^(none|#[a-f\d]{6})$/i.test(layer.fill) &&
      (layer.stroke === undefined || /^#[a-f\d]{6}$/i.test(layer.stroke)) &&
      (layer.strokeWidth === undefined || Number.isFinite(layer.strokeWidth) &&
        layer.strokeWidth >= 0 && layer.strokeWidth <= 32) &&
      [layer.from, layer.to].every((pose) => pose === undefined ||
        (Array.isArray(pose) && pose.length === 4 && pose.every(Number.isFinite) &&
          Math.abs(pose[0]) <= 640 && Math.abs(pose[1]) <= 640 &&
          pose[2] >= 0.05 && pose[2] <= 3 && pose[3] >= 0 && pose[3] <= 1)) &&
      [layer.start, layer.length].every((value, index) => value === undefined ||
        Number.isFinite(value) && value >= (index === 0 ? 0 : 0.05) && value <= 30));
  });
}

function customArt(layers, time) {
  return layers.map((layer) => {
    const end = layer.to ?? [0, 0, 1, 1];
    const start = layer.from ?? end;
    const fraction = beat(time, layer.start ?? 0, layer.length ?? 1);
    const [x, y, scale, alpha] = end.map((value, n) => start[n] + (value - start[n]) * fraction);
    return `<g opacity="${alpha}">${transform(x, y, scale,
      `<path d="${layer.d}" fill="${layer.fill}" stroke="${layer.stroke ?? 'none'}"
        stroke-width="${layer.strokeWidth ?? 0}" stroke-linejoin="round"/>`)}</g>`;
  }).join('');
}

export const motionNames = ['cartoon', 'affiliate', 'ad', 'music', 'education', 'story'];

export function motionArtwork(project, shot, time) {
  const ink = '#1e2349';
  const a = shot.accent;
  const drift = Math.sin(time * 0.9) * 18;
  const horizon = `<path d="M0 469 Q170 ${380 + drift} 330 481 T640 459 V640 H0Z" fill="${ink}" opacity="0.4"/>`;
  const backdrop = `${rect(0, 0, 640, 640, 42, '#5a50a1')}
    ${circle(495 + drift, 161, 92, a)}
    ${horizon}
    <path d="M0 555 Q167 442 308 545 T640 529 V640 H0Z" fill="#343370"/>
    ${line('M48 153 H113 M76 119 V184 M528 398 H573 M550 375 V422', '#fff4cf', 5)}`;
  const kind = shot.visual;
  let art;
  if (kind === 'cartoon' || kind === 'story') art = mascot(time, a, ink, kind);
  else if (kind === 'affiliate' || kind === 'ad') art = product(time, a, ink, kind);
  else if (kind === 'education') art = diagram(time, a, ink);
  else art = music(time, a, ink, project.bpm ?? 96);
  if (shot.art) art = customArt(shot.art, time);
  return `<defs><clipPath id="stage"><rect width="640" height="640" rx="42"/></clipPath></defs>
    <g clip-path="url(#stage)">${backdrop}${art}</g>`;
}

const centered = 'text-anchor="middle"';
function caption(value, x, y, size, max, fill, props) {
  const words = value.split(/\s+/);
  const lines = [''];
  for (const word of words) {
    const last = lines.length - 1;
    if (lines[last] && (lines[last] + ' ' + word).length > max) lines.push(word);
    else lines[last] = [lines[last], word].filter(Boolean).join(' ');
  }
  return lines.map((part, n) => label(part, x, y + n * size * 1.35, size, fill, props)).join('');
}

export function motionFrame(project, shot, time, width, height, picture = motionArtwork(project, shot, time)) {
  const tall = height > width;
  const w = tall ? 720 : 1280;
  const h = tall ? 1280 : 720;
  const textX = tall ? 342 : 66;
  const titleY = tall ? 269 : 332;
  const box = tall ? [69, 420, 0.84] : [679, 71, 0.86];
  const accent = shot.accent;
  const title = shot.title.map((lineText, n) => {
    const alpha = beat(time, 0.14 + n * 0.19, 0.7);
    const max = tall ? 68 : 76;
    const size = Math.min(max, 475 / Math.max(1, lineText.length * 0.75));
    return `<g opacity="${alpha}">${label(lineText, textX, titleY + 71 * n + 23 * (1 - alpha), size,
      n ? accent : '#fff4cf', tall ? centered : '')}</g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${w} ${h}" font-family="DejaVu Sans">
    ${rect(0, 0, w, h, 0, '#181836')}
    ${rect(tall ? 69 : 66, tall ? 112 : 119, 61, 6, 3, accent)}
    ${label(shot.tag, textX, tall ? 185 : 176, 21, accent, tall ? centered : '')}
    ${title}
    ${transform(...box, picture)}
    ${caption(shot.caption, textX, tall ? 1021 : 532, tall ? 23 : 21, tall ? 35 : 34, '#fff4cf', tall ? centered : '')}
  </svg>`;
}
