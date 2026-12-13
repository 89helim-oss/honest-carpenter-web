'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { withBase } from '@/lib/utils';

const NAV = [
  { href: '/about/', label: '소개' },
  { href: '/works/', label: '시공사례' },
  { href: '/services/', label: '시공 분야' },
  { href: '/process/', label: '진행과정' },
  { href: '/faq/', label: '자주 묻는 질문' },
  { href: '/contact/', label: '문의' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="어니스트카펜터 홈">
          <span className="brand-en">HONEST CARPENTER</span>
          <span className="brand-ko">어니스트카펜터</span>
        </Link>
        <nav className="nav-desktop" aria-label="주요 메뉴">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? 'page' : undefined}>{n.label}</Link>
          ))}
          <a href={withBase('/inquiry/')} className="nav-cta">견적 문의</a>
        </nav>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="m-nav" onClick={() => setOpen(!open)}>
          {open ? '닫기' : '메뉴'}
        </button>
      </div>
      <nav id="m-nav" className="nav-mobile" hidden={!open} aria-label="모바일 메뉴">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href}>{n.label}</Link>
        ))}
        <a href={withBase('/inquiry/')} className="nav-cta-m">견적 문의 (단계별 작성)</a>
      </nav>
    </header>
  );
}
