import Link from 'next/link';

export default function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="현재 위치">
      <ol>
        {items.map((it, i) => (
          <li key={it.path}>
            {i < items.length - 1 ? <Link href={it.path}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
