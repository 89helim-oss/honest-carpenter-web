import SITE from '@/site.config';

// 사이트 안 주소 앞에 basePath(github.io/저장소이름 형태일 때만)를 붙입니다.
export function withBase(p) {
  if (!p) return p;
  if (/^https?:\/\//.test(p)) return p;
  return `${SITE.basePath}${p}`;
}

// 검색엔진용 절대 주소 (SITE.url 에는 basePath 가 이미 포함되어 있습니다)
export function abs(p = '/') {
  return `${SITE.url}${p}`;
}

// 사진처럼 이미 basePath 가 붙어 있는 경로를 절대 주소로 바꿉니다.
export function absFile(p) {
  if (!p) return p;
  if (/^https?:\/\//.test(p)) return p;
  return `${new URL(SITE.url).origin}${p}`;
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${y}.${m}.${d}`;
}
