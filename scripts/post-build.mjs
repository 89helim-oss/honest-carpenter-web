// 빌드 후 정리: 최적화본이 있는 원본 사진은 사이트(out)에서 빼서 배포 용량과 속도를 줄입니다.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const manifestPath = path.join(ROOT, 'content', 'image-manifest.json');
if (!fs.existsSync(manifestPath)) process.exit(0);
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
let n = 0;
for (const key of Object.keys(manifest)) {
  const f = path.join(ROOT, 'out', key);
  if (fs.existsSync(f)) {
    fs.rmSync(f);
    n += 1;
  }
}
console.log(`[post-build] 원본 사진 ${n}장을 배포본에서 제외했습니다.`);
