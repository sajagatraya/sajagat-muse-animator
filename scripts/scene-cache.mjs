import { createHash, randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { link, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { spawn } from 'node:child_process';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { Resvg } from '@resvg/resvg-js';
import { frameSvg } from './visual.mjs';

async function encodeScene(file, project, shot, index, settings) {
  const { preset, motionFps, ffmpeg, font, assets } = settings;
  const asset = assets.get(shot.photo);
  const { width, height, fps, encoder, crf = 19, rec709 } = preset;
  function* frames() {
    for (let n = 0; n < project.slots * motionFps; n += 1) {
      yield new Resvg(frameSvg(project, shot, index, n / motionFps, width, height, asset),
        { font }).render().pixels;
    }
  }
  const filters = [`fps=${fps}`, 'setsar=1'];
  const colorSettings = [];
  if (rec709) {
    filters.splice(1, 0, 'scale=out_color_matrix=bt709:out_range=tv');
    colorSettings.push('-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv');
  }
  const child = spawn('ffmpeg', [...ffmpeg, '-f', 'rawvideo', '-pix_fmt', 'rgba',
    '-video_size', `${width}x${height}`, '-framerate', String(motionFps), '-i', 'pipe:0',
    '-vf', filters.join(','), '-pix_fmt', 'yuv420p', '-c:v', 'libx264',
    '-threads:v', '1', '-preset', encoder, '-crf', String(crf),
    ...colorSettings, file],
  { stdio: ['pipe', 'ignore', 'inherit'] });
  const done = new Promise((accept, reject) => {
    child.once('error', reject);
    child.once('close', (code) => {
      if (code === 0) accept();
      else reject(new Error(`Encode adegan ${index + 1} gagal: ${code}`));
    });
  });
  try {
    await Promise.all([pipeline(Readable.from(frames(), { objectMode: false }), child.stdin), done]);
  } catch (error) {
    child.kill();
    await done.catch(() => {});
    throw error;
  }
}

export async function prepareScenes(project, scenes, scratch, settings) {
  const { root, preset, motionFps, command, useCache } = settings;
  const engine = createHash('sha256');
  const inputs = ['scripts/scene-cache.mjs', 'scripts/visual.mjs', 'scripts/motion.mjs', 'scripts/photo-motion.mjs', 'scripts/photo-assets.mjs', 'scripts/styles.mjs', 'scripts/editorial.mjs', 'package-lock.json'];
  const ffmpegVersion = command('ffmpeg', ['-version']);
  engine.update(ffmpegVersion);
  for (const file of [...inputs.map((name) => join(root, name)), ...settings.font.fontFiles]) {
    engine.update(await readFile(file));
  }
  const engineId = engine.digest('hex');
  const cache = join(root, '.cache', 'scenes-v2');
  if (useCache) await mkdir(cache, { recursive: true, mode: 0o700 });
  let reused = 0;
  const list = [];
  for (const [index, shot] of scenes.entries()) {
    // The old layout uses title and total count. Audio and other scenes are independent.
    const visibleProject = { title: project.title, slots: project.slots,
      bpm: project.bpm, scenes: { length: project.scenes.length } };
    const visual = { ...shot };
    delete visual.voice;
    delete visual.voiceEn;
    const key = createHash('sha256')
      .update(JSON.stringify([engineId, preset, motionFps, visibleProject, visual, index, settings.assets.get(shot.photo)?.digest])).digest('hex');
    const local = join(scratch, `segment-${index}.mp4`);
    const cached = join(cache, `${key}.mp4`);
    if (useCache && existsSync(cached)) {
      await link(cached, local).catch((error) => {
        if (error.code !== 'EXDEV') throw error;
        return readFile(cached).then((bytes) => writeFile(local, bytes, { flag: 'wx' }));
      });
      reused += 1;
      console.log(`Adegan ${index + 1}/${scenes.length}: cache`);
    } else {
      await encodeScene(local, visibleProject, shot, index, settings);
      if (useCache) {
        const temporary = join(dirname(cached), `.${randomUUID()}.part`);
        try {
          try {
            await link(local, temporary);
          } catch (error) {
            if (error.code !== 'EXDEV') throw error;
            await writeFile(temporary, await readFile(local), { flag: 'wx' });
          }
          try {
            await link(temporary, cached);
          } catch (error) {
            if (error.code !== 'EEXIST') throw error;
          }
        } finally {
          await rm(temporary, { force: true });
        }
      }
      console.log(`Adegan ${index + 1}/${scenes.length}: render`);
    }
    list.push(`file 'segment-${index}.mp4'`);
  }
  const concat = join(scratch, 'segments.txt');
  await writeFile(concat, list.join('\n') + '\n');
  return { concat, reused, files: scenes.map((_, index) => `segment-${index}.mp4`) };
}
