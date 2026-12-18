import { useEffect, useRef, useState } from 'react';
import {
  Contrast,
  Eye,
  Link2,
  Minus,
  PauseCircle,
  Plus,
  RotateCcw,
  Square,
  Type,
  Volume2,
  X,
  ZoomIn,
} from 'lucide-react';
import '../styles/compliance.css';

type ColorMode =
  | 'default'
  | 'high-contrast'
  | 'dark-contrast'
  | 'grayscale'
  | 'deuteranopia'
  | 'tritanopia';

interface A11yPrefs {
  fontScale: number;
  zoomScale: number;
  colorMode: ColorMode;
  readableSpacing: boolean;
  highlightLinks: boolean;
  pauseAnimations: boolean;
  readingGuide: boolean;
}

const DEFAULT_PREFS: A11yPrefs = {
  fontScale: 100,
  zoomScale: 100,
  colorMode: 'default',
  readableSpacing: false,
  highlightLinks: false,
  pauseAnimations: false,
  readingGuide: false,
};

const STORAGE_KEY = 'scm_a11y_prefs';
const FONT_STEPS = [100, 112, 125, 140];
const ZOOM_STEPS = [100, 115, 130];

function canPersistPreferences(): boolean {
  if (typeof window === 'undefined') return false;
  const consent = (
    window as unknown as {
      __scmConsent?: { preferences?: boolean };
    }
  ).__scmConsent;
  if (!consent) return true;
  return Boolean(consent.preferences);
}

