// 원본 사진을 홈페이지에 쓰는 크기로 만든다: 본 사진(원래 비율 그대로)과 목록용 작은 사진(폭 720, `-s`).
//   node scripts/photos.mjs <원본 폴더>     원본 폴더: {작업}/{cover,cover-tall,pack,sign,print,draft}.png
// wall 폴더는 첫 화면의 벽이다. 창에서 들어온 빛의 그림자를 조금 또렷하게 만든다.
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/photos.mjs <원본 폴더>')
mkdirSync('public/site', { recursive: true })

/** 밝은 창 자국은 globals.css 의 --paper 로, 그림자는 그보다 조금 어두운 회색으로 옮긴다. */
const LIT = [245, 247, 248]
const SHADE = [219, 224, 228]
async function wall(photo, file) {
  const { data, info } = await photo.greyscale().blur(1.2).raw().toBuffer({ resolveWithObject: true })
  const sorted = Uint8Array.from(data).sort()
  const [dark, light] = [0.02, 0.9].map((at) => sorted[Math.floor(sorted.length * at)])
  const out = Buffer.alloc(info.width * info.height * 3)
  for (let i = 0; i < info.width * info.height; i++) {
    const tone = Math.min(1, Math.max(0, (data[i * info.channels] - dark) / (light - dark)))
    // 옅은 그림자가 계단처럼 끊겨 보이지 않게 아주 작은 알갱이를 섞는다.
    const grain = Math.random() - 0.5
    for (let c = 0; c < 3; c++)
      out[i * 3 + c] = Math.round(SHADE[c] + (LIT[c] - SHADE[c]) * tone + grain)
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } })
    .webp({ quality: 97, smartSubsample: true })
    .toFile(file)
}

const folders = readdirSync(source, { withFileTypes: true }).filter((entry) => entry.isDirectory())
for (const { name: folder } of folders)
  for (const file of readdirSync(join(source, folder)).filter((file) => /\.(png|jpe?g|webp)$/.test(file))) {
    const { name } = parse(file)
    if (/^ref\d/.test(name)) continue
    const photo = sharp(join(source, folder, file)).rotate()
    if (folder === 'wall') {
      await wall(photo, `public/wall-${name}.webp`)
      continue
    }
    const out = `public/site/${folder}-${name}`
    const large = await photo.clone().webp({ quality: 82 }).toFile(`${out}.webp`)
    await photo.clone().resize(720).webp({ quality: 78 }).toFile(`${out}-s.webp`)
    console.log(out, `${large.width}x${large.height}`, `${Math.round(large.size / 1024)}KB`)
  }
