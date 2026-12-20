// Full-bleed compositions with user-supplied raster cutouts and hand-drawn accents.
const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (n) => 1 - (1 - clamp(n)) ** 3;
const num = (n) => Number(n.toFixed(2));
const xml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const circle = (x, y, r, color, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${extra}/>`;
const path = (d, color, width = 5, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const glyph = (value, x, y, s, fill, anchor = 'start', extra = '') =>
  `<text x="${x}" y="${y}" font-weight="700" font-size="${s}" text-anchor="${anchor}" fill="${fill}" ${extra}>${xml(value)}</text>`;

const themes = {
  product: { base: '#ffd048', edge: '#ff9951', light: '#fff5ac', second: '#ff8e52', ink: '#481c14',
    streak: '#265c30', contrast: '#fff8cf', halo: '#fff6af' },
  portrait: { base: '#258cf2', edge: '#405bdf', light: '#b6e7ff', second: '#60c7fb', ink: '#102d68',
    streak: '#fff0ad', contrast: '#edf9ff', halo: '#87d9ff' },
};

function bursts(w, h, t, theme) {
  return Array.from({ length: 21 }, (_, i) => {
    const a = i * 2.39996;
    const x = w * (0.49 + 0.58 * Math.cos(a)) + Math.sin(t * 0.8 + i) * 28;
    const y = h * (0.48 + 0.57 * Math.sin(a));
    const r = 4 + i % 5;
    return circle(num(x), num(y), r, i % 3 ? theme.light : theme.ink, 'opacity="0.38"');
  }).join('');
}

function scenography(w, h, t, look) {
  const sweep = Math.sin(t * 1.3) * 22;
  return `<defs>
    <linearGradient id="paint" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="${look.light}"/><stop offset=".45" stop-color="${look.base}"/><stop offset="1" stop-color="${look.edge}"/>
    </linearGradient>
    <pattern id="print" width="19" height="19" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.7" fill="${look.ink}" opacity=".15"/>
    </pattern></defs>
    <rect width="${w}" height="${h}" fill="url(#paint)"/>
    <path d="M0 ${h * .75 + sweep} Q${w * .52} ${h * .47} ${w} ${h * .53 + sweep} V${h} H0Z" fill="${look.second}" opacity=".47"/>
    <path d="M0 0 H${w} V${h * .16} Q${w * .41} ${h * .29 + sweep} 0 ${h * .5}Z" fill="${look.light}" opacity=".34"/>
    <rect width="${w}" height="${h}" fill="url(#print)" opacity=".46"/>
    ${bursts(w, h, t, look)}`;
}

function star(x, y, r, fill, turn = 0) {
  return `<g transform="translate(${num(x)} ${num(y)}) rotate(${num(turn)}) scale(${num(r / 30)})">
    <path d="M0-30 Q4-4 30 0 Q4 4 0 30 Q-4 4-30 0 Q-4-4 0-30Z" fill="${fill}"/>
  </g>`;
}

function leaf(x, y, rotation, scale, color, show) {
  return `<g transform="translate(${num(x)} ${num(y)}) rotate(${num(rotation)}) scale(${num(scale)})" opacity="${show}">
    <path d="M0 0 Q13-51 74-53 Q72-2 0 0Z" fill="${color}"/>
    ${path('M4 -3 Q31 -22 67 -47', '#f9f5a8', 3)}
  </g>`;
}

function strokes(t, x, y, spacing, look, isProduct) {
  const reveal = ease((t - .12) / .95);
  const swing = Math.sin(t * 2.7) * 13;
  const dash = (d, length, color, width) => path(d, color, width,
    `stroke-dasharray="${length} ${length}" stroke-dashoffset="${num(length * (1 - reveal))}"`);
  const fill = isProduct ? look.streak : look.contrast;
  return `<g transform="translate(${num(x)} ${num(y)}) scale(${spacing})">
    ${dash('M-208 43 C-250 -39 -66 -199 105 -174 C201 -156 259 -99 215 -24', 650, look.contrast, 8)}
    ${dash('M-230 149 C-185 186 -83 192 -17 166 M139 124 Q194 115 232 77', 275, fill, 7)}
    ${dash('M-205 -85 L-252 -115 M-201 -117 L-226 -162 M194 46 L255 34 M202 72 L247 85', 236, fill, 7)}
    ${star(-178, -164 + swing, 23 + reveal * 9, look.contrast, t * 34)}
    ${star(228, -116 - swing, 22, fill, t * 23)}
    ${star(-225, 98 - swing, 15, fill, -t * 28)}
    ${star(173, 179 + swing, 31, look.contrast, -t * 24)}
    ${isProduct
      ? leaf(-185, 115 + swing, -185 + swing, .62 + .24 * reveal, fill, reveal)
        + leaf(148, -85 - swing, 8 + swing, 1.01, fill, reveal)
      : dash('M-266 14 Q-245 -9 -218 10 M188 -77 L205 -95 L218 -81 L240 -108', 161, look.streak, 6)}
  </g>`;
}

function typography(shot, w, h, tall, t, theme, isProduct) {
  const left = tall ? 64 : 80;
  const markY = tall ? 97 : 119;
  const lineY = tall ? 190 : 300;
  const titleLimit = tall ? 590 : 535;
  const open = ease((t - 0.05) / 0.53);
  const color = theme.ink;
  const titleLines = shot.title.map((line, i) => {
    const visible = ease((t - i * .12) / .52);
    const size = Math.min(tall ? 80 : 96, titleLimit / Math.max(1, line.length * .72));
    return `<g opacity="${num(visible)}">${glyph(line, left, num(lineY + i * (tall ? 80 : 96) + 24 * (1 - visible)),
      num(size), i ? (isProduct ? '#862a22' : '#12337c') : color)}</g>`;
  }).join('');
  const end = shot.photoShot === 'signature';
  const captionY = tall ? (isProduct ? h - 132 : h - 168) : h - 146;
  const caption = shot.photoShot === 'hero' || (end && isProduct);
  return `${glyph(shot.tag, left, markY, tall ? 20 : 24, color, 'start', 'letter-spacing="3"')}
    ${path(`M${left} ${markY + 19}h${num(56 * open)}`, color, 4)}
    ${titleLines}
    ${caption ? `<g opacity="${num(ease((t - .45) / .8))}">
      ${tall && !isProduct ? `<rect x="${left - 14}" y="${captionY - 33}" width="${Math.min(550, shot.caption.length * 15 + 32)}" height="49" rx="11" fill="${theme.contrast}"/>` : ''}
      ${glyph(shot.caption, left, captionY, tall ? 23 : 26, color)}
    </g>` : ''}`;
}

export function photoFrame(project, shot, time, width, height, photo) {
  const tall = height > width;
  const w = tall ? 720 : 1280;
  const h = tall ? 1280 : 720;
  const product = shot.photoStyle === 'product';
  const theme = themes[shot.photoStyle];
  const detail = shot.photoShot === 'detail';
  const signature = shot.photoShot === 'signature';
  const enter = ease(time / .67);
  const life = Math.sin(time * 2.2);
  const drift = Math.sin(time * 1.25);
  const cx = tall ? (product ? 392 : 361) : (product ? 899 : 988);
  const cy = tall ? (product ? 681 : (detail ? 1079 : signature ? 875 : 1032)) : (product ? 355 : signature ? 490 : 742);
  const artHeight = product
    ? (tall ? (detail ? 742 : 676) : (detail ? 589 : 529))
    : (tall ? (detail ? 1540 : signature ? 1276 : 1480) : (detail ? 1280 : signature ? 785 : 1195));
  const artWidth = artHeight * photo.width / photo.height;
  const sway = detail && product ? -10 + life * 3 : (product ? 1 + life * 4 : life * .78);
  const y = cy + (1 - enter) * (product ? 105 : 85) + drift * 14;
  const x = cx + (1 - enter) * 25 + life * 12;
  const pulse = .88 + .12 * enter + Math.sin(time * 1.45) * .022;
  const orbitScale = tall ? 1.03 : 1.07;
  const effectsY = product ? cy : (tall ? 571 : 356);
  const effectsX = product ? cx : cx - 17;
  const front = revealFront(time, x, product ? y : effectsY, product, theme);
  const knockout = product || signature ? '' : `<path d="M0 ${h * .96} Q${w * .58} ${h * .99} ${w} ${h * .92} V${h}H0Z" fill="${theme.base}" opacity=".55"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${w} ${h}" font-family="DejaVu Sans">
    ${scenography(w, h, time, theme)}
    ${circle(effectsX + 18, effectsY - 31, tall ? 275 : 285, theme.halo, 'opacity=".59"')}
    ${strokes(time, effectsX, effectsY, orbitScale, theme, product)}
    ${product ? `<ellipse cx="${num(x + 16)}" cy="${num(cy + artHeight * .50 + 9)}" rx="${num(105 * pulse)}" ry="19" fill="${theme.ink}" opacity=".16"/>` : ''}
    <g transform="translate(${num(x)} ${num(y)}) rotate(${num(sway)}) scale(${num(pulse)})">
      <image x="${num(-artWidth / 2)}" y="${num(-artHeight / 2)}" width="${num(artWidth)}" height="${artHeight}" href="${photo.uri}"/>
    </g>
    ${front}
    ${knockout}
    ${typography(shot, w, h, tall, time, theme, product)}
  </svg>`;
}

function revealFront(t, x, y, product, theme) {
  const phase = ease((t - .55) / 1.1);
  const r = Math.sin(t * 2) * 22;
  return `<g opacity="${num(phase)}">
    ${star(x + (product ? 132 : 196), y - 124 + r, 21, theme.contrast, t * 27)}
    ${star(x - (product ? 126 : 177), y + 153 - r, 17, theme.contrast, -t * 31)}
    ${product ? leaf(x + 84, y + 184 + r, -25 + r / 4, .55, theme.streak, 1) : ''}
  </g>`;
}
