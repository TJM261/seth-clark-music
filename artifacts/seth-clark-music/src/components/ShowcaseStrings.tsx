import { useEffect, useRef } from 'react';

interface StringState {
  baseRatio: number; // vertical position ratio within canvas (0..1)
  amplitude: number; // current pluck energy
  phase: number; // standing wave phase
  freq: number; // string vibration frequency (higher for thinner strings)
  waveFreq: number; // traveling electronic waveform spatial frequency
  waveSpeed: number; // traveling wave speed
  thickness: number; // stroke width
  damping: number; // decay rate per second
}

export default function ShowcaseStrings() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 4 strings: warmer/thicker lower strings to finer/higher upper strings
    const strings: StringState[] = [
      { baseRatio: 0.34, amplitude: 0.55, phase: 0.0, freq: 11.5, waveFreq: 0.021, waveSpeed: 2.1, thickness: 1.55, damping: 0.58 },
      { baseRatio: 0.45, amplitude: 0.42, phase: 1.1, freq: 14.2, waveFreq: 0.027, waveSpeed: 2.5, thickness: 1.35, damping: 0.64 },
      { baseRatio: 0.56, amplitude: 0.36, phase: 2.2, freq: 17.6, waveFreq: 0.033, waveSpeed: 2.9, thickness: 1.15, damping: 0.7 },
      { baseRatio: 0.67, amplitude: 0.3, phase: 3.4, freq: 21.0, waveFreq: 0.04, waveSpeed: 3.3, thickness: 1.0, damping: 0.76 },
    ];

    // Gentle staggered chord strum scheduler (downstroke / arpeggio / soft upstroke)
    let nextStrumAt = 1.6;
    let strumIndex = 0;
    const pendingPlucks: Array<{ time: number; stringIdx: number; strength: number }> = [];

    function scheduleChord(nowSec: number) {
      const patterns = [
        // Gentle fingerstyle arpeggio down
        [
          { idx: 0, delay: 0.0, strength: 0.85 },
          { idx: 1, delay: 0.14, strength: 0.72 },
          { idx: 2, delay: 0.28, strength: 0.65 },
          { idx: 3, delay: 0.42, strength: 0.58 },
        ],
        // Soft two-note dyad then shimmer
        [
          { idx: 0, delay: 0.0, strength: 0.78 },
          { idx: 2, delay: 0.06, strength: 0.74 },
          { idx: 1, delay: 0.32, strength: 0.55 },
          { idx: 3, delay: 0.48, strength: 0.62 },
        ],
        // Gentle upward brush
        [
          { idx: 3, delay: 0.0, strength: 0.7 },
          { idx: 2, delay: 0.11, strength: 0.72 },
          { idx: 1, delay: 0.22, strength: 0.75 },
          { idx: 0, delay: 0.34, strength: 0.88 },
        ],
      ];
      const pattern = patterns[strumIndex % patterns.length];
      strumIndex += 1;
      for (const note of pattern) {
        pendingPlucks.push({
          time: nowSec + note.delay,
          stringIdx: note.idx,
          strength: note.strength,
        });
      }
      nextStrumAt = nowSec + 4.4 + (strumIndex % 2) * 0.8;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    function smoothstep(edge0: number, edge1: number, x: number) {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    }

    function drawFrame(elapsedSec: number, dt: number) {
      if (!ctx || width <= 0 || height <= 0) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Horizontal gradient matching the showcase's Wood & Steel -> Wave & Wire split
      const strokeGrad = ctx.createLinearGradient(0, 0, width, 0);
      strokeGrad.addColorStop(0, 'rgba(246, 189, 145, 0.16)');
      strokeGrad.addColorStop(0.24, 'rgba(246, 189, 145, 0.72)');
      strokeGrad.addColorStop(0.45, 'rgba(255, 240, 207, 0.88)');
      strokeGrad.addColorStop(0.72, 'rgba(120, 217, 213, 0.84)');
      strokeGrad.addColorStop(1, 'rgba(120, 217, 213, 0.18)');

      // Trigger scheduled chord plucks
      if (!reducedMotion) {
        if (elapsedSec >= nextStrumAt) {
          scheduleChord(elapsedSec);
        }
        for (let i = pendingPlucks.length - 1; i >= 0; i--) {
          if (elapsedSec >= pendingPlucks[i].time) {
            const p = pendingPlucks[i];
            const s = strings[p.stringIdx];
            s.amplitude = Math.min(1, Math.max(s.amplitude, p.strength));
            pendingPlucks.splice(i, 1);
          }
        }
      }

      const splitX = width * 0.45;
      const step = Math.max(2, Math.round(width / 460));

      for (let idx = 0; idx < strings.length; idx++) {
        const s = strings[idx];

        if (!reducedMotion) {
          s.phase += dt * s.freq;
          // Gentle exponential decay with a soft ambient floor so lines always feel alive
          s.amplitude = Math.max(0.16, s.amplitude * Math.exp(-s.damping * dt));
        }

        const baseY = height * s.baseRatio;
        const maxGuitarDeflect = Math.min(20, height * 0.085) * s.amplitude;
        const maxWaveDeflect = Math.min(46, height * 0.2) * (0.45 + 0.55 * s.amplitude);

        // Soft outer glow pass when plucked
        if (s.amplitude > 0.25) {
          ctx.beginPath();
          for (let x = 0; x <= width; x += step) {
            const y = computeY(x, width, splitX, baseY, s, idx, elapsedSec, maxGuitarDeflect, maxWaveDeflect, reducedMotion);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = strokeGrad;
          ctx.globalAlpha = Math.min(0.22, (s.amplitude - 0.15) * 0.32);
          ctx.lineWidth = s.thickness * 3.4;
          ctx.lineJoin = 'miter';
          ctx.stroke();
        }

        // Main crisp string / waveform path
        ctx.beginPath();
        for (let x = 0; x <= width; x += step) {
          const y = computeY(x, width, splitX, baseY, s, idx, elapsedSec, maxGuitarDeflect, maxWaveDeflect, reducedMotion);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = strokeGrad;
        ctx.globalAlpha = 0.9;
        ctx.lineWidth = s.thickness;
        ctx.lineJoin = 'miter';
        ctx.stroke();
      }

      ctx.restore();
    }

    function computeY(
      x: number,
      w: number,
      splitX: number,
      baseY: number,
      s: StringState,
      idx: number,
      t: number,
      maxGuitarDeflect: number,
      maxWaveDeflect: number,
      isStatic: boolean,
    ) {
      const u = x / w;

      // Blend factor: 0 on acoustic left (taut vibrating guitar string), 1 on electronic right (musical audio waveform)
      const morph = smoothstep(0.38, 0.53, u);

      // 1. Acoustic guitar string standing wave (pinned cleanly at left nut x=0 and bridge around splitX)
      const acousticNorm = Math.min(1, x / Math.max(1, splitX * 1.15));
      const stringEnvelope = Math.sin(Math.PI * acousticNorm);
      const vibration = isStatic
        ? 0.25 * stringEnvelope
        : (Math.sin(s.phase) * 0.72 +
            Math.sin(s.phase * 2.03 + 0.7) * 0.2 * Math.sin(2 * Math.PI * acousticNorm) +
            Math.sin(s.phase * 3.01) * 0.08) *
          stringEnvelope;
      const guitarOffset = vibration * maxGuitarDeflect;

      // 2. Crisp, jagged musical audio waveform (high-frequency audio carrier + rhythmic transient bursts)
      const rightNorm = Math.max(0, (x - splitX * 0.85) / Math.max(1, w - splitX * 0.85));
      const edgeFade = Math.sin(Math.PI * Math.min(1, rightNorm));
      const time = isStatic ? 1.4 : t;

      // Rhythmic audio phrase / transient bursts moving across the right side
      const burst1 = Math.pow(0.5 + 0.5 * Math.sin(x * 0.017 - time * 2.6 + idx * 1.7), 2.4);
      const burst2 = Math.pow(0.5 + 0.5 * Math.sin(x * 0.039 - time * 4.1 + idx * 2.9), 3.2);
      const burst3 = Math.pow(0.5 + 0.5 * Math.sin(x * 0.009 + time * 1.3 + idx * 0.9), 1.6);
      const phraseEnvelope = (0.14 + 0.58 * burst1 + 0.42 * burst2) * (0.55 + 0.45 * burst3);

      // Jagged high-frequency audio carrier (sharp triangle peaks + crisp upper harmonics)
      const p1 = x * (0.17 + idx * 0.025) - time * (11.5 + idx * 1.8);
      const p2 = x * (0.31 + idx * 0.035) - time * (16.0 + idx * 2.2) + idx * 1.3;
      const p3 = x * (0.53 + idx * 0.04) + time * (9.0 + idx * 1.1);
      const tri1 = (2 / Math.PI) * Math.asin(Math.sin(p1));
      const tri2 = (2 / Math.PI) * Math.asin(Math.sin(p2));
      const carrier = tri1 * 0.52 + tri2 * 0.32 + Math.sin(p3) * 0.16;

      // Accentuate jagged spikes slightly for authentic DAW / audio waveform feel
      const spiked = Math.sign(carrier) * Math.pow(Math.abs(carrier), 0.78);
      const waveOffset = spiked * phraseEnvelope * edgeFade * maxWaveDeflect;

      return baseY + guitarOffset * (1 - morph) + waveOffset * morph;
    }

    if (reducedMotion) {
      drawFrame(0, 0);
      return () => ro.disconnect();
    }

    let rafId = 0;
    let startMs = performance.now();
    let lastMs = startMs;

    function tick(nowMs: number) {
      if (!document.hidden) {
        const dt = Math.min(0.05, (nowMs - lastMs) / 1000);
        const elapsedSec = (nowMs - startMs) / 1000;
        drawFrame(elapsedSec, dt);
      }
      lastMs = nowMs;
      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="as-signal" aria-hidden="true" />;
}
