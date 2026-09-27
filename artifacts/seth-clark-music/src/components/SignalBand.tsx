import { useMemo, type CSSProperties, type PointerEvent } from 'react';
import '../styles/signal-band.css';

const sounds = [
  { id: 'acoustic', label: 'Solo acoustic guitar' },
  { id: 'percussion', label: 'Electronic percussion orchestra' },
  { id: 'synthesis', label: 'Direct digital synthesis' },
  { id: 'tunings', label: 'Alternate tunings' },
  { id: 'soundscapes', label: 'Science-fiction soundscapes' },
] as const;

type Sound = (typeof sounds)[number];

function moveAway(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const tile = event.currentTarget;
  const rect = tile.getBoundingClientRect();
  const pointerX = event.clientX - rect.left;
  const pointerY = event.clientY - rect.top;

  for (const [selector, prefix, force] of [
    ['.snh-signal-label-wrap', 'label', 18],
    ['.snh-signal-keys-wrap', 'keys', 25],
  ] as const) {
    const element = tile.querySelector<HTMLElement>(selector);
    if (!element) continue;
    const centerX = element.offsetLeft + element.offsetWidth / 2;
    const centerY = element.offsetTop + element.offsetHeight / 2;
    let dx = centerX - pointerX;
    let dy = centerY - pointerY;
    let distance = Math.hypot(dx, dy);
    if (distance < 8) {
      dx = pointerX < rect.width / 2 ? 8 : -8;
      dy = -4;
      distance = Math.hypot(dx, dy);
    }
    const influence = Math.max(0, 1 - distance / Math.max(110, rect.width * .8));
    const desiredX = dx / distance * force * influence;
    const desiredY = dy / distance * force * .65 * influence;
    const x = Math.max(8 - element.offsetLeft, Math.min(desiredX, tile.clientWidth - element.offsetLeft - element.offsetWidth - 8));
    const y = Math.max(5 - element.offsetTop, Math.min(desiredY, tile.clientHeight - element.offsetTop - element.offsetHeight - 5));
    tile.style.setProperty(`--${prefix}-push-x`, `${x.toFixed(1)}px`);
    tile.style.setProperty(`--${prefix}-push-y`, `${y.toFixed(1)}px`);
  }
}

function resetPosition(event: PointerEvent<HTMLDivElement>) {
  const tile = event.currentTarget;
  for (const prefix of ['label', 'keys']) {
    tile.style.removeProperty(`--${prefix}-push-x`);
    tile.style.removeProperty(`--${prefix}-push-y`);
  }
}

function SignalTile({ sound }: { sound: Sound }) {
  const keys = useMemo(() => Array.from({ length: 15 }, () => ({
    height: 13 + Math.round(Math.random() * 13),
    duration: .65 + Math.random() * .8,
    delay: -Math.random() * 2,
  })), []);

  return (
    <div
      className={`snh-signal-item snh-signal-item--${sound.id}`}
      onPointerMove={moveAway}
      onPointerLeave={resetPosition}
    >
      <span className="snh-signal-label-wrap">
        <span className="snh-signal-label">{sound.label}</span>
      </span>
      <span className="snh-signal-keys-wrap" aria-hidden="true">
        <span className="snh-signal-keys">
          {keys.map((key, index) => (
            <i
              key={index}
              style={{
                '--key-height': `${key.height}px`,
                '--key-duration': `${key.duration}s`,
                '--key-delay': `${key.delay}s`,
              } as CSSProperties}
            />
          ))}
        </span>
      </span>
    </div>
  );
}

export default function SignalBand() {
  return (
    <div className="snh-signal" role="group" aria-label="The sounds behind Seth's music">
      <div className="snh-signal-intro">
        <span className="snh-signal-live" aria-hidden="true" />
        <span>SOUND<br /> IN MOTION</span>
      </div>
      <div className="snh-signal-grid">
        {sounds.map((sound) => <SignalTile sound={sound} key={sound.id} />)}
      </div>
    </div>
  );
}