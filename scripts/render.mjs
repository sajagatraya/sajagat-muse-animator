import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { Resvg } from '@resvg/resvg-js';
import { synthesizeIndonesian } from './voice.mjs';
import { frameSvg, visualNames } from './visual.mjs';
import { motionNames, validArt } from './motion.mjs';
import { loadPhotoAssets } from './photo-assets.mjs';
import { styleNames, transitions } from './styles.mjs';
import { prepareScenes } from './scene-cache.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const started = performance.now();
const { values: options } = parseArgs({
  options: {
    project: { type: 'string', default: join(root, 'projects/kopi.json') },
    out: { type: 'string', default: 'output' },
    preset: { type: 'string', default: 'preview' },
    voice: { type: 'string', default: 'human' },
    ratio: { type: 'string', default: 'landscape' },
    'motion-fps': { type: 'string' },
    'no-cache': { type: 'boolean', default: false },
    music: { type: 'string' },
    'voice-dir': { type: 'string' },
    'piper-bin': { type: 'string' },
    'piper-model': { type: 'string' },
  },
});
const presets = {
  smoke: { width: 640, height: 360, fps: 15, count: 1, encoder: 'ultrafast' },
  preview: { width: 640, height: 360, fps: 24, encoder: 'veryfast' },
  full: { width: 1920, height: 1080, fps: 24, encoder: 'fast', crf: 16, rec709: true },
  master: { width: 1280, height: 720, fps: 24, encoder: 'veryfast' },
};
const base = Object.hasOwn(presets, options.preset) ? presets[options.preset] : null;
const preset = base && (options.ratio === 'portrait'
  ? { ...base, width: base.height, height: base.width } : base);
const motionFps = options['motion-fps'] === undefined ? preset?.fps : Number(options['motion-fps']);
const ffmpeg = ['-nostdin', '-hide_banner', '-loglevel', 'error', '-filter_threads', '1',
  '-filter_complex_threads', '1', '-y'];

