import { useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'wouter';
import guitar from '@assets/Pasted--style-import-url-https-fonts-googleapis-com-css2-famil_1790213585225.txt?raw';
import promethean from '@assets/Pasted--style-import-url-https-fonts-googleapis-com-css2-famil_1790213637756.txt?raw';
import mantis from '@assets/Pasted--Mantis-album-page-Joomla-SP-Page-Builder-body-HTML-sty_1790213619200.txt?raw';
import mammals from '@assets/Pasted--Electronica-For-Mammals-album-page-Joomla-SP-Page-Buil_1790213604634.txt?raw';
import { ALBUM_TRACKS, type AlbumName } from '../data/album-tracks';

export type { AlbumName };

const sources: Record<AlbumName, string> = { guitar, promethean, mantis, mammals };

interface AlbumCtaTile {
  kicker: string;
  title: string;
  body: string;
  ctaLabel: string;
  href: string;
  variant: 'mantis' | 'guitar-primary' | 'guitar-secondary';
  mosaicTailIndex?: number;
}

interface MosaicConfig {
  coverUrl: string;
  mode?: 'mosaic' | 'uniform';
  cols: number;
  rows: number;
  totalTracks: number;
  cardSelector: string;
  thumbSelector: string;
  numberSelector: string;
  gridSelector: string;
  ctaTiles?: AlbumCtaTile[];
}

const MOSAIC_CONFIG: Partial<Record<AlbumName, MosaicConfig>> = {
  promethean: {
    coverUrl:
      '/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg',
    cols: 4,
    rows: 6,
    totalTracks: 23,
    cardSelector: '.pc-card',
    thumbSelector: '.pc-thumb',
    numberSelector: '.pc-number',
    gridSelector: '.pc-grid',
  },
  mantis: {
    coverUrl:
      '/images/seth-clark-music-album-cover-mantis.jpg',
    cols: 4,
    rows: 4,
    totalTracks: 15,
    cardSelector: '.ma-card',
    thumbSelector: '.ma-thumb',
    numberSelector: '.ma-number',
    gridSelector: '.ma-grid',
    ctaTiles: [
      {
        kicker: '',
        title: '',
        body: '',
        ctaLabel: 'Find out more →',
        href: '/albums',
        variant: 'mantis',
        mosaicTailIndex: 15,
      },
    ],
  },
  guitar: {
    coverUrl: '/images/guitar-art/guitar-wide-landscape.jpg',
    mode: 'uniform',
    cols: 4,
    rows: 4,
    totalTracks: 14,
    cardSelector: '.angsf-card',
    thumbSelector: '.angsf-thumb',
    numberSelector: '.angsf-number',
    gridSelector: '.angsf-grid',
    ctaTiles: [
      {
        kicker: 'FINGERSTYLE GUIDE',
        title: 'Get the Fingerstyle Listening Pack',
        body: 'Explore tuning notes, behind-the-song stories, and listening guides for Seth’s acoustic works.',
        ctaLabel: 'Listening pack →',
        href: '/fingerstyle-listening-pack',
        variant: 'guitar-secondary',
      },
      {
        kicker: 'FIND OUT MORE',
        title: 'Listen to my other albums',
        body: 'Explore all four acoustic and electronic collections by Seth Peter Clark.',
        ctaLabel: 'All albums →',
        href: '/albums',
        variant: 'guitar-primary',
      },
    ],
  },
};

const MOSAIC_STYLE_ID = 'scm-album-mosaic-styles';

const MOSAIC_STYLES = `
    .pc-card,
    .ma-card,
    .angsf-card {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: stretch;
    }
    .pc-thumb,
    .ma-thumb,
    .angsf-thumb {
      width: 100%;
      flex-shrink: 0;
    }
    .scm-mosaic-thumb {
      overflow: hidden;
      position: relative;
    }
    .scm-mosaic-slice {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      background-repeat: no-repeat;
      transition: transform 0.45s ease, filter 0.3s ease;
    }
    button:hover .scm-mosaic-slice,
    a:hover .scm-mosaic-slice {
      transform: scale(1.06);
      filter: saturate(1.12);
    }
    .scm-cta-tile {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: flex-start;
      gap: 18px;
      padding: 22px;
      border-radius: 18px;
      text-decoration: none;
      transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
      min-height: 220px;
      box-sizing: border-box;
    }
    .scm-cta-tile:hover {
      transform: translateY(-4px);
    }
    .scm-cta-kicker {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    .scm-cta-kicker::before {
      content: '';
      width: 18px;
      height: 2px;
      border-radius: 99px;
      background: currentColor;
    }
    .scm-cta-title {
      margin: 0 0 8px;
      font-size: 1.24rem;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }
    .scm-cta-body {
      margin: 0;
      font-size: 0.86rem;
      line-height: 1.55;
    }
    .scm-cta-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 9px 16px;
      border-radius: 999px;
      font-size: 0.82rem;
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    /* Mantis dark forest + chartreuse CTA */
    .scm-cta-tile--mantis {
      background: linear-gradient(155deg, rgba(24, 44, 26, 0.96) 0%, rgba(12, 24, 15, 0.98) 100%);
      border: 1px solid rgba(169, 212, 93, 0.34);
      color: #f3f8ec;
      box-shadow: 0 18px 40px rgba(4, 10, 6, 0.45);
    }
    .scm-cta-tile--mantis:hover {
      border-color: rgba(169, 212, 93, 0.7);
      box-shadow: 0 24px 48px rgba(4, 10, 6, 0.58);
    }
    .scm-cta-tile--mantis .scm-cta-kicker { color: #b7e26e; }
    .scm-cta-tile--mantis .scm-cta-body { color: rgba(235, 245, 224, 0.78); }
    .scm-cta-tile--mantis .scm-cta-pill {
      background: #a9d45d;
      color: #0e1c11;
    }
    .scm-cta-tile--mosaic-tail {
      padding: 0;
      gap: 0;
      min-height: 0;
      overflow: hidden;
      justify-content: flex-start;
      align-items: stretch;
    }
    .scm-cta-mosaic-footer {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px 18px;
    }
    /* Guitar warm parchment + espresso CTA */
    .scm-cta-tile--guitar-primary {
      background: linear-gradient(155deg, #3e281d 0%, #271811 100%);
      border: 1px solid rgba(196, 146, 104, 0.42);
      color: #fcf7f1;
      box-shadow: 0 16px 34px rgba(52, 33, 22, 0.16);
    }
    .scm-cta-tile--guitar-primary:hover {
      border-color: #d7a977;
      box-shadow: 0 22px 42px rgba(52, 33, 22, 0.24);
    }
    .scm-cta-tile--guitar-primary .scm-cta-kicker { color: #e6be94; }
    .scm-cta-tile--guitar-primary .scm-cta-body { color: rgba(252, 244, 235, 0.8); }
    .scm-cta-tile--guitar-primary .scm-cta-pill {
      background: #e6be94;
      color: #271811;
    }
    .scm-cta-tile--guitar-secondary {
      background: linear-gradient(155deg, #fbf6f0 0%, #f1e5d8 100%);
      border: 1px solid rgba(139, 94, 60, 0.32);
      color: #2f2017;
      box-shadow: 0 14px 30px rgba(72, 46, 30, 0.1);
    }
    .scm-cta-tile--guitar-secondary:hover {
      border-color: #8b5e3c;
      box-shadow: 0 20px 38px rgba(72, 46, 30, 0.16);
    }
    .scm-cta-tile--guitar-secondary .scm-cta-kicker { color: #8b5e3c; }
    .scm-cta-tile--guitar-secondary .scm-cta-body { color: #5b4537; }
    .scm-cta-tile--guitar-secondary .scm-cta-pill {
      background: #6c4328;
      color: #fffaf4;
    }
  `;

function ensureMosaicStyles() {
  let style = document.getElementById(MOSAIC_STYLE_ID) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement('style');
    style.id = MOSAIC_STYLE_ID;
    document.head.appendChild(style);
  }
  style.textContent = MOSAIC_STYLES;
}

