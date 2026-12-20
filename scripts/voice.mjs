import { writeFile } from 'node:fs/promises';
import ESpeakNg from 'espeak-ng';

export async function synthesizeIndonesian(text, output) {
  const report = [];
  const engine = await ESpeakNg({
    arguments: ['-b', '1', '-v', 'id', '-s', '174', '-w', '/narration.wav', '--', text],
    printErr: (message) => report.push(message),
  });
  let wave;
  try {
    wave = engine.FS.readFile('/narration.wav');
  } catch (error) {
    throw new Error(`eSpeak NG gagal membuat WAV: ${report.join(' ') || error.message}`);
  }
  const file = Buffer.from(wave);
  if (file.length <= 44 || file.toString('ascii', 0, 4) !== 'RIFF') {
    throw new Error('eSpeak NG menghasilkan WAV kosong atau rusak.');
  }
  await writeFile(output, file);
}
