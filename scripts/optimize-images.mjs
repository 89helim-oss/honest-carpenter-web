// 시공 사진 자동 최적화
// public/uploads 에 올린 원본 사진을 가벼운 webp 3종(480/960/1600px)으로 줄여
// public/_img 에 저장하고, 사진 크기 정보를 content/image-manifest.json 에 기록합니다.
// 원본은 그대로 두므로 휴대폰 사진을 그대로 올려도 됩니다.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'public', 'uploads');
const OUT_DIR = path.join(ROOT, 'public', '_img');
const MANIFEST = path.join(ROOT, 'content', 'image-manifest.json');
const WIDTHS = [480, 960, 1600];
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return EXT.has(path.extname(e.name).toLowerCase()) ? [p] : [];
  });
}

function outBase(rel) {
  const hash = crypto.createHash('md5').update(rel).digest('hex').slice(0, 6);
  const name = rel.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  return `${name || 'img'}-${hash}`;
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });

const files = walk(SRC_DIR);
const manifest = {};
const keep = new Set();

for (const file of files) {
  const rel = path.relative(path.join(ROOT, 'public'), file).split(path.sep).join('/');
  const key = '/' + rel;
  try {
    const meta = await sharp(file).metadata();
    const swap = (meta.orientation || 1) >= 5;
    const origW = swap ? meta.height : meta.width;
    const origH = swap ? meta.width : meta.height;
    if (!origW || !origH) throw new Error('size unknown');
    const base = outBase(rel);
    const targets = [...new Set(WIDTHS.map((w) => Math.min(w, origW)))].sort((a, b) => a - b);
    const variants = [];
    for (const w of targets) {
      const outName = `${base}-${w}.webp`;
      const outPath = path.join(OUT_DIR, outName);
      keep.add(outName);
      const fresh = fs.existsSync(outPath) && fs.statSync(outPath).mtimeMs >= fs.statSync(file).mtimeMs;
      if (!fresh) {
        await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(outPath);
      }
      variants.push({ w, url: `/_img/${outName}` });
    }
    manifest[key] = { width: origW, height: origH, variants };
  } catch (err) {
    console.warn(`[images] 건너뜀: ${rel} (${err.message})`);
  }
}

// 지운 사진의 찌꺼기 파일 정리
for (const f of fs.readdirSync(OUT_DIR)) if (!keep.has(f)) fs.rmSync(path.join(OUT_DIR, f));

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`[images] ${Object.keys(manifest).length}장 처리 완료`);
