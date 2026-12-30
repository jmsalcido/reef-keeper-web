import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

/** The same sample tank as the app screenshots: nitrate tests over 30 days. */
const READINGS: { daysAgo: number; ppm: number }[] = [
  { daysAgo: 29, ppm: 9 },
  { daysAgo: 26, ppm: 10 },
  { daysAgo: 23, ppm: 10 },
  { daysAgo: 20, ppm: 11 },
  { daysAgo: 17, ppm: 12 },
  { daysAgo: 14, ppm: 13 },
  { daysAgo: 11, ppm: 15 },
  { daysAgo: 8, ppm: 16 },
  { daysAgo: 5, ppm: 18 },
  { daysAgo: 2, ppm: 20 },
  { daysAgo: 0, ppm: 22 },
];
const SAFE_MIN = 2;
const SAFE_MAX = 20;
const Y_MAX = 27;
const LAST = READINGS.length - 1;

/** Percent positions inside `.nitrate-area`, which spans the page's text margins. */
const x = (daysAgo: number) => 100 - (daysAgo / 29) * 100;
const y = (ppm: number) => 100 - (ppm / Y_MAX) * 100;

const points = READINGS.map((r) => ({ ...r, x: x(r.daysAgo), y: y(r.ppm) }));
const linePath = points.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');

const when = (daysAgo: number) => (daysAgo === 0 ? 'Today' : `${daysAgo} days ago`);
const isAbove = (ppm: number) => ppm > SAFE_MAX;
const status = (ppm: number) =>
  isAbove(ppm) ? `Above ${SAFE_MIN}–${SAFE_MAX}` : `Inside ${SAFE_MIN}–${SAFE_MAX}`;

export function NitrateChart() {
  const area = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(LAST);
  const [preview, setPreview] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);
  const active = preview ?? selected;
  const point = points[active];

  function selectNearest(event: PointerEvent, commit = false) {
    if (!event.isPrimary) return;
    setInteracted(true);
    const box = area.current?.getBoundingClientRect();
    if (!box) return;
    const at = ((event.clientX - box.left) / box.width) * 100;
    let nearest = 0;
    points.forEach((p, i) => {
      if (Math.abs(p.x - at) < Math.abs(points[nearest].x - at)) nearest = i;
    });
    if (!commit) {
      setPreview(nearest);
    } else {
      setPreview(null);
      setSelected(nearest);
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    const next = {
      ArrowLeft: active - 1,
      ArrowDown: active - 1,
      ArrowRight: active + 1,
      ArrowUp: active + 1,
      Home: 0,
      End: LAST,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setInteracted(true);
    setPreview(null);
    setSelected(Math.min(LAST, Math.max(0, next)));
  }

  return (
    <figure className="nitrate">
      <figcaption>
        A sample tank, tested about twice a week over 30 days. Tap a point or use the arrow keys to explore.
      </figcaption>
      <div
        className="nitrate-plot"
        data-interacted={interacted}
        role="slider"
        tabIndex={0}
        aria-label="Nitrate tests over 30 days in a sample tank"
        aria-valuemin={1}
        aria-valuemax={READINGS.length}
        aria-valuenow={active + 1}
        aria-valuetext={`${when(point.daysAgo)}, ${point.ppm} ppm, ${status(point.ppm).toLowerCase()} ppm`}
        onKeyDown={onKeyDown}
        onFocus={() => setInteracted(true)}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          selectNearest(event);
        }}
        onPointerMove={(event) => {
          if (event.pointerType === 'mouse' || event.currentTarget.hasPointerCapture(event.pointerId)) {
            selectNearest(event);
          }
        }}
        onPointerUp={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) selectNearest(event, true);
        }}
        onPointerCancel={() => setPreview(null)}
        onLostPointerCapture={() => setPreview(null)}
        onPointerLeave={() => setPreview(null)}
      >
        <div
          className="nitrate-band"
          style={{ top: `${y(SAFE_MAX)}%`, bottom: `${100 - y(SAFE_MIN)}%` }}
        >
          <span>This tank’s range: 2–20 ppm</span>
        </div>

        <div ref={area} className="nitrate-area">
          <div className="nitrate-line">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d={linePath} vectorEffect="non-scaling-stroke" />
            </svg>
            {points.map((p, i) => (
              <i
                key={p.daysAgo}
                className={isAbove(p.ppm) ? 'is-above' : undefined}
                data-active={i === active || undefined}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              />
            ))}
          </div>

          <div className="nitrate-cursor" style={{ left: `${point.x}%`, top: `${point.y}%` }} />
          <output
            className={[
              'nitrate-readout',
              isAbove(point.ppm) && 'is-above',
              active === 0 && 'at-start',
              active === LAST && 'at-end',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
            aria-hidden="true"
          >
            <strong>
              {point.ppm} <small>ppm</small>
            </strong>
            <span>{status(point.ppm)}</span>
            <span>{when(point.daysAgo)}</span>
          </output>
        </div>
      </div>
    </figure>
  );
}
