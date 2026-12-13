import Link from 'next/link';
import { notFound } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import WorkCard from '@/components/WorkCard';
import { getAllProjects, getProject, renderMarkdown, toCard } from '@/lib/projects';
import { SERVICES } from '@/lib/content';
import { pageMeta } from '@/lib/meta';
import { breadcrumb, projectSchema } from '@/lib/schema';
import { abs, absFile, formatDate } from '@/lib/utils';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const image = p.cover ? { url: absFile(p.cover.og), width: p.cover.ogWidth, height: p.cover.ogHeight, alt: p.coverAlt } : undefined;
  return pageMeta({
    title: p.title,
    description: p.summary || `${p.region} ${p.space} 시공사례. 어니스트카펜터 반셀프 인테리어.`,
    path: `/works/${p.slug}/`,
    image,
    type: 'article',
  });
}

export default async function WorkPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const html = await renderMarkdown(p.body);
  const crumbs = [
    { name: '홈', path: '/' },
    { name: '시공사례', path: '/works/' },
    { name: p.title, path: `/works/${p.slug}/` },
  ];
  const urls = [p.cover?.og, ...p.images.map((i) => i.img?.og)].filter(Boolean).map(absFile);
  if (!urls.length) urls.push(abs('/og-default.png'));
  const services = SERVICES.filter((s) => p.scope.includes(s.scopeKey));
  const related = getAllProjects().filter((x) => x.slug !== p.slug).slice(0, 3).map(toCard);
  const facts = [
    ['지역', p.region],
    ['공간', [p.category, p.space].filter(Boolean).join(' · ')],
    ['시공 내용', p.scope.join(', ')],
    ['게시일', formatDate(p.date)],
  ].filter(([, v]) => v);

  return (
    <article className="page">
      <div className="wrap">
        <Crumbs items={crumbs} />
        <p className="eyebrow">{[p.region, p.space].filter(Boolean).join(' · ')}</p>
        <h1>{p.title}</h1>
        {p.summary ? <p className="lead">{p.summary}</p> : null}
        <dl className="facts">
          {facts.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <Photo img={p.cover} alt={p.coverAlt} sizes="(min-width: 1100px) 1040px, 100vw" priority ratio="3 / 2" className="big" />
      </div>

      <div className="wrap narrow">
        {html ? <div className="prose" dangerouslySetInnerHTML={{ __html: html }} /> : null}
        {services.length ? (
          <p className="svc-links">
            관련 시공 분야:{' '}
            {services.map((s, i) => (
              <span key={s.slug}>{i ? ', ' : ''}<Link href={`/services/${s.slug}/`}>{s.name}</Link></span>
            ))}
          </p>
        ) : null}
      </div>

      {p.images.length ? (
        <div className="wrap">
          <h2 className="sr-h">현장 사진</h2>
          <div className="gallery">
            {p.images.map((im) => (
              <figure key={im.src}>
                <Photo img={im.img} alt={im.alt} sizes="(min-width: 800px) 50vw, 100vw" ratio="4 / 3" />
                {im.caption ? <figcaption>{im.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </div>
      ) : null}

      <div className="wrap">
        <div className="cta-inline">
          <p>비슷한 공간을 계획하고 계신가요? 무료 현장 실측과 가견적부터 시작할 수 있습니다.</p>
          <Link href="/contact/" className="btn btn-solid">문의하기</Link>
        </div>
        {related.length ? (
          <>
            <h2>다른 시공사례</h2>
            <div className="work-grid">
              {related.map((w) => (
                <div key={w.slug}><WorkCard work={w} /></div>
              ))}
            </div>
          </>
        ) : null}
      </div>
      <JsonLd data={breadcrumb(crumbs)} />
      <JsonLd data={projectSchema(p, urls)} />
    </article>
  );
}
