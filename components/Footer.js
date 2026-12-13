import Link from 'next/link';
import SITE from '@/site.config';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <p className="brand-en">HONEST CARPENTER</p>
          <p className="foot-name">{SITE.name}</p>
          <p className="foot-sub">{SITE.tagline}</p>
        </div>
        <div>
          <p className="eyebrow">문의</p>
          <p><a href={`tel:${SITE.phone.replace(/-/g, '')}`}>{SITE.phone}</a></p>
          <p className="foot-sub">현장 작업 중에는 전화를 받기 어려워 문자 문의를 권해 드립니다.</p>
          <p className="foot-sub">작업 지역: {SITE.areaNote}</p>
        </div>
        <div>
          <p className="eyebrow">바로가기</p>
          <p><Link href="/works/">시공사례</Link></p>
          <p><Link href="/services/">시공 분야</Link></p>
          <p><Link href="/faq/">자주 묻는 질문</Link></p>
        </div>
        <div>
          <p className="eyebrow">채널</p>
          <p><a href={SITE.sns.instagram} target="_blank" rel="noopener">인스타그램 {SITE.sns.instagramHandle}</a></p>
          <p><a href={SITE.sns.blog} target="_blank" rel="noopener">네이버 블로그</a></p>
          <p><a href={SITE.sns.youtube} target="_blank" rel="noopener">유튜브</a></p>
        </div>
      </div>
      <div className="wrap foot-copy">© {new Date().getFullYear()} {SITE.name}</div>
    </footer>
  );
}
