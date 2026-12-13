import SITE from '@/site.config';
import { abs, withBase } from '@/lib/utils';

export const DEFAULT_OG = {
  url: abs('/og-default.png'),
  width: 1200,
  height: 630,
  alt: `${SITE.name} ${SITE.tagline}`,
};

// 페이지마다 고유한 제목·설명·주소·공유 이미지를 만들어 줍니다.
export function pageMeta({ title, description, path, image, type = 'website' }) {
  const url = abs(path);
  const fullTitle = `${title} | ${SITE.name}`;
  const og = image ? { url: image.url, width: image.width, height: image.height, alt: image.alt } : DEFAULT_OG;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: 'ko_KR',
      type,
      images: [og],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [og.url] },
  };
}

export { withBase };