function command(binary, args) {
  const result = spawnSync(binary, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${binary} failed: ${result.stderr.trim() || result.status}`);
  return result.stdout.trim();
}

function duration(path) {
  return Number(command('ffprobe', ['-v', 'error', '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1', path]));
}

function timestamp(seconds) {
  const ms = Math.round(seconds * 1000);
  const pad = (value, width = 2) => String(value).padStart(width, '0');
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)},${pad(ms % 1000, 3)}`;
}

function validate(project) {
  if (!preset || !['landscape', 'portrait'].includes(options.ratio) ||
      ![12, preset.fps].includes(motionFps) || preset.fps % motionFps !== 0 ||
      !['id', 'natural', 'human', 'wav', 'piper', 'flite', 'none'].includes(options.voice)) {
    throw new Error('Periksa preset smoke|preview|master|full, rasio landscape|portrait, motion-fps 12|24, dan sumber suara. Preset smoke memakai 15 fps.');
  }
  if (!Number.isInteger(project.slots) || project.slots < 5 || project.slots > 30 ||
      !Array.isArray(project.scenes) || !project.scenes.length || project.scenes.length > 30 ||
      typeof project.title !== 'string' || project.title.length > 44) {
    throw new Error('Proyek harus punya judul, slot detik 5–30, dan 1–30 adegan.');
  }
  if (project.bpm !== undefined && (!Number.isFinite(project.bpm) || project.bpm < 45 || project.bpm > 180)) {
    throw new Error('BPM harus bernilai numerik 45–180.');
  }
  if (project.audioStyle !== undefined && !['calm','punch','pulse','soft'].includes(project.audioStyle)) {
    throw new Error('audioStyle harus calm, punch, pulse, atau soft.');
  }
  for (const [index, shot] of project.scenes.entries()) {
    if (!shot || !visualNames.includes(shot.visual) || !validArt(shot.art) ||
        (shot.art !== undefined && !motionNames.includes(shot.visual)) || !/^#[a-f0-9]{6}$/i.test(shot.accent) ||
        !Array.isArray(shot.title) || shot.title.length !== 2 ||
        shot.title.some((line) => typeof line !== 'string' || !line.trim() || line.length > 26) ||
        ['tag', 'caption'].some((key) => typeof shot[key] !== 'string' || !shot[key].trim()) ||
        (options.voice !== 'none' && (typeof shot.voice !== 'string' || !shot.voice.trim())) ||
        shot.tag.length > 32 || shot.caption.length > 57 ||
        (options.voice === 'flite' && (typeof shot.voiceEn !== 'string' || !shot.voiceEn.trim()))) {
      throw new Error(`Periksa teks, gambar, atau warna adegan ${index + 1}.`);
    }
    if (shot.visual === 'style' && (!styleNames.includes(shot.style) ||
        (shot.transition !== undefined && !transitions.includes(shot.transition)) ||
        (shot.photo !== undefined && typeof shot.photo !== 'string') ||
        (shot.composition !== undefined && !['standard', 'reverse'].includes(shot.composition)))) {
      throw new Error(`Periksa gaya, transisi atau nama PNG adegan ${index + 1}.`);
    }
    if (shot.visual === 'photo' && (typeof shot.photo !== 'string' ||
        !['product', 'portrait'].includes(shot.photoStyle) ||
        !['hero', 'detail', 'signature'].includes(shot.photoShot) ||
        shot.caption.length > 37)) {
      throw new Error(`Cek file, gaya, framing, dan caption foto (maks 37 karakter), adegan ${index + 1}.`);
    }
  }
  if (['natural', 'human', 'wav'].includes(options.voice) && !options['voice-dir']) throw new Error('Isi --voice-dir.');
  if (options.voice === 'piper' && !options['piper-model']) throw new Error('Isi --piper-model.');
}

async function prepareVoice(shot, index, scratch, slots) {
  const id = String(index + 1).padStart(2, '0');
  const line = options.voice === 'flite' ? shot.voiceEn : shot.voice;
  const raw = join(scratch, `voice-${id}.wav`);
  if (['natural', 'human', 'wav'].includes(options.voice)) {
    const recording = resolve(options['voice-dir'], `${id}.wav`);
    if (!existsSync(recording)) throw new Error(`Rekaman kurang: ${recording}`);
    command('ffmpeg', [...ffmpeg, '-protocol_whitelist', 'file', '-f', 'wav', '-i', recording, '-ac', '1', '-ar', '48000', raw]);
  } else if (options.voice === 'piper') {
    const bin = options['piper-bin'] ? resolve(options['piper-bin']) : 'piper';
    command(bin, ['-m', resolve(options['piper-model']), '-f', raw, '--', line]);
  } else if (options.voice === 'flite') {
    await writeFile(join(scratch, 'read.txt'), line);
    const voiceCommand = spawnSync('ffmpeg', [...ffmpeg, '-f', 'lavfi', '-i',
      'flite=textfile=read.txt:voice=slt', raw], { cwd: scratch, encoding: 'utf8' });
    if (voiceCommand.status !== 0) throw new Error(voiceCommand.error?.message ?? voiceCommand.stderr);
  } else {
    await synthesizeIndonesian(line, raw);
  }
  const length = duration(raw);
  if (!Number.isFinite(length) || length <= 0 || length > slots - 0.8) {
    throw new Error(`Narasi ${id}: ${length.toFixed(2)} detik. Batas ${slots - 0.8} detik. Ringkas naskah, rekam ulang, atau perpanjang slot.`);
  }
  const padded = join(scratch, `take-${id}.wav`);
  command('ffmpeg', [...ffmpeg, '-i', raw, '-af',
    'highpass=f=75,loudnorm=I=-19:LRA=7:TP=-2,adelay=350,apad', '-t', String(slots),
    '-ac', '1', '-ar', '48000', '-c:a', 'pcm_s16le', padded]);
  return { id, line, length };
}

const font = {
  loadSystemFonts: false,
  defaultFontFamily: 'DejaVu Sans',
  fontFiles: ['DejaVuSans.ttf', 'DejaVuSans-Bold.ttf', 'DejaVuSerif.ttf'].map((name) => join(root, 'assets', name)),
};

function subtitleCues(takes, slot) {
  return takes.flatMap(({ line, length }, index) => {
    const words = line.split(/\s+/);
    const pieces = [];
    let current = [];
    for (const word of words) {
      if (current.length && [...current, word].join(' ').length > 65) {
        pieces.push(current);
        current = [];
      }
      current.push(word);
    }
    pieces.push(current);
    let cursor = slot * index + 0.35;
    return pieces.map((piece) => {
      const end = cursor + length * piece.length / words.length;
      const joined = piece.join(' ');
      const pivot = piece.findIndex((_, i) => piece.slice(0, i + 1).join(' ').length > 34);
      const onScreen = pivot > 0 ? [piece.slice(0, pivot).join(' '), piece.slice(pivot).join(' ')].join('\n') : joined;
      const cue = `${timestamp(cursor)} --> ${timestamp(end)}\n${onScreen}`;
      cursor = end;
      return cue;
    });
  }).map((cue, index) => `${index + 1}\n${cue}\n`).join('\n');
}

async function main() {
  if (options.voice === 'id') {
    console.warn('PERINGATAN SUARA: --voice id adalah eSpeak DEMO (robotik), hanya untuk uji jalur/pacing. Hasil akhir WAJIB memakai --voice human (TTS natural agen / rekaman manusia) atau --voice piper. Lihat README bagian Suara.');
  }
  const project = JSON.parse(await readFile(options.project, 'utf8'));
  validate(project);
  const scenes = project.scenes.slice(0, preset.count ?? project.scenes.length);
  const assets = await loadPhotoAssets(resolve(options.project), scenes);
  const out = resolve(options.out);
  if (existsSync(out)) throw new Error(`Folder hasil sudah ada: ${out}. Pilih --out baru.`);
  const scratch = await mkdtemp(join(dirname(out), `.${basename(out)}-`));
  let delivered = false;
  try {
    const takes = [];
    const hasVoice = options.voice !== 'none';
    if (hasVoice) {
      for (const [index, shot] of scenes.entries()) takes.push(await prepareVoice(shot, index, scratch, project.slots));
      await writeFile(join(scratch, 'takes.txt'), takes.map(({ id }) => `file 'take-${id}.wav'`).join('\n') + '\n');
    }
    const time = project.slots * scenes.length;
    const speech = join(scratch, 'narration.wav');
    const score = join(scratch, 'score.wav');
    const mix = join(scratch, 'mix.wav');
    const normalize = 'loudnorm=I=-16:LRA=9:TP=-1.5';
    if (options.music) {
      command('ffmpeg', [...ffmpeg, '-protocol_whitelist', 'file', '-f', 'wav', '-i', resolve(options.music), '-af', 'apad',
        '-t', String(time), '-ac', '2', '-ar', '48000', score]);
    } else {
      command('python3', [join(root, 'scripts', 'score.py'), score, String(time),
        String(project.slots), String(project.bpm ?? (scenes.some((shot) => shot.visual === 'music') ? 96 : 80)),
        project.audioStyle ?? 'calm']);
    }
    if (hasVoice) {
      command('ffmpeg', [...ffmpeg, '-f', 'concat', '-safe', '1', '-i', join(scratch, 'takes.txt'), '-c:a', 'copy', speech]);
      command('ffmpeg', [...ffmpeg, '-i', speech, '-i', score, '-filter_complex',
        `[0:a]asplit=2[voice][sc];[1:a]aformat=channel_layouts=mono[track];[track][sc]sidechaincompress=threshold=0.025:ratio=6:attack=25:release=280[bed];[voice][bed]amix=inputs=2:normalize=0,alimiter=limit=0.88:level=0,${normalize}[mix]`,
        '-map', '[mix]', '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', mix]);
    } else {
      command('ffmpeg', [...ffmpeg, '-i', score, '-af', normalize,
        '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', mix]);
    }
    const cache = await prepareScenes(project, scenes, scratch, {
      root, preset, motionFps, ffmpeg, font, command, assets, useCache: !options['no-cache'],
    });
    const video = join(scratch, 'film.mp4');
    command('ffmpeg', [...ffmpeg, '-f', 'concat', '-safe', '1', '-i', cache.concat, '-i', mix,
      '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k',
      '-movflags', preset.rec709 ? '+faststart+write_colr' : '+faststart', video]);
    const probe = JSON.parse(command('ffprobe', ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', video]));
    const { width, height, fps } = preset;
    const picture = probe.streams.find((stream) => stream.codec_name === 'h264');
    const audio = probe.streams.find((stream) => stream.codec_name === 'aac');
    if (!picture || picture.width !== width || picture.height !== height ||
        picture.avg_frame_rate !== `${fps}/1` || Number(picture.nb_frames) !== time * fps ||
        (preset.rec709 && (picture.color_space !== 'bt709' || picture.color_range !== 'tv')) ||
        !audio || Math.abs(duration(video) - time) > 0.1) {
      throw new Error('Durasi, ukuran, frame rate, atau stream audio/video gagal verifikasi.');
    }
    command('ffmpeg', [...ffmpeg, '-xerror', '-threads', '1', '-i', video, '-f', 'null', '-']);
    if (hasVoice) await writeFile(join(scratch, 'captions.srt'), subtitleCues(takes, project.slots));
    const poster = frameSvg(project, scenes[0], 0, 3, width, height, assets.get(scenes[0].photo));
    await writeFile(join(scratch, 'poster.png'), new Resvg(poster, { font }).render().asPng());
    await writeFile(join(scratch, 'project.json'), JSON.stringify(project, null, 2) + '\n');
    const levels = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', '-loglevel', 'info',
      '-filter_threads', '1', '-i', video, '-vn', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'],
      { encoding: 'utf8' });
    if (levels.status !== 0) throw new Error(levels.error?.message ?? levels.stderr);
    const summary = levels.stderr?.match(/\{\s*"input_i"[\s\S]*?\}/);
    const audioMeasurement = summary && JSON.parse(summary[0]);
    if (!audioMeasurement || !Number.isFinite(Number(audioMeasurement.input_i))) {
      throw new Error('Laporan level audio kosong atau audio senyap.');
    }
    await writeFile(join(scratch, 'verification.json'), JSON.stringify({
      voiceSource: options.voice, preset: options.preset, ratio: options.ratio,
      motionFps, scenesRendered: scenes.length - cache.reused, scenesReused: cache.reused,
      musicSource: options.music ? 'local-file' : 'procedural',
      audioStyle: options.music ? null : project.audioStyle ?? 'calm',
      elapsedSeconds: Math.round((performance.now() - started) / 100) / 10,
      rendererPeakRssMiB: Math.round(process.resourceUsage().maxRSS / 1024),
      audioMeasurement,
      decode: 'pass', timings: takes.map(({ id, length }) => ({ id, seconds: length })),
      probe,
    }, null, 2) + '\n');
    for (const name of ['takes.txt', 'read.txt', 'segments.txt', ...cache.files,
      ...takes.flatMap(({ id }) => [`take-${id}.wav`, `voice-${id}.wav`])]) {
      await rm(join(scratch, name), { force: true });
    }
    if (existsSync(out)) throw new Error(`Folder hasil sudah dipakai oleh proses lain: ${out}`);
    await rename(scratch, out);
    delivered = true;
    console.log(`Selesai: ${join(out, 'film.mp4')}`);
  } finally {
    if (!delivered) await rm(scratch, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
