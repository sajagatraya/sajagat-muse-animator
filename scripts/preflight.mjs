import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

function checkCommand(bin, args) {
  const result = spawnSync(bin, args, { encoding: 'utf8' });
  if (result.error || result.status !== 0) {
    throw new Error(`Periksa ${bin}: ${result.error?.message ?? result.stderr.trim()}`);
  }
  return result.stdout;
}

function checkFeature(list, name) {
  if (!new RegExp(`\\s${name}\\s`).test(list)) {
    throw new Error(`FFmpeg tidak menyediakan fitur ${name}.`);
  }
}

try {
  if (Number(process.versions.node.split('.')[0]) < 22) throw new Error('Perlu Node.js 22 atau lebih baru.');
  const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'));
  for (const [name, dep] of Object.entries(lock.packages)) {
    if (!name) continue;
    const url = new URL(dep.resolved);
    if (url.origin !== 'https://registry.npmjs.org' || url.username || url.password ||
        url.search || url.hash || !url.pathname.endsWith('.tgz') ||
        !/^sha512-[A-Za-z0-9+/=]+$/.test(dep.integrity)) {
      throw new Error(`Sumber atau integritas dependency tidak cocok: ${name}`);
    }
  }
  const encoders = checkCommand('ffmpeg', ['-hide_banner', '-encoders']);
  const filters = checkCommand('ffmpeg', ['-hide_banner', '-filters']);
  for (const name of ['libx264', 'aac']) checkFeature(encoders, name);
  for (const name of ['loudnorm', 'sidechaincompress', 'alimiter', 'scale']) checkFeature(filters, name);
  checkCommand('ffprobe', ['-version']);
  checkCommand('python3', ['--version']);
  if (process.argv.includes('--ready')) {
    const { Resvg } = await import('@resvg/resvg-js');
    await import('espeak-ng');
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"><rect width="2" height="2" fill="red"/></svg>';
    if (new Resvg(svg).render().pixels.length !== 16) throw new Error('Uji raster SVG gagal.');
    console.log('Runtime, lockfile, dan dependensi siap. Lanjutkan render smoke.');
  } else {
    console.log('Runtime dan sumber dependency OK. Lihat PASANG.md untuk npm dan uji lanjutan.');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
