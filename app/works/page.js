import Crumbs from '@/components/Crumbs';
import JsonLd from '@/components/JsonLd';
import WorksFilter from '@/components/WorksFilter';
import { getAllProjects, toCard } from '@/lib/projects';
import { pageMeta } from '@/lib/meta';
import { breadcrumb } from '@/lib/schema';
import { abs } from '@/lib/utils';

export const metadata = pageMeta({
  title: '시공사례 · 합판 인테리어 · 다찌 · 방음',
  description:
    '어니스트카펜터가 시공한 혼술바, 미용실, 카페, 아파트 등 상업·주거공간 시공사례 모음. 합판 인테리어, 다찌 제작, 방음 시공 현장을 사진과 함께 소개합니다.',
  path: '/works/',
});

const crumbs = [{ name: '홈', path: '/' }, { name: '시공사례', path: '/works/' }];

export default function Works() {
  const works = getAllProjects().map(toCard);
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: works.map((w, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/works/${w.slug}/`), name: w.title })),
  };
  return (
    <div className="page">
      <div className="wrap">
        <Crumbs items={crumbs} />
        <p className="eyebrow">Works</p>
        <h1>시공사례</h1>
        <p className="lead">현장마다 공간의 쓰임과 구조가 다릅니다. 직접 시공한 현장을 사진과 함께 정리했습니다.</p>
        <WorksFilter works={works} />
      </div>
      <JsonLd data={breadcrumb(crumbs)} />
      <JsonLd data={list} />
    </div>
  );
}
