import Link from 'next/link';

export const metadata = { title: '페이지를 찾을 수 없습니다', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="page">
      <div className="wrap narrow">
        <p className="eyebrow">404</p>
        <h1>찾으시는 페이지가 없습니다</h1>
        <p className="lead">주소가 바뀌었거나 삭제된 페이지일 수 있습니다.</p>
        <div className="actions">
          <Link href="/" className="btn btn-solid">홈으로</Link>
          <Link href="/works/" className="btn">시공사례 보기</Link>
        </div>
      </div>
    </div>
  );
}
