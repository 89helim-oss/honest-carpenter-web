import Link from 'next/link';
import Crumbs from '@/components/Crumbs';
import JsonLd from '@/components/JsonLd';
import { FAQ } from '@/lib/content';
import { pageMeta } from '@/lib/meta';
import { breadcrumb, faqPage } from '@/lib/schema';

export const metadata = pageMeta({
  title: '자주 묻는 질문 · 반셀프 인테리어',
  description:
    '반셀프 인테리어가 무엇인지, 턴키와 어떻게 다른지, 실측과 가견적은 무료인지, 작업 지역과 방음 시공 가능 여부까지 어니스트카펜터가 답합니다.',
  path: '/faq/',
});

const crumbs = [{ name: '홈', path: '/' }, { name: '자주 묻는 질문', path: '/faq/' }];

export default function Faq() {
  return (
    <div className="page">
      <div className="wrap narrow">
        <Crumbs items={crumbs} />
        <p className="eyebrow">FAQ</p>
        <h1>자주 묻는 질문</h1>
        <div className="faq open">
          {FAQ.map((f) => (
            <section key={f.q} className="qa">
              <h2>{f.q}</h2>
              <p>{f.a}</p>
            </section>
          ))}
        </div>
        <div className="actions">
          <Link href="/contact/" className="btn btn-solid">다른 질문은 문자로 문의하기</Link>
        </div>
      </div>
      <JsonLd data={breadcrumb(crumbs)} />
      <JsonLd data={faqPage(FAQ)} />
    </div>
  );
}