function loadPrefs(): A11yPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    if (!canPersistPreferences()) return DEFAULT_PREFS;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(() => loadPrefs());
  const [speaking, setSpeaking] = useState(false);
  const [clickToRead, setClickToRead] = useState(false);
  const [guideY, setGuideY] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--a11y-font-scale', `${prefs.fontScale}%`);
    root.dataset.a11yColor = prefs.colorMode;
    root.dataset.a11ySpacing = prefs.readableSpacing ? 'true' : 'false';
    root.dataset.a11yLinks = prefs.highlightLinks ? 'true' : 'false';
    root.dataset.a11yMotion = prefs.pauseAnimations ? 'true' : 'false';
    root.dataset.a11yZoom = String(prefs.zoomScale);

    const main = document.querySelector('main') as HTMLElement | null;
    if (main) {
      main.style.zoom = prefs.zoomScale === 100 ? '' : `${prefs.zoomScale}%`;
    }

    try {
      if (canPersistPreferences()) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [prefs]);

  useEffect(() => {
    const onConsentChange = () => {
      if (!canPersistPreferences()) {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('scm:consent-change', onConsentChange);
    return () =>
      window.removeEventListener('scm:consent-change', onConsentChange);
  }, []);

  useEffect(() => {
    if (!prefs.readingGuide) {
      setGuideY(null);
      return;
    }
    const onMove = (e: MouseEvent) => setGuideY(e.clientY);
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefs.readingGuide]);

  useEffect(() => {
    if (!clickToRead) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest('.scm-a11y-root')) return;
      const text = target.innerText?.trim();
      if (!text) return;
      speakText(text);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [clickToRead]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }

  function speakText(text: string) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.slice(0, 4000));
    utterance.rate = 0.98;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function readPageAloud() {
    const main = document.querySelector('main') as HTMLElement | null;
    const text = main?.innerText?.trim() || document.body.innerText?.trim();
    if (text) speakText(text);
  }

  function stepFont(dir: -1 | 1) {
    const idx = FONT_STEPS.indexOf(prefs.fontScale);
    const nextIdx = Math.min(
      FONT_STEPS.length - 1,
      Math.max(0, (idx === -1 ? 0 : idx) + dir),
    );
    setPrefs((p) => ({ ...p, fontScale: FONT_STEPS[nextIdx] }));
  }

  function stepZoom(dir: -1 | 1) {
    const idx = ZOOM_STEPS.indexOf(prefs.zoomScale);
    const nextIdx = Math.min(
      ZOOM_STEPS.length - 1,
      Math.max(0, (idx === -1 ? 0 : idx) + dir),
    );
    setPrefs((p) => ({ ...p, zoomScale: ZOOM_STEPS[nextIdx] }));
  }

  function resetAll() {
    stopSpeech();
    setClickToRead(false);
    setPrefs(DEFAULT_PREFS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <>
      <svg
        aria-hidden="true"
        style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      >
        <defs>
          <filter id="scm-deuteranopia">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="scm-tritanopia">
            <feColorMatrix
              type="matrix"
              values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      {prefs.readingGuide && guideY !== null && (
        <div
          className="scm-a11y-guide"
          style={{ top: Math.max(0, guideY - 18) }}
          aria-hidden="true"
        />
      )}

      <div className="scm-a11y-root">
        <button
          type="button"
          className={`scm-a11y-fab${open ? ' is-open' : ''}`}
          aria-label="Open Accessibility Options"
          aria-expanded={open}
          aria-controls="scm-a11y-panel"
          title="Accessibility Options (ADA / WCAG)"
          onClick={() => setOpen((prev) => !prev)}
        >
          <svg
            viewBox="0 0 24 24"
            width="26"
            height="26"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="12" cy="4.5" r="2.1" />
            <path d="M19.5 8.5h-15a1 1 0 0 0 0 2h4.75v3.2l-1.9 5.95a1 1 0 0 0 1.9.62L11 15.2h2l1.75 5.07a1 1 0 1 0 1.9-.62l-1.9-5.95V10.5h4.75a1 1 0 0 0 0-2z" />
          </svg>
        </button>

        {open && (
          <div
            id="scm-a11y-panel"
            ref={panelRef}
            className="scm-a11y-panel"
            role="dialog"
            aria-label="Accessibility Controls"
          >
            <div className="scm-a11y-head">
              <div>
                <strong>Accessibility Controls</strong>
                <small>Seth Peter Clark Music · ADA &amp; WCAG Tools</small>
              </div>
              <button
                type="button"
                className="scm-a11y-close"
                aria-label="Close accessibility menu"
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="scm-a11y-body">
              <div className="scm-a11y-group">
                <div className="scm-a11y-label">
                  <Type size={15} />
                  <span>Text Size</span>
                  <strong>{prefs.fontScale}%</strong>
                </div>
                <div className="scm-a11y-stepper">
                  <button
                    type="button"
                    onClick={() => stepFont(-1)}
                    disabled={prefs.fontScale <= FONT_STEPS[0]}
                    aria-label="Decrease text size"
                  >
                    <Minus size={15} /> Smaller
                  </button>
                  <button
                    type="button"
                    onClick={() => stepFont(1)}
                    disabled={
                      prefs.fontScale >= FONT_STEPS[FONT_STEPS.length - 1]
                    }
                    aria-label="Increase text size"
                  >
                    <Plus size={15} /> Larger
                  </button>
                </div>
              </div>

              <div className="scm-a11y-group">
                <div className="scm-a11y-label">
                  <ZoomIn size={15} />
                  <span>Page Magnifier</span>
                  <strong>{prefs.zoomScale}%</strong>
                </div>
                <div className="scm-a11y-stepper">
                  <button
                    type="button"
                    onClick={() => stepZoom(-1)}
                    disabled={prefs.zoomScale <= ZOOM_STEPS[0]}
                    aria-label="Zoom out"
                  >
                    <Minus size={15} /> Zoom Out
                  </button>
                  <button
                    type="button"
                    onClick={() => stepZoom(1)}
                    disabled={
                      prefs.zoomScale >= ZOOM_STEPS[ZOOM_STEPS.length - 1]
                    }
                    aria-label="Zoom in"
                  >
                    <Plus size={15} /> Magnify
                  </button>
                </div>
              </div>

              <div className="scm-a11y-group">
                <div className="scm-a11y-label">
                  <Contrast size={15} />
                  <span>Vision &amp; Color Modes</span>
                </div>
                <div className="scm-a11y-grid">
                  {(
                    [
                      ['default', 'Default'],
                      ['high-contrast', 'High Contrast'],
                      ['dark-contrast', 'Dark Mode'],
                      ['grayscale', 'Grayscale'],
                      ['deuteranopia', 'Red-Green Safe'],
                      ['tritanopia', 'Blue-Yellow Safe'],
                    ] as [ColorMode, string][]
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      className={`scm-a11y-chip${prefs.colorMode === mode ? ' active' : ''}`}
                      aria-pressed={prefs.colorMode === mode}
                      onClick={() =>
                        setPrefs((p) => ({ ...p, colorMode: mode }))
                      }
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="scm-a11y-group">
                <div className="scm-a11y-label">
                  <Eye size={15} />
                  <span>Reading &amp; Focus Aids</span>
                </div>
                <div className="scm-a11y-grid">
                  <button
                    type="button"
                    className={`scm-a11y-chip${prefs.readableSpacing ? ' active' : ''}`}
                    aria-pressed={prefs.readableSpacing}
                    onClick={() =>
                      setPrefs((p) => ({
                        ...p,
                        readableSpacing: !p.readableSpacing,
                      }))
                    }
                  >
                    Readable Spacing
                  </button>
                  <button
                    type="button"
                    className={`scm-a11y-chip${prefs.highlightLinks ? ' active' : ''}`}
                    aria-pressed={prefs.highlightLinks}
                    onClick={() =>
                      setPrefs((p) => ({
                        ...p,
                        highlightLinks: !p.highlightLinks,
                      }))
                    }
                  >
                    <Link2 size={13} /> Highlight Links
                  </button>
                  <button
                    type="button"
                    className={`scm-a11y-chip${prefs.readingGuide ? ' active' : ''}`}
                    aria-pressed={prefs.readingGuide}
                    onClick={() =>
                      setPrefs((p) => ({
                        ...p,
                        readingGuide: !p.readingGuide,
                      }))
                    }
                  >
                    Reading Guide
                  </button>
                  <button
                    type="button"
                    className={`scm-a11y-chip${prefs.pauseAnimations ? ' active' : ''}`}
                    aria-pressed={prefs.pauseAnimations}
                    onClick={() =>
                      setPrefs((p) => ({
                        ...p,
                        pauseAnimations: !p.pauseAnimations,
                      }))
                    }
                  >
                    <PauseCircle size={13} /> Pause Motion
                  </button>
                </div>
              </div>

              {speechSupported && (
                <div className="scm-a11y-group">
                  <div className="scm-a11y-label">
                    <Volume2 size={15} />
                    <span>Screen Reader (Audio)</span>
                  </div>
                  <div className="scm-a11y-stepper">
                    {speaking ? (
                      <button
                        type="button"
                        className="scm-a11y-stop"
                        onClick={stopSpeech}
                      >
                        <Square size={14} /> Stop Reading
                      </button>
                    ) : (
                      <button type="button" onClick={readPageAloud}>
                        <Volume2 size={14} /> Read Page
                      </button>
                    )}
                    <button
                      type="button"
                      className={clickToRead ? 'active' : ''}
                      aria-pressed={clickToRead}
                      onClick={() => {
                        if (clickToRead) stopSpeech();
                        setClickToRead((prev) => !prev);
                      }}
                    >
                      {clickToRead ? 'Click-to-Read: ON' : 'Click-to-Read'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="scm-a11y-foot">
              <button
                type="button"
                className="scm-a11y-reset"
                onClick={resetAll}
              >
                <RotateCcw size={14} /> Reset All Settings
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
