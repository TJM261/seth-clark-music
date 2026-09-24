import { useEffect, useMemo, useRef } from 'react';
import guitar from '@assets/Pasted--style-import-url-https-fonts-googleapis-com-css2-famil_1790213585225.txt?raw';
import promethean from '@assets/Pasted--style-import-url-https-fonts-googleapis-com-css2-famil_1790213637756.txt?raw';
import mantis from '@assets/Pasted--Mantis-album-page-Joomla-SP-Page-Builder-body-HTML-sty_1790213619200.txt?raw';
import mammals from '@assets/Pasted--Electronica-For-Mammals-album-page-Joomla-SP-Page-Buil_1790213604634.txt?raw';

export type AlbumName = 'guitar' | 'promethean' | 'mantis' | 'mammals';

const sources: Record<AlbumName, string> = { guitar, promethean, mantis, mammals };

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

    return () => {
      host.querySelectorAll('iframe').forEach((frame) => frame.removeAttribute('src'));
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [page]);

  return <div ref={container} dangerouslySetInnerHTML={{ __html: page.html }} />;
}