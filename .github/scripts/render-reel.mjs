import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const PAGE_URL = 'http://127.0.0.1:8765/reel.html?render=1&ss=1';
const AUDIO = 'assets/audio/dua_knowledge_reel.mp3';
const OUTPUT = 'assets/video/yahya-reel.mp4';
const FPS = 30;

fs.mkdirSync('assets/video', { recursive: true });

const browser = await chromium.launch({
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb']
});
const page = await browser.newPage({ viewport: { width: 420, height: 760 }, deviceScaleFactor: 1 });
page.on('console', (msg) => console.log('PAGE:', msg.text()));
page.on('pageerror', (err) => console.error('PAGE ERROR:', err.message));

await page.goto(PAGE_URL, { waitUntil: 'load', timeout: 60000 });
const info = await page.evaluate(() => window.__yahyaReel.ready);
const duration = info.duration;
const frames = Math.ceil(duration * FPS);
console.log('duration=' + duration.toFixed(3) + ' frames=' + frames);

const ffmpeg = spawn('ffmpeg', [
  '-y',
  '-hide_banner',
  '-loglevel', 'warning',
  '-f', 'image2pipe',
  '-vcodec', 'mjpeg',
  '-framerate', String(FPS),
  '-i', '-',
  '-i', AUDIO,
  '-vf', 'scale=in_range=full:out_range=tv',
  '-c:v', 'libx264',
  '-preset', 'slow',
  '-crf', '18',
  '-pix_fmt', 'yuv420p',
  '-profile:v', 'high',
  '-level', '4.2',
  '-c:a', 'aac',
  '-b:a', '192k',
  '-movflags', '+faststart',
  '-shortest',
  OUTPUT
], { stdio: ['pipe', 'inherit', 'inherit'] });

let ffmpegError = null;
ffmpeg.on('error', (err) => { ffmpegError = err; });

const started = Date.now();
for (let i = 0; i < frames; i++) {
  if (ffmpegError) throw ffmpegError;
  const t = Math.min(i / FPS, duration - 0.001);
  const dataUrl = await page.evaluate((time) => window.__yahyaReel.frameDataUrl(time, 0.97), t);
  if (!dataUrl || dataUrl.indexOf(',') < 0) throw new Error('empty frame ' + i);
  const buffer = Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64');
  if (!ffmpeg.stdin.write(buffer)) {
    await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
  }
  if (i % 60 === 0 || i === frames - 1) {
    const elapsed = ((Date.now() - started) / 1000).toFixed(0);
    console.log('frame ' + (i + 1) + '/' + frames + ' (' + elapsed + 's)');
  }
}
ffmpeg.stdin.end();

const code = await new Promise((resolve) => ffmpeg.on('close', resolve));
await browser.close();
if (code !== 0) throw new Error('ffmpeg exited with ' + code);

const size = fs.statSync(OUTPUT).size;
console.log('done: ' + OUTPUT + ' = ' + (size / 1048576).toFixed(1) + ' MB');
