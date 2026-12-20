import { Resvg } from '@resvg/resvg-js';
import { createHash } from 'node:crypto';
import { readFile, realpath, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';

export async function loadPhotoAssets(projectPath, scenes) {
  const assets = new Map();
  const names = new Set(scenes.filter((shot) => (shot.visual === 'photo' || shot.visual === 'style') && shot.photo !== undefined).map((shot) => shot.photo));
  if (!names.size) return assets;
  const media = await realpath(join(dirname(projectPath), 'media'));
  for (const name of names) {
    if (!/^[a-z0-9][a-z0-9_-]{0,63}\.png$/i.test(name)) {
      throw new Error('Foto harus memakai nama PNG sederhana di folder media proyek.');
    }
    const path = await realpath(join(media, name));
    const metadata = await stat(path);
    if (dirname(path) !== media || !metadata.isFile() || metadata.size > 8_000_000) {
      throw new Error(`Periksa lokasi atau ukuran foto: ${name}`);
    }
    const bytes = await readFile(path);
    if (bytes.length < 33 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a'
      || bytes.toString('ascii', 12, 16) !== 'IHDR' || ![4, 6].includes(bytes[25])) {
      throw new Error(`Foto harus berupa PNG dengan kanal alpha: ${name}`);
    }
    const width = bytes.readUInt32BE(16);
    const height = bytes.readUInt32BE(20);
    if (!width || !height || width > 1600 || height > 1600) {
      throw new Error(`Batasi dimensi cutout hingga 1600 piksel per sisi: ${name}`);
    }
    const uri = `data:image/png;base64,${bytes.toString('base64')}`;
    const proof = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">
      <image x="0" y="0" width="64" height="64" preserveAspectRatio="none" href="${uri}"/></svg>`).render().pixels;
    let opaque = 0;
    let transparent = 0;
    for (let channel = 3; channel < proof.length; channel += 4) {
      if (proof[channel] < 12) transparent += 1;
      if (proof[channel] > 243) opaque += 1;
    }
    if (transparent < 60 || opaque < 60) throw new Error(`Kanal alpha tidak membentuk cutout: ${name}`);
    assets.set(name, {
      width, height, uri,
      digest: createHash('sha256').update(bytes).digest('hex'),
    });
  }
  return assets;
}
