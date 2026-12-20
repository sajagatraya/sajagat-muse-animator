// Apply a geometry-only matte to the user's original pixels. No inference.
import { readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { Resvg } from '@resvg/resvg-js';

const [source, matte, output] = process.argv.slice(2);
if (!source || !matte || !output || !/\.png$/i.test(output)) {
  throw new Error('Pakai: node scripts/cutout.mjs sumber.webp matte.json hasil.png');
}
const { crop, path } = JSON.parse(await readFile(matte, 'utf8'));
if (!Array.isArray(crop) || crop.length !== 4 || !crop.every(Number.isSafeInteger)
  || crop.some((value) => value < 0 || value > 4096) || crop[2] === 0 || crop[3] === 0
  || typeof path !== 'string' || path.length > 20000
  || !/^[Mm][MmZzLlHhVvCcSsQqTtAa0-9eE+.,\- \t\r\n]+$/.test(path)) {
  throw new Error('Crop atau path matte tidak valid.');
}
const converted = spawnSync('ffmpeg', ['-nostdin', '-v', 'error', '-protocol_whitelist', 'file',
  '-i', source, '-frames:v', '1', '-threads:v', '1', '-f', 'image2pipe', '-vcodec', 'png', 'pipe:1'],
{ maxBuffer: 32 * 1024 * 1024 });
if (converted.status !== 0 || !converted.stdout?.length) {
  throw new Error(converted.error?.message ?? converted.stderr?.toString() ?? 'Gagal membaca sumber.');
}
const image = converted.stdout;
const [x, y, w, h] = crop;
const max = 1080;
const ratio = Math.min(1, max / Math.max(w, h));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w * ratio)}" height="${Math.round(h * ratio)}" viewBox="${x} ${y} ${w} ${h}">
  <defs><clipPath id="matte"><path d="${path}"/></clipPath></defs>
  <image x="0" y="0" width="${image.readUInt32BE(16)}" height="${image.readUInt32BE(20)}"
    clip-path="url(#matte)" href="data:image/png;base64,${image.toString('base64')}"/>
</svg>`;
await writeFile(output, new Resvg(svg).render().asPng(), { flag: 'wx' });
