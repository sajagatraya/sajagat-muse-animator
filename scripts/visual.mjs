import { styleFrame } from './styles.mjs';
import { photoFrame } from './photo-motion.mjs';
import { motionFrame, motionNames } from './motion.mjs';
// Frame values are calculated from the timeline so renders are reproducible.
// v2 (Babu, 2026-12-08): kinetic typography + living illustration layer.
// Every animated value is a pure function of scene time: word-by-word title
// reveals with a colour flash, typewriter caption, rotating sun rays,
// scattering ripples, drifting clouds, a setting sun, an orbiting moon,
// floating particles, a slow camera push-in on the illustration, and
// fade-in/out at scene edges so hard cuts feel like transitions.
const ink = '#10231f';
const paper = '#f5eedc';
const muted = '#a6b8ab';
const panel = '#172f29';
const escapeXml = (value) => String(value).replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const clamp = (value) => Math.max(0, Math.min(1, value));
const ease = (value) => 1 - (1 - clamp(value)) ** 3;
const easeOutBack = (value) => { const c = 1.70158; const t = clamp(value); return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const rand = (seed) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ellipse = (x, y, rx, ry, fill, extra = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const rule = (x1, y1, x2, y2, color, width = 1) =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${width}"/>`;
const text = (value, x, y, size, color, weight = 400, extra = '') =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" ${extra}>${escapeXml(value)}</text>`;
// Word-by-word reveal: word i appears at start + i*step, flashes `flash`
// for the first 0.32 s, then settles to `base`.
const wordTspans = (line, time, start, step, base, flash) => line.split(/\s+/).map((word, i) => {
  const age = time - (start + i * step);
  const opacity = clamp(age * 5);
  const fill = age < 0.32 ? flash : base;
  return `<tspan opacity="${opacity.toFixed(3)}" fill="${fill}">${escapeXml(word)} </tspan>`;
}).join('');

const drawings = {
  cup: [
    ['M66 172 Q175 154 285 172 L269 239 Q254 310 181 311 Q107 311 83 246 Z', 648],
    ['M280 184 Q352 166 348 215 Q342 257 266 252', 212],
    ['M57 320 Q174 348 307 320 M92 340 Q181 357 274 340', 450],
    ['M145 132 C102 100 180 97 147 53 M197 139 C160 111 233 97 199 66', 255, true],
    ['M102 191 Q191 217 258 189', 164, true],
  ],
  tank: [
    ['M87 77 H239 Q260 77 260 100 V282 Q260 305 237 305 H96 Q74 305 74 283 V103 Q74 84 87 77 Z', 787],
    ['M260 255 H300 Q327 255 327 226 V155 H355', 202],
    ['M84 187 Q123 171 166 186 T250 186 M87 211 Q123 196 167 209 T249 210', 355, true],
    ['M150 103 Q95 168 150 174 Q201 167 150 103 Z', 220, true],
    ['M302 144 L325 122 L348 144', 68, true],
  ],
  heat: [
    ['M56 152 H303 Q329 152 329 179 V254 Q329 281 303 281 H76 Q50 281 50 255 V185 Z', 820],
    ['M50 216 H23 M329 216 H357', 56],
    ['M92 217 C110 179 140 179 158 217 S205 256 226 216 S274 178 290 217', 286, true],
    ['M112 124 C82 100 132 89 121 58 M174 123 C143 98 193 86 181 55 M233 123 C204 100 253 86 244 57', 300, true],
    ['M117 313 H269', 153],
  ],
  basket: [
    ['M65 151 H270 L248 218 Q238 245 206 248 H133 Q97 248 85 217 Z', 560],
    ['M268 165 H368 Q382 165 382 181 Q382 195 366 195 H259', 251],
    ['M83 172 Q179 147 259 171 M101 190 H235 M111 207 H227', 435, true],
    ['M132 49 V120 M176 49 V120 M220 49 V120', 218, true],
    ['M128 278 L143 309 M178 278 L178 318 M227 278 L215 309', 112, true],
  ],
  drop: [
    ['M78 87 H308 M114 102 H274 M179 109 V127 Q179 133 193 136 Q207 136 207 127 V109', 465],
    ['M192 145 C176 174 133 211 133 256 A59 59 0 0 0 251 256 C251 213 210 176 192 145 Z', 449, true],
    ['M158 240 Q147 265 170 281', 63],
    ['M93 232 H114 M273 232 H297 M193 334 V351', 65, true],
  ],
  sun: [
    ['M185 70 A110 110 0 1 1 184 70', 700],
    ['M185 22 V46 M185 314 V338 M37 180 H61 M309 180 H333 M81 76 L98 93 M272 267 L289 284 M289 76 L272 93 M98 267 L81 284', 260],
    ['M185 125 A55 55 0 1 1 184 125', 355, true],
  ],
  spectrum: [
    ['M185 75 L290 285 H80 Z', 640],
    ['M15 155 H128', 120, true],
    ['M238 205 L345 160 M244 222 L348 208 M248 240 L342 262', 330, true],
    ['M150 250 L185 180 L220 250', 230],
  ],
  scatter: [
    ['M112 102 A20 20 0 1 1 111 102 M262 92 A16 16 0 1 1 261 92 M92 262 A16 16 0 1 1 91 262 M282 252 A20 20 0 1 1 281 252 M192 292 A14 14 0 1 1 191 292', 560],
    ['M185 165 A17 17 0 1 1 184 165', 115],
    ['M185 120 V88 M185 240 V272 M140 180 H108 M230 180 H262 M153 148 L130 125 M217 212 L240 235 M217 148 L240 125 M153 212 L130 235', 330, true],
  ],
  day: [
    ['M120 80 A52 52 0 1 1 119 80', 335],
    ['M30 292 H340 M55 322 H315', 600],
    ['M120 15 V32 M55 45 L67 57 M185 45 L173 57', 110, true],
    ['M60 240 Q110 222 160 240 T260 240 T340 238 M70 268 Q120 252 170 268 T290 268', 520, true],
  ],
  sunset: [
    ['M80 262 A105 105 0 0 1 290 262', 340],
    ['M15 262 H355 M40 292 H330 M70 320 H300', 900, true],
    ['M105 105 Q125 88 145 105 Q165 88 185 105 M225 75 Q242 60 259 75 Q276 60 293 75', 260],
    ['M185 262 V190', 80, true],
  ],
  mars: [
    ['M185 65 A115 115 0 1 1 184 65', 730],
    ['M125 150 A24 24 0 1 1 124 150 M225 225 A17 17 0 1 1 224 225 M245 120 A12 12 0 1 1 244 120', 300, true],
    ['M75 255 Q185 300 295 255', 260],
    ['M302 62 A30 30 0 1 1 301 62', 195, true],
  ],
};

export const visualNames = [...Object.keys(drawings), ...motionNames, 'photo', 'style'];

function illustration(name, time, accent, progress) {
  const s = 1.12 * (1 + 0.055 * progress); // slow camera push-in
  const tx = 960 - 185 * s;
  const ty = 372 - 180 * s;
  const wobble = Math.sin(time * 1.3) * 3;
  return `<g transform="translate(${tx.toFixed(1)} ${(ty + wobble).toFixed(1)}) scale(${s.toFixed(4)})">${drawings[name].map(
    ([path, limit, accented], index) => {
      const visible = ease((time - 0.38 - index * 0.25) / 1.6);
      return `<path d="${path}" stroke="${accented ? accent : paper}" fill="none" stroke-width="${accented ? 5 : 7}"
        stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${limit} ${limit}"
        stroke-dashoffset="${limit * (1 - visible)}" opacity="${visible > 0 ? 1 : 0}"/>`;
    },
  ).join('')}</g>`;
}

// Living layer drawn over the doodle, per visual kind. Coordinates are
// absolute (panel centre ~ 960,372).
function livingLayer(name, time, accent, progress) {
  const cx = 960; const cy = 372;
  const parts = [];
  // soft pulsing glow behind everything
  const glowR = 150 + 10 * Math.sin(time * 1.6);
  parts.push(ellipse(cx, cy, glowR, glowR, accent, 'opacity="0.07"'));
  // rotating dashed orbit ring
  parts.push(`<g transform="rotate(${(time * 9) % 360} ${cx} ${cy})">${ellipse(cx, cy, 178, 178, 'none', 'stroke="#416157" stroke-dasharray="3 12" stroke-width="1.5"')}</g>`);
  // floating particles / twinkling stars
  for (let i = 0; i < 16; i += 1) {
    const px = 722 + rand(i + 1) * 470;
    const py = 138 + rand(i + 41) * 460 + Math.sin(time * (0.6 + rand(i + 7) * 0.9) + i * 1.7) * 9;
    const tw = 0.18 + 0.6 * Math.abs(Math.sin(time * (1.1 + rand(i + 3)) + i * 2.3));
    parts.push(ellipse(px, py, 1.6 + rand(i + 9) * 1.8, 1.6 + rand(i + 9) * 1.8, i % 3 ? paper : accent, `opacity="${tw.toFixed(3)}"`));
  }
  if (name === 'sun') {
    const rays = [];
    for (let k = 0; k < 8; k += 1) {
      const a = (k * Math.PI) / 4;
      const r1 = 138; const r2 = 160 + 6 * Math.sin(time * 2.4 + k);
      rays.push(rule(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), cx + r2 * Math.cos(a), cy + r2 * Math.sin(a), accent, 5));
    }
    parts.push(`<g transform="rotate(${(time * 14) % 360} ${cx} ${cy})" stroke-linecap="round">${rays.join('')}</g>`);
  }
  if (name === 'spectrum') {
    for (let k = 0; k < 3; k += 1) {
      const sweep = 0.35 + 0.65 * Math.abs(Math.sin(time * 1.8 + k * 0.9));
      parts.push(`<path d="M${cx + 28} ${cy - 6 + k * 26} L${cx + 205} ${cy - 62 + k * 52}" stroke="${accent}" stroke-width="5" stroke-linecap="round" opacity="${sweep.toFixed(3)}"/>`);
    }
    const dash = (time * 90) % 28;
    parts.push(`<path d="M722 ${cy - 28} H${cx - 118}" stroke="${paper}" stroke-width="4" stroke-dasharray="14 14" stroke-dashoffset="${dash.toFixed(1)}" opacity="0.85"/>`);
  }
  if (name === 'scatter') {
    for (let k = 0; k < 3; k += 1) {
      const r = ((time * 46 + k * 52) % 156);
      parts.push(ellipse(cx, cy, r, r, 'none', `stroke="${accent}" stroke-width="2.5" opacity="${(0.55 * (1 - r / 156)).toFixed(3)}"`));
    }
    for (let i = 0; i < 5; i += 1) {
      const bx = cx + (rand(i + 21) - 0.5) * 300;
      const by = cy + (rand(i + 31) - 0.5) * 280 + Math.sin(time * 1.9 + i * 2.1) * 10;
      parts.push(ellipse(bx, by, 9, 9, 'none', `stroke="${paper}" stroke-width="3.5"`));
    }
  }
  if (name === 'day') {
    for (let k = 0; k < 3; k += 1) {
      const cloudX = 700 + ((time * (16 + k * 7) + k * 210) % 560);
      const cloudY = 190 + k * 62;
      parts.push(`<g opacity="${0.13 + k * 0.03}" fill="${paper}">${ellipse(cloudX, cloudY, 44, 15, paper)}${ellipse(cloudX + 30, cloudY + 4, 34, 12, paper)}${ellipse(cloudX - 32, cloudY + 5, 28, 10, paper)}</g>`);
    }
  }
  if (name === 'sunset') {
    const drop = progress * 44;
    parts.push(ellipse(cx, 452 + drop, 96, 96, accent, 'opacity="0.20"'));
    for (let k = 0; k < 2; k += 1) {
      const bx = 706 + ((time * (26 + k * 9) + k * 260) % 520);
      const by = 196 + k * 44 + Math.sin(time * 3 + k * 2) * 4;
      parts.push(`<path d="M${bx - 15} ${by} Q${bx - 5} ${by - 9} ${bx} ${by} Q${bx + 5} ${by - 9} ${bx + 15} ${by}" stroke="${paper}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`);
    }
  }
  if (name === 'mars') {
    const a = time * 0.55;
    parts.push(ellipse(cx + 185 * Math.cos(a), cy + 118 * Math.sin(a), 11, 11, accent));
    parts.push(ellipse(cx, cy, 185, 118, 'none', 'stroke="#416157" stroke-dasharray="2 9"'));
  }
  if (name === 'drop' || name === 'cup' || name === 'tank' || name === 'heat' || name === 'basket') {
    const fall = ((time * 60) % 300);
    parts.push(ellipse(cx - 60, 180 + fall, 5, 8, accent, `opacity="${(0.8 * (1 - fall / 300)).toFixed(3)}"`));
    parts.push(ellipse(cx + 70, 150 + ((time * 44 + 120) % 300), 4, 7, accent, 'opacity="0.5"'));
  }
  return parts.join('');
}

// Opening beat of every scene (first 1.6 s): a full-screen kinetic title
// card in the studio palette — huge slamming type + accent burst — then a
// hard cut into the animated doodle scene. Punch first, picture second.
function introCard(project, shot, index, time, width, height) {
  const W = 1280; const H = 720;
  const slam = easeOutBack(time / 0.28);
  const slam2 = easeOutBack((time - 0.16) / 0.28);
  const size1 = Math.min(64, Math.floor(900 / Math.max(10, [...shot.title[0]].length * 0.72)));
  const size2 = Math.min(150, Math.floor(1120 / Math.max(6, [...shot.title[1]].length * 0.72)));
  let rays = '';
  const cx = W / 2; const cy = H / 2;
  for (let k = 0; k < 36; k += 1) {
    const a = (k * Math.PI) / 18 + time * 0.25;
    const r1 = 300; const r2 = k % 2 ? 470 : 410;
    rays += `<path d="M${cx + r1 * Math.cos(a)} ${cy + r1 * Math.sin(a)} L${cx + r2 * Math.cos(a)} ${cy + r2 * Math.sin(a)}"/>`;
  }
  const fadeIn = clamp((0.22 - time) / 0.22) * 0.9;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 1280 720" font-family="DejaVu Sans">
    <rect width="1280" height="720" fill="${ink}"/>
    <g stroke="${shot.accent}" stroke-width="5" opacity="${(0.5 * clamp(time * 3)).toFixed(3)}">${rays}</g>
    ${speckleLite(time)}
    <text x="640" y="150" font-size="21" font-weight="700" fill="${shot.accent}" text-anchor="middle" letter-spacing="4" opacity="${clamp(time * 4)}">${escapeXml(shot.tag)}</text>
    <g transform="translate(640 330) scale(${(0.55 + 0.45 * slam).toFixed(3)})" opacity="${clamp(slam)}">
      <text x="0" y="0" font-size="${size1}" font-weight="700" fill="${paper}" text-anchor="middle">${escapeXml(shot.title[0].toUpperCase())}</text></g>
    <g transform="translate(640 480) scale(${(0.55 + 0.45 * slam2).toFixed(3)})" opacity="${clamp(slam2)}">
      <text x="0" y="0" font-size="${size2}" font-weight="700" fill="${shot.accent}" text-anchor="middle">${escapeXml(shot.title[1].toUpperCase())}</text></g>
    <rect x="${640 - 300 * ease(time / 0.4)}" y="530" width="${600 * ease(time / 0.4)}" height="7" fill="${paper}"/>
    <text x="83" y="639" font-size="17" font-weight="700" fill="${muted}" letter-spacing="2">${String(index + 1).padStart(2, '0')} / ${String(project.scenes.length).padStart(2, '0')}</text>
    <text x="1195" y="639" font-size="15" fill="${muted}" text-anchor="end" letter-spacing="2">SAJAGAT MUSE ANIMATOR</text>
    <rect width="1280" height="720" fill="#000000" opacity="${fadeIn.toFixed(3)}"/>
  </svg>`;
}

function speckleLite(time) {
  let out = '';
  for (let i = 0; i < 40; i += 1) {
    out += ellipse(60 + rand(i + 77) * 1160, 60 + rand(i + 177) * 600, 1.6, 1.6, paper, `opacity="${(0.10 + 0.12 * Math.abs(Math.sin(time * 1.4 + i))).toFixed(3)}"`);
  }
  return out;
}

export function frameSvg(project, shot, index, time, width, height, photo) {
  if (shot.visual === 'style') return styleFrame(project, shot, index, time, width, height, photo);
  if (shot.visual === 'photo') return photoFrame(project, shot, time, width, height, photo);
  if (motionNames.includes(shot.visual)) return motionFrame(project, shot, time, width, height);
  if (height > width) {
    const progress = clamp(time / project.slots);
    const panel = `<svg x="72" y="434" width="552" height="540" viewBox="690 105 530 530">
      <rect x="690" y="105" width="530" height="530" rx="32" fill="#223154"/>
      ${illustration(shot.visual, time, shot.accent, progress)}
      ${livingLayer(shot.visual, time, shot.accent, progress)}
    </svg>`;
    return motionFrame(project, shot, time, width, height, '')
      .replace('</svg>', `${panel}</svg>`);
  }
  if (time < 1.6) return introCard(project, shot, index, time, width, height);
  const rawTime = time;
  const progress = clamp(rawTime / project.slots);
  time = rawTime - 1.6;
  const backOne = easeOutBack((time - 0.15) / 0.85);
  const backTwo = easeOutBack((time - 0.5) / 0.95);
  const note = ease((time - 1.5) / 0.9);
  const titleSizes = shot.title.map((line) => Math.min(84, Math.floor(900 / Math.max(12, [...line].length))));
  const sceneNumber = String(index + 1).padStart(2, '0');
  const dots = Array.from({ length: 7 }, (_, column) =>
    Array.from({ length: 6 }, (_, row) =>
      ellipse(758 + column * 59, 168 + row * 65 + Math.sin(time * 0.8 + row) * 2, 1.5, 1.5, '#416157')).join(''),
  ).join('');
  const marker = 695 + progress * 501;
  // fade out to black in the last 0.45 s of the scene (intro handles fade-in)
  const fade = clamp((rawTime - (project.slots - 0.45)) / 0.45) * 0.92;
  // giant background tag drifting slowly (marquee, very low opacity)
  const marqueeX = 60 - ((time * 26) % 340);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 1280 720" font-family="DejaVu Sans">
    <defs><clipPath id="fc"><rect width="1280" height="720"/></clipPath></defs>
    <g clip-path="url(#fc)">
    <rect width="1280" height="720" fill="${ink}"/>
    <text x="${marqueeX.toFixed(1)}" y="676" font-size="96" font-weight="700" fill="${paper}" opacity="0.028" letter-spacing="6">${escapeXml(shot.tag)} ${escapeXml(shot.tag)}</text>
    <rect x="38" y="37" width="1204" height="646" rx="25" fill="none" stroke="#37554c"/>
    <rect x="695" y="113" width="501" height="474" rx="19" fill="${panel}"/>
    ${dots}
    ${rule(83, 111, 646, 111, '#37554c')}
    ${text(project.title.toUpperCase(), 83, 90, 16, muted, 700, 'letter-spacing="2"')}
    <g opacity="${clamp((time - 0.05) * 4)}">${text(shot.tag, 83, 219, 19, shot.accent, 700, 'letter-spacing="2.5"')}</g>
    <g transform="translate(78 320) scale(${(0.70 + 0.30 * easeOutBack((time - 0.02) / 0.5)).toFixed(3)})" opacity="${clamp(backOne)}"><text x="0" y="0" font-size="${titleSizes[0]}" font-weight="700">${wordTspans(shot.title[0], time, 0.10, 0.21, paper, shot.accent)}</text></g>
    <g transform="translate(78 409) scale(${(0.70 + 0.30 * easeOutBack((time - 0.20) / 0.5)).toFixed(3)})" opacity="${clamp(backTwo)}"><text x="0" y="0" font-size="${titleSizes[1]}" font-weight="700">${wordTspans(shot.title[1], time, 0.34, 0.21, shot.accent, paper)}</text></g>
    <g opacity="${note}">${rule(85, 460, 85 + 79 * note, 460, shot.accent, 3)}<text x="83" y="511" font-size="21" fill="${paper}">${wordTspans(shot.caption, time, 1.7, 0.13, paper, shot.accent)}</text></g>
    ${illustration(shot.visual, time, shot.accent, progress)}
    ${livingLayer(shot.visual, time, shot.accent, progress)}
    ${rule(695, 588, marker, 588, shot.accent, 3)}
    ${ellipse(marker, 588, 4, 4, shot.accent)}
    ${text(`${sceneNumber} / ${String(project.scenes.length).padStart(2, '0')}`, 83, 639, 17, muted, 700, 'letter-spacing="2"')}
    ${text('SAJAGAT MUSE ANIMATOR', 1195, 639, 15, muted, 400, 'text-anchor="end" letter-spacing="2"')}
    <rect width="1280" height="720" fill="#000000" opacity="${fade.toFixed(3)}"/>
    </g>
  </svg>`;
}
