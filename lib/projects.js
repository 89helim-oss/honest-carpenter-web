import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';
import { getImage } from '@/lib/img';

const DIR = path.join(process.cwd(), 'content', 'projects');

function toIso(d) {
  const t = new Date(d);
  return Number.isNaN(t.getTime()) ? '2000-01-01' : t.toISOString().slice(0, 10);
}

function load(file) {
  const slug = file.replace(/\.md$/, '');
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), 'utf8'));
  const images = (data.images || []).filter((i) => i && i.src).map((i) => ({ ...i, img: getImage(i.src) }));
  const coverSrc = data.cover || images[0]?.src || null;
  return {
    slug,
    title: data.title || slug,
    date: toIso(data.date),
    category: data.category || '상업공간',
    region: data.region || '',
    space: data.space || '',
    scope: data.scope || [],
    summary: data.summary || '',
    draft: Boolean(data.draft),
    cover: getImage(coverSrc),
    coverAlt: data.cover_alt || images[0]?.alt || data.title || '',
    images,
    body: content,
  };
}

export function getAllProjects() {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map(load)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getProject(slug) {
  return getAllProjects().find((p) => p.slug === slug) || null;
}

export async function renderMarkdown(md) {
  const out = await remark().use(remarkHtml).process(md || '');
  return String(out);
}

// 카드에 쓰는 가벼운 형태 (클라이언트 컴포넌트로 넘겨도 안전한 값만)
export function toCard(p) {
  return {
    slug: p.slug,
    title: p.title,
    category: p.category,
    region: p.region,
    space: p.space,
    summary: p.summary,
    cover: p.cover,
    coverAlt: p.coverAlt,
  };
}
