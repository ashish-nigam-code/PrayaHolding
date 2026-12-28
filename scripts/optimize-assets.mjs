// One-off asset pipeline for the brand assets pulled from prayaholding.com.
// Run with `npm run assets` after dropping new files into assets-src/.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import ffmpeg from 'ffmpeg-static'

const SRC = 'assets-src'
const MEDIA = 'public/media'
const LOGOS = 'public/logos'

const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + 'KB'
const mb = (f) => (fs.statSync(f).size / 1048576).toFixed(2) + 'MB'

fs.mkdirSync(MEDIA, { recursive: true })
fs.mkdirSync(LOGOS, { recursive: true })

// --- photography -> webp -------------------------------------------------
const photos = [
  ['cat-1.png', 'cat-hr', 1400],
  ['cat-2.png', 'cat-consulting', 1400],
  ['cat-3.png', 'cat-media', 1400],
  ['cat-4.png', 'cat-trading', 1400],
  ['cat-5.png', 'cat-realestate', 1400],
  ['cat-6.png', 'cat-technology', 1400],
  ['dubai-aerial-night.jpeg', 'dubai-aerial', 1600],
  ['dubai-marina.jpg', 'dubai-marina', 1600],
]

for (const [file, out, width] of photos) {
  const from = path.join(SRC, file)
  if (!fs.existsSync(from)) continue
  const to = path.join(MEDIA, `${out}.webp`)
  await sharp(from).resize({ width, withoutEnlargement: true }).webp({ quality: 74 }).toFile(to)
  console.log(`photo  ${file.padEnd(26)} -> ${out}.webp  ${mb(from)} -> ${kb(to)}`)
}

// --- logos: trim the transparent padding, then scale down ----------------
const logos = [
  'praya-holding',
  'praya-holding-mark',
  'praya-prime-hr',
  'praya-business-consulting',
  'pulse-advertising',
  'praya-prime-trading',
  'pristine-prime-properties',
  'pakkajob-overseas',
  'praya-ai',
]

for (const name of logos) {
  const from = path.join(SRC, `${name}.png`)
  if (!fs.existsSync(from)) continue
  const to = path.join(LOGOS, `${name}.webp`)
  await sharp(from)
    .trim({ threshold: 4 })
    .resize({ width: 560, withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 90 })
    .toFile(to)
  const m = await sharp(to).metadata()
  console.log(`logo   ${name.padEnd(26)} -> ${m.width}x${m.height}  ${kb(from)} -> ${kb(to)}`)
}

// --- hero backdrop: still frame only, the slider no longer plays video ---
const stills = [['dubai-cityscape.mp4', 'hero-dubai', 1600]]

for (const [file, out, width] of stills) {
  const from = path.join(SRC, file)
  if (!fs.existsSync(from)) continue
  const to = path.join(MEDIA, `${out}-poster.webp`)
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', from, '-frames:v', '1',
    '-vf', `scale=${width}:-2`, '-q:v', '3', to])
  console.log(`still  ${file.padEnd(26)} -> ${out}-poster.webp  ${kb(to)}`)
}

// --- video: 1280x720 -> CRF 30, no audio ---------------------------------
const videos = [['dubai-boat.mp4', 'hq-dubai', 900]]

for (const [file, out, width] of videos) {
  const from = path.join(SRC, file)
  if (!fs.existsSync(from)) continue
  const to = path.join(MEDIA, `${out}.mp4`)
  execFileSync(ffmpeg, [
    '-y', '-loglevel', 'error', '-i', from,
    '-an',                                   // the page never plays sound
    '-vf', `scale=${width}:-2`,
    '-c:v', 'libx264', '-profile:v', 'main', '-pix_fmt', 'yuv420p',
    '-crf', '30', '-preset', 'slow',
    '-movflags', '+faststart',               // first frame paints without the full file
    to,
  ])
  // poster frame so nothing pops in while the video loads
  const poster = path.join(MEDIA, `${out}-poster.webp`)
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', to, '-frames:v', '1', '-q:v', '3', poster])
  console.log(`video  ${file.padEnd(26)} -> ${out}.mp4  ${mb(from)} -> ${mb(to)}  (+poster ${kb(poster)})`)
}

console.log('\ndone')
