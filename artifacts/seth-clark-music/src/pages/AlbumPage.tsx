import { useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'wouter';
import guitar from '@assets/Pasted--style-import-url-https-fonts-googleapis-com-css2-famil_1790213585225.txt?raw';
import promethean from '@assets/Pasted--style-import-url-https-fonts-googleapis-com-css2-famil_1790213637756.txt?raw';
import mantis from '@assets/Pasted--Mantis-album-page-Joomla-SP-Page-Builder-body-HTML-sty_1790213619200.txt?raw';
import mammals from '@assets/Pasted--Electronica-For-Mammals-album-page-Joomla-SP-Page-Buil_1790213604634.txt?raw';

export type AlbumName = 'guitar' | 'promethean' | 'mantis' | 'mammals';

const sources: Record<AlbumName, string> = { guitar, promethean, mantis, mammals };

interface MosaicConfig {
  coverUrl: string;
  cols: number;
  rows: number;
  cardSelector: string;
  thumbSelector: string;
  numberSelector: string;
  gridSelector: string;
}

const MOSAIC_CONFIG: Partial<Record<AlbumName, MosaicConfig>> = {
  promethean: {
    coverUrl:
      'https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg',
    cols: 4,
    rows: 6,
    cardSelector: '.pc-card',
    thumbSelector: '.pc-thumb',
    numberSelector: '.pc-number',
    gridSelector: '.pc-grid',
  },
  mantis: {
    coverUrl:
      'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg',
    cols: 4,
    rows: 4,
    cardSelector: '.ma-card',
    thumbSelector: '.ma-thumb',
    numberSelector: '.ma-number',
    gridSelector: '.ma-grid',
  },
  guitar: {
    coverUrl:
      'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-all-new-good-songs-for-guitar.jpg',
    cols: 4,
    rows: 4,
    cardSelector: '.angsf-card',
    thumbSelector: '.angsf-thumb',
    numberSelector: '.angsf-number',
    gridSelector: '.angsf-grid',
  },
};

const MOSAIC_STYLE_ID = 'scm-album-mosaic-styles';

function ensureMosaicStyles() {
  if (document.getElementById(MOSAIC_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = MOSAIC_STYLE_ID;
  style.textContent = `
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
    button:hover .scm-mosaic-slice {
      transform: scale(1.06);
      filter: saturate(1.12);
    }
  `;
  document.head.appendChild(style);
}

function applyMosaicSlices(host: HTMLElement, config: MosaicConfig) {
  const cards = host.querySelectorAll<HTMLElement>(config.cardSelector);
  cards.forEach((card, domIdx) => {
    const thumb = card.querySelector<HTMLElement>(config.thumbSelector);
    if (!thumb || thumb.dataset.mosaicApplied === '1') return;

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
}

function prepareSource(source: string) {
  const scriptMatch = source.match(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/i);
  if (!scriptMatch) throw new Error('Album page has no track interaction script.');

  const html = source
    .replace(/<script(?:\s[^>]*)?>[\s\S]*?<\/script>/gi, '')
    .replace(/(["'(])\/images\//g, '$1https://sethpeterclarkmusic.com/images/')
    .replace(/href="https:\/\/sethclarkmusic\.com\/albums\/electronica-for-mammals"/g, 'href="/albums/electronica-for-mammals"');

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
  const page = useMemo(() => prepareSource(sources[album]), [album]);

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

  return <div ref={container} dangerouslySetInnerHTML={{ __html: page.html }} />;
}
