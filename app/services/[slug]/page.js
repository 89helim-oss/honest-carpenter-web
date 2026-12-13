import Link from 'next/link';
import { notFound } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import JsonLd from '@/components/JsonLd';
import WorkCard from '@/components/WorkCard';
import { SERVICES } from '@/lib/content';
import { getAllProjects, toCard } from '@/lib/projects';
import { pageMeta } from '@/lib/meta';
import { breadcrumb, serviceSchema } from '@/lib/schema';

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const crumbs = [
    { name: '홈', path: '/' },
    { name: '시공 분야', path: '/services/' },
    { name: s.name, path: `/services/${s.slug}/` },
  ];
  const works = getAllProjects().filter((p) => p.scope.includes(s.scopeKey)).slice(0, 3).map(toCard);
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  return (
    <div className="page">
      <div className="wrap narrow">
        <Crumbs items={crumbs} />
        <p className="eyebrow">Service</p>
        <h1>{s.name}</h1>
        <p className="lead">{s.intro}</p>
        <ol className="points">
          {s.points.map((pt) => (
            <li key={pt.title}>
              <h2>{pt.title}</h2>
              <p>{pt.text}</p>
            </li>
          ))}
        </ol>
        {s.note ? <p className="note">{s.note}</p> : null}
        <div className="actions">
          <Link href="/contact/" className="btn btn-solid">이 시공 문의하기</Link>
          <Link href="/faq/" className="btn">자주 묻는 질문</Link>
        </div>
      </div>
      {works.length ? (
        <div className="wrap">
          <h2>{s.name} 시공사례</h2>
          <div className="work-grid">
            {works.map((w) => (
              <div key={w.slug}><WorkCard work={w} /></div>
            ))}
          </div>
        </div>
      ) : null}
      <div className="wrap narrow">
        <h2>다른 시공 분야</h2>
        <ul className="plain">
          {others.map((o) => (
            <li key={o.slug}><Link href={`/services/${o.slug}/`}>{o.name}</Link></li>
          ))}
        </ul>
      </div>
      <JsonLd data={breadcrumb(crumbs)} />
      <JsonLd data={serviceSchema(s)} />
    </div>
  );
}