function applyMosaicSlices(host: HTMLElement, config: MosaicConfig) {
  const cards = host.querySelectorAll<HTMLElement>(config.cardSelector);
  cards.forEach((card, domIdx) => {
    const thumb = card.querySelector<HTMLElement>(config.thumbSelector);
    if (!thumb || thumb.dataset.mosaicApplied === '1') return;

    if (config.mode === 'uniform') {
      const existingSlice = thumb.querySelector('.scm-mosaic-slice');
      if (existingSlice) existingSlice.remove();
      const existingImg = thumb.querySelector('img');
      if (existingImg) {
        existingImg.src = config.coverUrl;
        existingImg.alt = '';
      } else {
        const img = document.createElement('img');
        img.loading = 'lazy';
        img.alt = '';
        img.src = config.coverUrl;
        thumb.prepend(img);
      }
      thumb.dataset.mosaicApplied = '1';
      return;
    }

    let idx = domIdx;
    if (card.dataset.index !== undefined && card.dataset.index !== '') {
      const parsed = Number(card.dataset.index);
      if (Number.isInteger(parsed) && parsed >= 0) idx = parsed;
    } else {
      const numText = card.querySelector(config.numberSelector)?.textContent || '';
      const match = numText.match(/(\d+)/);
      if (match) {
        const parsed = Number(match[1]) - 1;
        if (Number.isInteger(parsed) && parsed >= 0) idx = parsed;
      }
    }

    const col = idx % config.cols;
    const row = Math.min(Math.floor(idx / config.cols), config.rows - 1);
    const posX = config.cols > 1 ? (col / (config.cols - 1)) * 100 : 0;
    const posY = config.rows > 1 ? (row / (config.rows - 1)) * 100 : 0;

    // Remove the repeated YouTube thumbnail image and insert the exact cover slice
    const existingImg = thumb.querySelector('img');
    if (existingImg) existingImg.remove();

    thumb.classList.add('scm-mosaic-thumb');
    thumb.dataset.mosaicApplied = '1';

    const slice = document.createElement('div');
    slice.className = 'scm-mosaic-slice';
    slice.setAttribute('aria-hidden', 'true');
    slice.style.backgroundImage = `url("${config.coverUrl}")`;
    slice.style.backgroundSize = `${config.cols * 100}% ${config.rows * 100}%`;
    slice.style.backgroundPosition = `${posX.toFixed(4)}% ${posY.toFixed(4)}%`;
    thumb.prepend(slice);
  });

  // Append CTA tiles to fill open bottom-right grid slots when showing the full tracklist
  if (config.ctaTiles && config.ctaTiles.length > 0) {
    const gridEl = host.querySelector<HTMLElement>(config.gridSelector);
    if (gridEl) {
      const existingCtas = gridEl.querySelectorAll('.scm-cta-tile');
      const showFullGrid = cards.length === config.totalTracks;
      if (!showFullGrid && existingCtas.length > 0) {
        existingCtas.forEach((el) => el.remove());
      } else if (showFullGrid && existingCtas.length === 0) {
        for (const tile of config.ctaTiles) {
          const a = document.createElement('a');
          a.href = tile.href;

          if (tile.mosaicTailIndex !== undefined) {
            const thumbClassName = config.thumbSelector.replace(/^\./, '');
            const idx = tile.mosaicTailIndex;
            const col = idx % config.cols;
            const row = Math.min(Math.floor(idx / config.cols), config.rows - 1);
            const posX = config.cols > 1 ? (col / (config.cols - 1)) * 100 : 0;
            const posY = config.rows > 1 ? (row / (config.rows - 1)) * 100 : 0;

            a.className = `scm-cta-tile scm-cta-tile--${tile.variant} scm-cta-tile--mosaic-tail`;
            a.setAttribute('aria-label', tile.ctaLabel);

            const thumb = document.createElement('div');
            thumb.className = `${thumbClassName} scm-mosaic-thumb`;
            const slice = document.createElement('div');
            slice.className = 'scm-mosaic-slice';
            slice.setAttribute('aria-hidden', 'true');
            slice.style.backgroundImage = `url("${config.coverUrl}")`;
            slice.style.backgroundSize = `${config.cols * 100}% ${config.rows * 100}%`;
            slice.style.backgroundPosition = `${posX.toFixed(4)}% ${posY.toFixed(4)}%`;
            thumb.append(slice);

            const footer = document.createElement('div');
            footer.className = 'scm-cta-mosaic-footer';
            const pill = document.createElement('span');
            pill.className = 'scm-cta-pill';
            pill.textContent = tile.ctaLabel;
            footer.append(pill);

            a.append(thumb, footer);
            gridEl.appendChild(a);
            continue;
          }

          a.className = `scm-cta-tile scm-cta-tile--${tile.variant}`;

          const top = document.createElement('div');
          const kicker = document.createElement('span');
          kicker.className = 'scm-cta-kicker';
          kicker.textContent = tile.kicker;

          const h3 = document.createElement('h3');
          h3.className = 'scm-cta-title';
          h3.textContent = tile.title;

          const p = document.createElement('p');
          p.className = 'scm-cta-body';
          p.textContent = tile.body;

          top.append(kicker, h3, p);

          const pill = document.createElement('span');
          pill.className = 'scm-cta-pill';
          pill.textContent = tile.ctaLabel;

          a.append(top, pill);
          gridEl.appendChild(a);
        }
      }
    }
  }
}

function escHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

interface GridTemplateConfig {
  gridId: string;
  prefix: string;
  numberLabel: (idx: number) => string;
  ariaTitle: (idx: number, title: string) => string;
  includeDataIndex?: boolean;
  includePrometheanCta?: boolean;
}

const GRID_TEMPLATE: Record<AlbumName, GridTemplateConfig> = {
  promethean: {
    gridId: 'pcGrid',
    prefix: 'pc',
    numberLabel: (idx) => `Track ${idx + 1}`,
    ariaTitle: (idx, title) => `${idx + 1}. ${title}`,
    includeDataIndex: true,
    includePrometheanCta: true,
  },
  guitar: {
    gridId: 'angsfGrid',
    prefix: 'angsf',
    numberLabel: (idx) => `Composition ${String(idx + 1).padStart(2, '0')}`,
    ariaTitle: (idx, title) => `${idx + 1}. ${title}`,
  },
  mantis: {
    gridId: 'maGrid',
    prefix: 'ma',
    numberLabel: (idx) => `Composition ${String(idx + 1).padStart(2, '0')}`,
    ariaTitle: (_idx, title) => title,
  },
  mammals: {
    gridId: 'efmGrid',
    prefix: 'efm',
    numberLabel: (idx) => `Pre-release ${String(idx + 1).padStart(2, '0')}`,
    ariaTitle: (_idx, title) => title,
  },
};

