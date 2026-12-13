import Link from 'next/link';
import Crumbs from '@/components/Crumbs';
import JsonLd from '@/components/JsonLd';
import { PROCESS } from '@/lib/content';
import { pageMeta } from '@/lib/meta';
import { breadcrumb } from '@/lib/schema';
import { abs } from '@/lib/utils';

export const metadata = pageMeta({
  title: '진행과정 · 무료 실측부터 실비 정산까지',
  description:
    '어니스트카펜터의 반셀프 인테리어 진행과정. 문자 문의, 무료 현장 실측과 가견적, 디자인 시안, 계약, 시공, 자재비 실비 정산 순서로 진행합니다.',
  path: '/process/',
});

const crumbs = [{ name: '홈', path: '/' }, { name: '진행과정', path: '/process/' }];

export default function Process() {
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: '반셀프 인테리어 진행 순서',
    url: abs('/process/'),
    step: PROCESS.map((p, i) => ({ '@type': 'HowToStep', position: i + 1, name: p.title, text: p.text })),
  };
  return (
    <div className="page">
      <div className="wrap narrow">
        <Crumbs items={crumbs} />
        <p className="eyebrow">Process</p>
        <h1>진행과정</h1>
        <p className="lead">문의부터 정산까지, 각 단계에서 무엇을 하는지 미리 알려드립니다.</p>
        <ol className="steps">
          {PROCESS.map((p, i) => (
            <li key={p.title}>
              <span className="step-no">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2>{p.title}</h2>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="actions">
          <Link href="/contact/" className="btn btn-solid">1단계 문의하기</Link>
        </div>
      </div>
      <JsonLd data={breadcrumb(crumbs)} />
      <JsonLd data={howTo} />
    </div>
  );
}
