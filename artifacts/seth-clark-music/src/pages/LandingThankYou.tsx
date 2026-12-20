import { Link, useRoute } from 'wouter';
import { ArrowRight, CheckCircle2, Download } from 'lucide-react';
import { LANDING_PAGE_BY_SLUG } from '@/data/landing-pages';
import '../styles/resources.css';

export default function LandingThankYou() {
  const [, params] = useRoute('/thank-you/:slug');
  const slug = params?.slug ?? '';
  const page = LANDING_PAGE_BY_SLUG[slug];

  return (
    <div className="res-page">
      <section className="res-section" style={{ paddingTop: 68, paddingBottom: 84 }}>
        <div className="res-shell">
          <div className="lp-thankyou-card">
            <div className="lp-thankyou-icon" aria-hidden="true">
              <CheckCircle2 size={28} />
            </div>
            <span className="lp-section-kicker">
              {page ? page.title : 'Seth Peter Clark Music'}
            </span>
            <h1>{page ? page.thankYouHeading : 'Thank you for reaching out.'}</h1>
            <p>
              {page
                ? page.thankYouBody
                : 'Your submission has been recorded. Explore Seth Peter Clark’s acoustic guitar and electronic albums below.'}
            </p>

            {page?.downloadUrl && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 12,
                  justifyContent: 'center',
                  marginBottom: 28,
                }}
              >
                <a
                  href={page.downloadUrl}
                  download
                  className="res-btn"
                  style={{
                    background: '#edbf8b',
                    color: '#230c28',
                    borderColor: '#d7a977',
                    fontWeight: 700,
                    padding: '14px 24px',
                  }}
                >
                  <Download size={18} aria-hidden="true" />
                  <span>{page.downloadLabel || 'Download PDF Guide'}</span>
                </a>
                {page.secondaryDownloadUrl && (
                  <a
                    href={page.secondaryDownloadUrl}
                    download
                    className="res-btn res-btn--ghost"
                    style={{
                      borderColor: 'rgba(43, 16, 47, 0.25)',
                      color: '#2b102f',
                      fontWeight: 700,
                      padding: '14px 22px',
                    }}
                  >
                    <Download size={18} aria-hidden="true" />
                    <span>{page.secondaryDownloadLabel || 'Download Press Kit ZIP'}</span>
                  </a>
                )}
              </div>
            )}

            {page && page.featuredTracks.length > 0 && (
              <div
                className="lp-track-list"
                style={{ textAlign: 'left', marginBottom: 28 }}
              >
                {page.featuredTracks.map((track) => (
                  <Link
                    key={track.href}
                    href={track.href}
                    className="lp-track-item"
                  >
                    <div>
                      <span className="lp-track-title">{track.title}</span>
                      <span className="lp-track-meta">
                        {track.album} · {track.note}
                      </span>
                    </div>
                    <ArrowRight size={16} color="#2b102f" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 12,
              }}
            >
              <Link href="/albums" className="res-btn res-btn--dark">
                Explore All Albums
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/resources" className="res-btn">
                Back to All Resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
