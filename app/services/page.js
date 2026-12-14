import Link from 'next/link';
import Crumbs from '@/components/Crumbs';
import JsonLd from '@/components/JsonLd';
import { SERVICES, EXTRA_WORKS } from '@/lib/content';
import { pageMeta } from '@/lib/meta';
import { breadcrumb } from '@/lib/schema';

export const metadata = pageMeta({
  title: '시공 분야 · 합판 인테리어, 구축 아파트 인테리어, 다찌 제작, 방음 시공',
  description:
    '어니스트카펜터의 시공 분야. 합판 인테리어, 구축 아파트 인테리어, 다찌 제작, 방음 시공, 철거·전기·페인트·도배·설비·바닥 연계 시공을 반셀프 방식으로 진행합니다.',
  path: '/services/',
});

const crumbs = [{ name: '홈', path: '/' }, { name: '시공 분야', path: '/services/' }];

export default function Services() {
  return (
    <div className="page">
      <div className="wrap">
        <Crumbs items={crumbs} />
        <p className="eyebrow">Fields of work</p>
        <h1>시공 분야</h1>
        <p className="lead">목공을 중심으로, 공간이 완성되는 데 필요한 공정을 연결합니다.</p>
        <ul className="svc-list big">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}/`}>
                <h2>{s.name}</h2>
                <p>{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="extra-title">그 외 시공</h2>
        <ul className="extra-chips">
            {EXTRA_WORKS.map((e) => (
              <li key={e.name}>{e.name}</li>
            ))}
          </ul>
          <p className="extra-note">아파트, 주택, 상가, 사무실 등 일부분만 필요한 공사도 가능합니다.</p>
      </div>
      <JsonLd data={breadcrumb(crumbs)} />
    </div>
  );
}
