import Link from 'next/link';
import SITE from '@/site.config';
import Photo from '@/components/Photo';
import WorkCard from '@/components/WorkCard';
import JsonLd from '@/components/JsonLd';
import { getAllProjects, toCard } from '@/lib/projects';
import { STRENGTHS, SERVICES, EXTRA_WORKS, PROCESS, FAQ } from '@/lib/content';
import { pageMeta } from '@/lib/meta';
import { faqPage } from '@/lib/schema';
import { withBase } from '@/lib/utils';

const TITLE = `${SITE.name} | 서울·경기 ${SITE.tagline}`;

export const metadata = {
  ...pageMeta({ title: TITLE, description: SITE.description, path: '/' }),
  title: { absolute: TITLE },
};

export default function Home() {
  const works = getAllProjects().map(toCard);
  const hero = works.find((w) => w.cover) || works[0];
  const faqs = FAQ.slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="eyebrow">Semi-self interior · Carpenter team</p>
            <h1>목수가 직접 짓는<br />반셀프 인테리어</h1>
            <p className="lead">
              주거와 상업공간의 목공을 맡습니다. 자재비는 실비로 정산하고, 인건비는 투명하게 청구합니다. 서울·경기에서 작업하고 전국 출장도 가능합니다.
            </p>
            <div className="actions">
              <a href={withBase('/inquiry/')} className="btn btn-solid">무료 실측·가견적 문의</a>
              <Link href="/works/" className="btn">시공사례 보기</Link>
            </div>
          </div>
          <div className="hero-photo">
            <Photo img={hero?.cover} alt={hero?.coverAlt} sizes="(min-width: 900px) 45vw, 100vw" priority ratio="4 / 5" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Why Honest</p>
          <h2>정직한 비용, 직접 하는 시공</h2>
          <ul className="strengths">
            {STRENGTHS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Selected works</p>
              <h2>시공사례</h2>
            </div>
            <Link href="/works/" className="more">전체 보기</Link>
          </div>
          <div className="work-grid">
            {works.slice(0, 6).map((w, i) => (
              <div key={w.slug}><WorkCard work={w} priority={i < 2} /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Fields of work</p>
          <h2>시공 분야</h2>
          <ul className="svc-list">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`}>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <p className="eyebrow">Also</p>
          <h2>그 외 시공</h2>
          <ul className="extra-chips">
            {EXTRA_WORKS.map((e) => (
              <li key={e.name}>{e.name}</li>
            ))}
          </ul>
          <p className="extra-note">아파트, 주택, 상가, 사무실 등 일부분만 필요한 공사도 가능합니다.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Process</p>
          <h2>문의부터 정산까지</h2>
          <ol className="steps">
            {PROCESS.map((p, i) => (
              <li key={p.title}>
                <span className="step-no">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <p className="eyebrow">FAQ</p>
          <h2>자주 묻는 질문</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="more-row"><Link href="/faq/" className="more">질문 전체 보기</Link></p>
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>공간 이야기를 문자로 남겨 주세요</h2>
          <p>지역, 원하시는 시공, 공간 유형, 공사 예정일이면 충분합니다. 확인 후 순차적으로 안내드립니다.</p>
          <Link href="/contact/" className="btn btn-solid">문의 방법 보기</Link>
        </div>
      </section>
      <JsonLd data={faqPage(faqs)} />
    </>
  );
}