function buildPreRenderedGridHtml(album: AlbumName): string {
  const cfg = GRID_TEMPLATE[album];
  const mosaic = MOSAIC_CONFIG[album];
  const tracks = ALBUM_TRACKS[album];
  const parts: string[] = [];

  tracks.forEach((track, idx) => {
    const dataIndexAttr = cfg.includeDataIndex ? ` data-index="${idx}"` : '';
    const ariaLabel = escHtml(`Play ${cfg.ariaTitle(idx, track.title)}`);
    const numberText = escHtml(cfg.numberLabel(idx));
    const titleText = escHtml(track.title);

    let thumbInner: string;
    let thumbClass = `${cfg.prefix}-thumb`;
    let thumbDataAttr = '';

    if (mosaic && mosaic.mode === 'uniform') {
      thumbDataAttr = ' data-mosaic-applied="1"';
      thumbInner = `<img loading="lazy" alt="" src="${escHtml(mosaic.coverUrl)}" /><span class="${cfg.prefix}-play" aria-hidden="true">▶</span>`;
    } else if (mosaic) {
      const col = idx % mosaic.cols;
      const row = Math.min(Math.floor(idx / mosaic.cols), mosaic.rows - 1);
      const posX = mosaic.cols > 1 ? (col / (mosaic.cols - 1)) * 100 : 0;
      const posY = mosaic.rows > 1 ? (row / (mosaic.rows - 1)) * 100 : 0;
      thumbClass += ' scm-mosaic-thumb';
      thumbDataAttr = ' data-mosaic-applied="1"';
      const sliceStyle = `background-image:url(&quot;${escHtml(mosaic.coverUrl)}&quot;);background-size:${mosaic.cols * 100}% ${mosaic.rows * 100}%;background-position:${posX.toFixed(4)}% ${posY.toFixed(4)}%`;
      thumbInner = `<div class="scm-mosaic-slice" aria-hidden="true" style="${sliceStyle}"></div><span class="${cfg.prefix}-play" aria-hidden="true">▶</span>`;
    } else {
      const thumbUrl = `https://i.ytimg.com/vi/${escHtml(track.id)}/hqdefault.jpg`;
      thumbInner = `<img loading="lazy" alt="" src="${thumbUrl}" /><span class="${cfg.prefix}-play" aria-hidden="true">▶</span>`;
    }

    const creditHtml = track.credit
      ? `<span class="${cfg.prefix}-credit">${escHtml(track.credit)}</span>`
      : '';

    parts.push(
      `<button type="button" class="${cfg.prefix}-card"${dataIndexAttr} aria-label="${ariaLabel}">` +
        `<div class="${thumbClass}"${thumbDataAttr}>${thumbInner}</div>` +
        `<div class="${cfg.prefix}-card-copy">` +
        `<span class="${cfg.prefix}-number">${numberText}</span>` +
        `<h3 class="${cfg.prefix}-title">${titleText}</h3>` +
        creditHtml +
        `</div>` +
        `</button>`,
    );
  });

  if (cfg.includePrometheanCta) {
    parts.push(
      `<a href="/albums" class="pc-card pc-card-cta" aria-label="Listen to my other albums — visit the main Albums page">` +
        `<div>` +
        `<span class="pc-card-cta-kicker">Find Out More</span>` +
        `<h3 class="pc-card-cta-title">Listen to my other albums</h3>` +
        `<p class="pc-card-cta-desc">Explore all four acoustic and electronic collections by Seth Peter Clark.</p>` +
        `</div>` +
        `<span class="pc-card-cta-action">All albums →</span>` +
        `</a>`,
    );
  }

  if (mosaic?.ctaTiles) {
    for (const tile of mosaic.ctaTiles) {
      if (tile.mosaicTailIndex !== undefined) {
        const idx = tile.mosaicTailIndex;
        const col = idx % mosaic.cols;
        const row = Math.min(Math.floor(idx / mosaic.cols), mosaic.rows - 1);
        const posX = mosaic.cols > 1 ? (col / (mosaic.cols - 1)) * 100 : 0;
        const posY = mosaic.rows > 1 ? (row / (mosaic.rows - 1)) * 100 : 0;
        const sliceStyle = `background-image:url(&quot;${escHtml(mosaic.coverUrl)}&quot;);background-size:${mosaic.cols * 100}% ${mosaic.rows * 100}%;background-position:${posX.toFixed(4)}% ${posY.toFixed(4)}%`;
        parts.push(
          `<a href="${escHtml(tile.href)}" class="scm-cta-tile scm-cta-tile--${escHtml(tile.variant)} scm-cta-tile--mosaic-tail" aria-label="${escHtml(tile.ctaLabel)}">` +
            `<div class="${cfg.prefix}-thumb scm-mosaic-thumb"><div class="scm-mosaic-slice" aria-hidden="true" style="${sliceStyle}"></div></div>` +
            `<div class="scm-cta-mosaic-footer"><span class="scm-cta-pill">${escHtml(tile.ctaLabel)}</span></div>` +
            `</a>`,
        );
        continue;
      }
      parts.push(
        `<a href="${escHtml(tile.href)}" class="scm-cta-tile scm-cta-tile--${escHtml(tile.variant)}">` +
          `<div>` +
          `<span class="scm-cta-kicker">${escHtml(tile.kicker)}</span>` +
          `<h3 class="scm-cta-title">${escHtml(tile.title)}</h3>` +
          `<p class="scm-cta-body">${escHtml(tile.body)}</p>` +
          `</div>` +
          `<span class="scm-cta-pill">${escHtml(tile.ctaLabel)}</span>` +
          `</a>`,
      );
    }
  }

  return parts.join('');
}

