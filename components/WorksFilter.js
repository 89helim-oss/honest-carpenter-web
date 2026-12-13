'use client';
import { useState } from 'react';
import WorkCard from '@/components/WorkCard';

// 주거/상업 구분 필터. 필터를 눌러도 모든 사례는 HTML에 그대로 들어 있어 검색엔진이 전부 읽을 수 있습니다.
export default function WorksFilter({ works }) {
  const cats = [...new Set(works.map((w) => w.category))];
  const [cat, setCat] = useState('전체');
  return (
    <>
      {cats.length > 1 ? (
        <div className="filter" role="group" aria-label="공간 구분">
          {['전체', ...cats].map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      ) : null}
      <div className="work-grid">
        {works.map((w, i) => (
          <div key={w.slug} hidden={cat !== '전체' && w.category !== cat} className="work-cell">
            <WorkCard work={w} priority={i < 2} />
          </div>
        ))}
      </div>
    </>
  );
}
