import { useEffect, useState } from 'react';
import { Link, useRoute } from 'wouter';
import '../styles/admin.css';

export default function GoRedirect() {
  const [, params] = useRoute('/go/:slug');
  const slug = params?.slug ?? '';
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) {
      setNotFound(true);
      return;
    }

    let active = true;
    fetch(`${import.meta.env.BASE_URL}api/go/${encodeURIComponent(slug)}?format=json`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data?.ok && typeof data.targetUrl === 'string') {
          try {
            const parsed = new URL(data.targetUrl);
            const isSameSite =
              parsed.hostname === 'sethpeterclarkmusic.com' ||
              parsed.hostname === 'www.sethpeterclarkmusic.com' ||
              parsed.hostname === window.location.hostname;
            if (isSameSite) {
              // Preserve current origin (works in both dev preview and live domain)
              window.location.replace(
                `${window.location.origin}${parsed.pathname}${parsed.search}${parsed.hash}`,
              );
              return;
            }
          } catch {
            // Fall through to raw URL
          }
          window.location.replace(data.targetUrl);
          return;
        }
        setNotFound(true);
      })
      .catch(() => {
        if (active) setNotFound(true);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <div id="scm-admin-root">
      <section className="portal-loading-section">
        <div className="portal-loading-card">
          <span className="portal-kicker portal-kicker--dark">
            Seth Peter Clark Music
          </span>
          {notFound ? (
            <>
              <h1>Link not found</h1>
              <p style={{ marginBottom: 20 }}>
                That short link isn’t active. Explore Seth’s albums below.
              </p>
              <Link href="/albums" className="portal-btn">
                Explore All Albums
              </Link>
            </>
          ) : (
            <>
              <h1>Redirecting…</h1>
              <p>Taking you to the listening page now.</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