function prepareSource(album: AlbumName, source: string) {
  const scriptMatch = source.match(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/i);
  if (!scriptMatch) throw new Error('Album page has no track interaction script.');

  const cfg = GRID_TEMPLATE[album];
  const preRenderedGrid = buildPreRenderedGridHtml(album);
  const gridPattern = new RegExp(
    `(<div[^>]*\\bid="${cfg.gridId}"[^>]*>)\\s*<\\/div>`,
    'i',
  );

  let html = source
    .replace(/<script(?:\s[^>]*)?>[\s\S]*?<\/script>/gi, '')
    .replace(/href="https:\/\/sethclarkmusic\.com\/albums\/electronica-for-mammals"/g, 'href="/albums/electronica-for-mammals"')
    .replace(gridPattern, `$1${preRenderedGrid}</div>`);

  if (MOSAIC_CONFIG[album]) {
    html = `<style>${MOSAIC_STYLES}</style>\n${html}`;
  }

  // Each supplied album script is scoped to its own root. Move its Escape
  // listener there too, so navigating between album pages cannot retain stale
  // document listeners from previously mounted pages.
  const script = scriptMatch[1]
    .replace(/document\.addEventListener\(\s*'keydown'/g, "root.addEventListener('keydown'")
    .replace(/grid\.innerHTML\s*=\s*''\s*;/g, 'grid.replaceChildren();');

  return { html, script };
}

export default function AlbumPage({ album }: { album: AlbumName }) {
  const container = useRef<HTMLDivElement>(null);
  const [, setLocation] = useLocation();
  const page = useMemo(() => prepareSource(album, sources[album]), [album]);

  useEffect(() => {
    const host = container.current;
    if (!host) return;

    // Scripts inserted via innerHTML are inert. These are the supplied,
    // project-owned scripts; execute them after their markup has mounted.
    const script = document.createElement('script');
    script.textContent = page.script;
    host.appendChild(script);
    script.remove();

    // Apply album-cover mosaic slices for supported albums (Promethean, Mantis, Guitar)
    const mosaicConfig = MOSAIC_CONFIG[album];
    let observer: MutationObserver | null = null;
    if (mosaicConfig) {
      ensureMosaicStyles();
      applyMosaicSlices(host, mosaicConfig);
      const gridEl = host.querySelector(mosaicConfig.gridSelector);
      if (gridEl) {
        observer = new MutationObserver(() => {
          applyMosaicSlices(host, mosaicConfig);
        });
        observer.observe(gridEl, { childList: true });
      }
    }

    const handleInternalClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor || anchor.target === '_blank') return;
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('/') && !href.startsWith('//')) {
        event.preventDefault();
        setLocation(href);
      }
    };

    host.addEventListener('click', handleInternalClick);

    return () => {
      observer?.disconnect();
      host.removeEventListener('click', handleInternalClick);
      host.querySelectorAll('iframe').forEach((frame) => frame.removeAttribute('src'));
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [album, page, setLocation]);

  return (
    <div
      ref={container}
      style={{ position: 'relative', zIndex: 5 }}
      dangerouslySetInnerHTML={{ __html: page.html }}
    />
  );
}
