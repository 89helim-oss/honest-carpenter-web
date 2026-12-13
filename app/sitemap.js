import { abs } from '@/lib/utils';
import { SERVICES } from '@/lib/content';
import { getAllProjects } from '@/lib/projects';

export const dynamic = 'force-static';

// 시공사례를 추가하면 sitemap.xml 에 자동으로 들어갑니다.
export default function sitemap() {
  const works = getAllProjects();
  const latest = works[0]?.date;
  const fixed = ['/', '/about/', '/works/', '/services/', '/process/', '/faq/', '/contact/'].map((p) => ({
    url: abs(p),
    lastModified: latest,
    changeFrequency: p === '/works/' || p === '/' ? 'weekly' : 'monthly',
    priority: p === '/' ? 1 : p === '/works/' ? 0.9 : 0.7,
  }));
  const services = SERVICES.map((s) => ({ url: abs(`/services/${s.slug}/`), changeFrequency: 'monthly', priority: 0.8 }));
  const projects = works.map((w) => ({ url: abs(`/works/${w.slug}/`), lastModified: w.date, changeFrequency: 'yearly', priority: 0.8 }));
  return [...fixed, ...services, ...projects];
}
