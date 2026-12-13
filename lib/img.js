import fs from 'node:fs';
import path from 'node:path';
import { withBase } from '@/lib/utils';

let cache;
function manifest() {
  if (cache) return cache;
  try {
    cache = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'image-manifest.json'), 'utf8'));
  } catch {
    cache = {};
  }
  return cache;
}

// 업로드한 사진 경로(/uploads/xxx.jpg)를 화면에 쓸 수 있는 정보로 바꿉니다.
export function getImage(src) {
  if (!src) return null;
  const m = manifest()[src];
  if (!m) return { src: withBase(src), srcSet: '', width: 1600, height: 1200, og: withBase(src), ogWidth: 1600, ogHeight: 1200 };
  const mid = m.variants.find((v) => v.w >= 960) || m.variants[m.variants.length - 1];
  const big = m.variants[m.variants.length - 1];
  return {
    src: withBase(mid.url),
    srcSet: m.variants.map((v) => `${withBase(v.url)} ${v.w}w`).join(', '),
    width: m.width,
    height: m.height,
    og: withBase(big.url),
    ogWidth: big.w,
    ogHeight: Math.round((m.height * big.w) / m.width),
  };
}
