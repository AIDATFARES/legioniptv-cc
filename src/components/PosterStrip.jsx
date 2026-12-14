import Image from 'next/image';
import { posterCount } from '@/data/content';

/**
 * Two rows of small film and series posters that drift sideways in opposite directions.
 * Pure CSS: pauses on hover and focus, and under reduced motion the rows become plain
 * horizontally scrollable lists. Each row repeats its posters once so the loop has no gap.
 */
function Row({ items, reverse = false, label }) {
  const loop = [...items, ...items];
  return (
    <div className="posters__row" role="group" aria-label={label}>
      <ul className={`posters__track${reverse ? ' posters__track--rev' : ''}`}>
        {loop.map((n, i) => (
          <li key={`${n}-${i}`} className="posters__item" aria-hidden={i >= items.length ? 'true' : undefined}>
            <Image
              src={`/images/posters/lg-poster-${String(n).padStart(2, '0')}.webp`}
              alt={i >= items.length ? '' : 'Film or series poster from the VOD library'}
              width={180}
              height={270}
              sizes="140px"
              loading="lazy"
              unoptimized
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PosterStrip() {
  const all = Array.from({ length: posterCount }, (_, i) => i + 1);
  const half = Math.ceil(all.length / 2);
  const a = all.slice(0, half);
  const b = all.slice(half).concat(all.slice(0, 1));
  return (
    <div className="posters" tabIndex={0} aria-label="Film and series posters from the VOD library">
      <Row items={a} label="Films and series, first row" />
      <Row items={b} reverse label="Films and series, second row" />
    </div>
  );
}
