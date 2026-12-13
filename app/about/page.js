import Link from 'next/link';
import SITE from '@/site.config';
import Crumbs from '@/components/Crumbs';
import JsonLd from '@/components/JsonLd';
import { pageMeta } from '@/lib/meta';
import { breadcrumb } from '@/lib/schema';

export const metadata = pageMeta({
  title: '브랜드 소개 · 반셀프 인테리어 목수팀',
  description:
    '어니스트카펜터는 서울·경기에서 주거·상업공간 반셀프 인테리어를 하는 목수팀입니다. 자재비 실비 정산과 투명한 인건비 청구가 기준입니다.',
  path: '/about/',
});

const crumbs = [{ name: '홈', path: '/' }, { name: '소개', path: '/about/' }];

export default function About() {
  return (
    <div className="page">
      <div className="wrap narrow">
        <Crumbs items={crumbs} />
        <p className="eyebrow">About</p>
        <h1>목수가 직접 짓고,<br />비용은 있는 그대로 보여드립니다</h1>
        <p className="lead">
          어니스트카펜터는 서울·경기에서 주거공간과 상업공간의 반셀프 인테리어를 하는 목수팀입니다. 팀 이름 그대로, 정직한 방식으로 일하는 것을 기준으로 삼습니다.
        </p>

        <h2>반셀프 인테리어란</h2>
        <p>
          모든 공정을 업체에 맡기는 턴키와 전부 직접 하는 셀프 사이에서, 전문가가 필요한 부분은 목수팀이 시공하고 나머지는 비용을 아끼는 방식입니다. 중간 관리 단계가 줄어들기 때문에 필요한 곳에만 비용이 들어갑니다.
        </p>
        <p>
          반셀프에 감리와 디자인을 더한 방식은 반턴키라고 부릅니다. 감리와 디자인 부분도 인건비만 받습니다.
        </p>

        <h2>우리가 지키는 세 가지</h2>
        <ul className="plain">
          <li><strong>비용을 보이게.</strong> 자재비는 구매 내역 기준으로 실비 정산하고, 인건비는 인원과 일수를 기준으로 청구합니다.</li>
          <li><strong>직접 시공.</strong> 목수가 현장에서 직접 일합니다. 합판 인테리어, 다찌 제작, 방음 시공이 주된 작업입니다.</li>
          <li><strong>약속한 대로.</strong> 계약서에 적은 일정과 금액을 지킵니다.</li>
        </ul>

        <h2>작업 범위</h2>
        <p>
          카페, 혼술바, 미용실, 체육관, 학원 같은 상업공간과 아파트 같은 주거공간을 시공합니다. 작업 지역은 {SITE.areaNote}입니다. 목공을 중심으로 전기를 비롯해 철거, 설비, 페인트, 도배, 바닥과 마루 공정은 연계해서 진행합니다.
        </p>

        <div className="actions">
          <Link href="/works/" className="btn">시공사례 보기</Link>
          <Link href="/contact/" className="btn btn-solid">문의하기</Link>
        </div>
      </div>
      <JsonLd data={breadcrumb(crumbs)} />
    </div>
  );
}
