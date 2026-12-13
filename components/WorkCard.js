import Link from 'next/link';
import Photo from '@/components/Photo';

export default function WorkCard({ work, priority = false }) {
  return (
    <article className="work-card">
      <Link href={`/works/${work.slug}/`} className="work-link">
        <Photo img={work.cover} alt={work.coverAlt} sizes="(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw" priority={priority} ratio="4 / 3" />
        <div className="work-meta">
          <p className="eyebrow">{[work.region, work.space].filter(Boolean).join(' · ')}</p>
          <h3>{work.title}</h3>
          {work.summary ? <p className="work-sum">{work.summary}</p> : null}
        </div>
      </Link>
    </article>
  );
}
