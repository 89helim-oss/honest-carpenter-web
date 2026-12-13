import SITE from '@/site.config';
import Crumbs from '@/components/Crumbs';
import JsonLd from '@/components/JsonLd';
import CopyInquiry from '@/components/CopyInquiry';
import { pageMeta } from '@/lib/meta';
import { breadcrumb } from '@/lib/schema';
import { abs, withBase } from '@/lib/utils';

export const metadata = pageMeta({
  title: '시공 문의 · 무료 현장 실측과 가견적',
  description:
    '어니스트카펜터 시공 문의. 지역, 원하시는 시공, 공간 유형, 공사 예정일을 문자로 보내 주시면 무료 현장 실측과 가견적을 순차적으로 안내드립니다.',
  path: '/contact/',
});

const crumbs = [{ name: '홈', path: '/' }, { name: '문의', path: '/contact/' }];

export default function Contact() {
  const page = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `${SITE.name} 시공 문의`,
    url: abs('/contact/'),
    about: { '@id': abs('/#business') },
  };
  return (
    <div className="page">
      <div className="wrap">
        <Crumbs items={crumbs} />
        <p className="eyebrow">Contact</p>
        <h1>시공 문의</h1>
        <p className="lead">
          문의는 문자로 받습니다. 현장 작업 중에는 소음 때문에 전화를 받기 어려워서, 아래 내용을 문자로 남겨 주시면 확인 후 순차적으로 안내드립니다.
        </p>
        <div className="panel quick">
          <h2>질문에 답하면 문의 내용이 자동으로 만들어져요</h2>
          <p className="small">공간 유형, 지역, 평수, 분위기를 차례로 고르면 문자 내용이 완성됩니다. 직접 적는 것보다 빠릅니다.</p>
          <a href={withBase('/inquiry/')} className="btn btn-solid">단계별로 견적 문의하기</a>
        </div>
        <div className="contact-grid">
          <div className="panel">
            <h2>직접 문자로 보내실 때는 이렇게 적어 주세요</h2>
            <pre className="tpl">{SITE.inquiryTemplate}</pre>
            <CopyInquiry text={SITE.inquiryTemplate} phone={SITE.phone.replace(/-/g, '')} />
            <p className="small">도면이 있거나 예산이 정해져 있다면 함께 알려 주세요. 가견적에 도움이 됩니다. 현장 실측과 가견적은 무료입니다.</p>
          </div>
          <div className="panel">
            <h2>대표번호</h2>
            <p className="tel"><a href={`tel:${SITE.phone.replace(/-/g, '')}`}>{SITE.phone}</a></p>
            <p className="small">작업 지역: {SITE.areaNote}</p>
            <h2 className="mt">채널</h2>
            <ul className="plain">
              <li><a href={SITE.sns.instagram} target="_blank" rel="noopener">인스타그램 {SITE.sns.instagramHandle}</a></li>
              <li><a href={SITE.sns.blog} target="_blank" rel="noopener">네이버 블로그</a></li>
              <li><a href={SITE.sns.youtube} target="_blank" rel="noopener">유튜브</a></li>
            </ul>
          </div>
        </div>
      </div>
      <JsonLd data={breadcrumb(crumbs)} />
      <JsonLd data={page} />
    </div>
  );
}
