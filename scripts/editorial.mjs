// Editorial compositions share lighting, but each has its own geometry and motion.
export const editorialLooks = {
  gilded: { base: '#100e19', ink: '#fff0d9', shade: '#292035', rim: '#d9a765', light: '#ffe1a3' },
  porcelain: { base: '#f3e6db', ink: '#2e202d', shade: '#ddc4bd', rim: '#805575', light: '#fff6e9' },
  prism: { base: '#0b1731', ink: '#eff9ff', shade: '#162e54', rim: '#80aef7', light: '#d4f3ff' },
};

const fmt = value => Number(value.toFixed(3));
const clamp = value => Math.min(1, Math.max(0, value));
const ease = value => 1 - (1 - clamp(value)) ** 3;
const wave = value => Math.sin(value * Math.PI * 2);
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const series = (count, draw) => Array.from({ length: count }, (_, index) => draw(index)).join('');
const group = (transform, content) => `<g transform="${transform}">${content}</g>`;
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const circle = (x, y, r, fill, extra = '') => `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="${fmt(r)}" fill="${fill}" ${extra}/>`;
const ellipse = (x, y, rx, ry, fill, extra = '') =>
  `<ellipse cx="${fmt(x)}" cy="${fmt(y)}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;

function lighting(look, accent, x, y, w, h) {
  return `<defs>
    <linearGradient id="surface" x2=".8" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="${look.base}"/><stop offset="1" stop-color="${look.shade}"/>
    </linearGradient>
    <radialGradient id="halo" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1"
      gradientTransform="translate(${x} ${y}) scale(${w * .54} ${h * .59})">
      <stop stop-color="${accent}" stop-opacity=".33"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="metal" x2="1" y2=".9" gradientUnits="objectBoundingBox">
      <stop stop-color="${look.rim}"/><stop offset=".24" stop-color="${accent}"/>
      <stop offset=".45" stop-color="${look.light}"/><stop offset=".57" stop-color="${look.rim}"/>
      <stop offset=".81" stop-color="${accent}"/><stop offset="1" stop-color="${look.light}"/>
    </linearGradient>
    <radialGradient id="pearl" cx=".28" cy=".23" r=".85">
      <stop stop-color="${look.light}"/><stop offset=".4" stop-color="${accent}"/><stop offset="1" stop-color="${look.rim}"/>
    </radialGradient>
    <linearGradient id="glass" x1="0" y1=".9" x2="1" y2="0" gradientUnits="objectBoundingBox">
      <stop stop-color="${look.rim}" stop-opacity=".2"/><stop offset=".55" stop-color="${accent}" stop-opacity=".72"/>
      <stop offset="1" stop-color="${look.light}" stop-opacity=".85"/>
    </linearGradient>
    <radialGradient id="shadow"><stop stop-color="#130b1a" stop-opacity=".45"/>
      <stop offset="1" stop-color="#130b1a" stop-opacity="0"/></radialGradient>
    </defs>`;
}

function ribbon(time) {
  const tilt = fmt(wave(time * .12) * 17 - 14);
  return group(`rotate(${tilt})`, series(3, layer => {
    const sway = fmt(wave(time * .17 + layer * .2) * 26);
    return group(`rotate(${layer * 53}) translate(0 ${layer * 25})`,
      path(`M-213 96C-179 -72 -135 ${-208 + sway} 16 -178S239 -63 171 106
        C140 180 53 191 -63 142C25 163 105 132 128 82
        C171 -38 115 -118 15 -131S-125 -93 -213 96Z`, 'url(#metal)',
      `opacity="${[.72,.87,.99][layer]}" stroke="#ffedc4" stroke-width=".9"`));
  }));
}

function porcelain(time) {
  const angle = fmt(time * 14);
  return group('rotate(-19)', series(4, index => {
    const swing = wave(time * .11 + index * .22);
    return ellipse(0, index * 19 - 20, 199 - index * 10, 76 + index * 15, 'none',
      `stroke="url(#metal)" stroke-width="${index === 2 ? 10 : 3}" transform="rotate(${fmt(swing * 33)})"`);
  }) + group(`rotate(${angle})`, circle(160, 12, 26, 'url(#pearl)') + circle(-129, -76, 11, 'url(#pearl)'))
    + circle(0, -22, 102, 'url(#pearl)'));
}

function prism(time) {
  return series(4, index => {
    const dx = fmt((index - 1.5) * 70 + 15 * wave(time * .14 + index * .16));
    const angle = fmt(-19 + index * 13 + 13 * wave(time * .1 + index * .19));
    return group(`translate(${dx} 0) rotate(${angle})`,
      path('M0-208L101-61 72 139 0 213 -83 119 -88-64Z', 'url(#glass)', 'stroke="url(#metal)" stroke-width="2"')
      + path('M0-208L19-56 72 139 0 213 19-56 -83 119Z', '#eaf8ff', 'opacity=".16"'));
  });
}

const sculpture = { gilded: ribbon, porcelain, prism };

function headline(shot, look, layout, time, accent) {
  const { x, titleY, column, portrait, alternate } = layout;
  const anchor = alternate ? 'end' : 'start';
  const first = portrait ? 76 : 86;
  const lineSpacing = portrait ? 75 : 87;
  const title = shot.title.map((line, index) => {
    const lead = ease((time - .14 - index * .16) / .9);
    const size = Math.min(first, column / Math.max(1, Array.from(line).length * .79));
    return `<text x="${x}" y="${fmt(titleY + index * lineSpacing + (1 - lead) * 16)}"
      fill="${look.ink}" text-anchor="${anchor}" font-family="DejaVu Serif" font-size="${fmt(size)}"
      opacity="${fmt(lead)}">${escape(line)}</text>`;
  }).join('');
  const caption = shot.caption.match(/\S+(?:\s+|$)/g).reduce((lines, word) => {
    const last = lines.at(-1);
    if (last && (last + word).length > (portrait ? 42 : 37)) lines.push(word);
    else lines[lines.length - 1] += word;
    return lines;
  }, ['']);
  const bottom = portrait ? 1068 : 501;
  const rule = ease((time - .24) / .8) * 68;
  const tag = shot.tag.toLocaleUpperCase('id');
  return `<g text-anchor="${anchor}">
    <text x="${x}" y="${portrait ? 141 : 184}" fill="${look.ink}" font-size="18"
      letter-spacing="2">${escape(tag)}</text>
    ${path(`M${x} ${portrait ? 159 : 207}h${alternate ? -fmt(rule) : fmt(rule)}`, 'none', `stroke="${accent}" stroke-width="2"`)}
    ${title}
    ${caption.map((line, index) => `<text x="${x}" y="${bottom + index * 34}" fill="${look.ink}"
      font-size="${fmt(Math.min(24, column / (line.trim().length * .65)))}" opacity="${fmt(ease((time - .37) / .72))}">${escape(line.trim())}</text>`).join('')}
    </g>`;
}

function artLayer(shot, look, portrait, t, photo) {
  const float = fmt(wave(t * .18) * 10);
  if (!photo) return sculpture[shot.style](t);
  const scale = Math.min((portrait ? 442 : 478) / photo.width, (portrait ? 526 : 460) / photo.height);
  const w = fmt(photo.width * scale);
  const h = fmt(photo.height * scale);
  return `<g opacity=".42">${group('scale(1.13)', sculpture[shot.style](t))}</g>
    ${ellipse(0, h / 2 + 22, 155, 24, 'url(#shadow)')}
    ${group(`translate(0 ${float}) rotate(${fmt(wave(t * .14) * 2.8)})`,
      `<image x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" href="${photo.uri}"/>`)}`;
}

export function editorialFrame(shot, index, time, width, height, photo, entrance) {
  const look = editorialLooks[shot.style];
  const portrait = height > width;
  const w = portrait ? 720 : 1280;
  const h = portrait ? 1280 : 720;
  const alternate = !portrait && shot.composition === 'reverse';
  const x = portrait ? 360 : alternate ? 349 : 932;
  const y = portrait ? 677 : 361;
  const progress = ease(time / 1.35);
  const artwork = group(`translate(${x} ${fmt(y + (1 - progress) * 25)}) scale(${fmt(.86 + progress * .15)})`,
    ellipse(0, 210, 243, 70, 'url(#shadow)')
    + ellipse(0, 0, 256, 243, 'none', `stroke="${look.ink}" stroke-opacity=".2"`)
    + ellipse(0, 0, 277, 260, 'none', `stroke="${look.ink}" stroke-opacity=".13" stroke-dasharray="2 9"`)
    + artLayer(shot, look, portrait, time, photo)
    + series(7, step => {
      const angle = step * Math.PI * 2 / 7 + time * .17;
      return circle(Math.cos(angle) * 273, Math.sin(angle) * 254, step % 3 === 0 ? 3 : 1.6, look.ink,
        `opacity="${fmt(.35 + .28 * wave(angle + index))}"`);
    }));
  const margin = portrait ? 48 : 69;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
    viewBox="0 0 ${w} ${h}" font-family="DejaVu Sans">
    ${lighting(look, shot.accent, x, y, w, h)}
    <rect width="${w}" height="${h}" fill="url(#surface)"/>
    <rect width="${w}" height="${h}" fill="url(#halo)"/>
    ${path(`M${margin} ${portrait ? 96 : 89}H${w-margin}M${margin} ${h - (portrait ? 147 : 84)}H${w-margin}`,
      'none', `stroke="${look.ink}" stroke-opacity=".23"`)}
    ${artwork}
    ${headline(shot, look, { x: alternate ? w - margin : margin, column: portrait ? 616 : 518,
      titleY: portrait ? 252 : 327, portrait, alternate }, time, shot.accent)}
    ${entrance(shot.transition ?? 'cut', time, w, h, [look.base, look.ink, shot.accent, look.rim])}
  </svg>`;
}
