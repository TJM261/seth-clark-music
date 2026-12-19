import { useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Headphones,
  Sparkles,
} from 'lucide-react';
import {
  LANDING_PAGE_BY_PATH,
  LANDING_PAGES,
  type LandingPageConfig,
} from '@/data/landing-pages';
import NotFound from '@/pages/not-found';
import '../styles/resources.css';

export default function LandingPage({
  configOverride,
}: {
  configOverride?: LandingPageConfig;
}) {
  const [location, setLocation] = useLocation();
  const cleanPath =
    location.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const page = configOverride ?? LANDING_PAGE_BY_PATH[cleanPath];

  if (!page) {
    return <NotFound />;
  }

  return (
    <LandingPageView
      key={page.slug}
      page={page}
      onSuccess={(to) => setLocation(to)}
    />
  );
}

function LandingPageView({
  page,
  onSuccess,
}: {
  page: LandingPageConfig;
  onSuccess: (to: string) => void;
}) {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [companyFax, setCompanyFax] = useState('');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formLoadedAtRef = useRef<number>(Date.now());

  function setField(key: string, value: string) {
    setFieldValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const params =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search)
        : new URLSearchParams();

    const fieldLabels: Record<string, string> = {};
    for (const f of page.extraFields) {
      fieldLabels[f.key] = f.label;
    }

    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/landing-lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: page.slug,
          firstName,
          email,
          marketingOptIn,
          fields: fieldValues,
          fieldLabels,
          utmSource: params.get('utm_source') || '',
          utmMedium: params.get('utm_medium') || '',
          utmCampaign: params.get('utm_campaign') || '',
          referrer:
            typeof document !== 'undefined' ? document.referrer || '' : '',
          companyFax,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            'We could not submit your request right now. Please check your entries and try again.',
        );
        return;
      }
      onSuccess(page.thankYouPath);
    } catch {
      setError('Network error while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const relatedPages = LANDING_PAGES.filter((p) => p.slug !== page.slug).slice(
    0,
    3,
  );

  return (
    <div className="res-page">
      <section
        className="res-hero res-hero--visual"
        style={{
          backgroundImage: `linear-gradient(96deg, rgba(22, 9, 28, 0.96) 0%, rgba(43, 16, 47, 0.9) 52%, rgba(22, 9, 28, 0.76) 100%), url("${page.heroImage}")`,
        }}
      >
        <div className="res-shell">
          <div style={{ marginBottom: 14 }}>
            <Link
              href="/resources"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#edbf8b',
                fontSize: '0.82rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              All Listening Resources
            </Link>
          </div>
          <span className="res-hero-kicker">
            <Sparkles size={13} aria-hidden="true" />
            {page.badge} · {page.audienceLabel}
          </span>
          <h1>{page.headline}</h1>
          <p className="res-hero-sub">{page.subtitle}</p>
          <div className="res-hero-actions">
            <a href="#resource-form" className="res-btn">
              {page.ctaLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link href="/albums" className="res-btn res-btn--ghost">
              Explore Albums
            </Link>
          </div>
        </div>
      </section>

      <section className="res-section">
        <div className="res-shell">
          <div className="lp-grid">
            <div>
              <div className="lp-content-card">
                <span className="lp-section-kicker">{page.title}</span>
                <h2>{page.storyHeading}</h2>
                {page.storyParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="lp-content-card">
                <span className="lp-section-kicker">What’s Inside</span>
                <h2>{page.deliverableSummary}</h2>
                <ul className="lp-highlights">
                  {page.highlights.map((item, i) => (
                    <li key={i}>
                      <CheckCircle2 size={18} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {page.featuredTracks.length > 0 && (
                <div className="lp-content-card">
                  <span className="lp-section-kicker">Listen Now</span>
                  <h2>Featured Listening Links</h2>
                  <div className="lp-track-list">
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
                        <Headphones size={18} color="#2b102f" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside id="resource-form" className="lp-form-card">
              <h2>{page.formTitle}</h2>
              <p className="lp-form-sub">{page.formSubtitle}</p>

              <form className="lp-form" onSubmit={handleSubmit}>
                <div className="lp-hp" aria-hidden="true">
                  <label>
                    Company Fax
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={companyFax}
                      onChange={(e) => setCompanyFax(e.target.value)}
                    />
                  </label>
                </div>

                <label className="lp-field">
                  <span>Your Name *</span>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name or full name"
                  />
                </label>

                <label className="lp-field">
                  <span>Email Address *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </label>

                {page.extraFields.map((field) => (
                  <label key={field.key} className="lp-field">
                    <span>
                      {field.label}
                      {field.required ? ' *' : ''}
                    </span>

                    {field.type === 'select' ? (
                      <select
                        required={field.required}
                        value={fieldValues[field.key] ?? ''}
                        onChange={(e) => setField(field.key, e.target.value)}
                      >
                        <option value="">Select an option…</option>
                        {(field.options ?? []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        rows={3}
                        required={field.required}
                        value={fieldValues[field.key] ?? ''}
                        onChange={(e) => setField(field.key, e.target.value)}
                        placeholder={field.placeholder ?? ''}
                      />
                    ) : (
                      <input
                        type="text"
                        required={field.required}
                        value={fieldValues[field.key] ?? ''}
                        onChange={(e) => setField(field.key, e.target.value)}
                        placeholder={field.placeholder ?? ''}
                      />
                    )}
                  </label>
                ))}

                <label className="lp-checkbox">
                  <input
                    type="checkbox"
                    checked={marketingOptIn}
                    onChange={(e) => setMarketingOptIn(e.target.checked)}
                  />
                  <span>{page.optInLabel}</span>
                </label>

                {error && (
                  <div className="lp-error" role="alert">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="res-btn"
                  disabled={submitting}
                  style={{ width: '100%' }}
                >
                  {submitting ? 'Sending…' : page.ctaLabel}
                  {!submitting && <ArrowRight size={16} aria-hidden="true" />}
                </button>
              </form>
            </aside>
          </div>

          <div style={{ marginTop: 56 }}>
            <span className="lp-section-kicker">Keep Exploring</span>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '1.5rem',
                color: '#230c28',
                margin: '0 0 20px',
              }}
            >
              More Listening Resources
            </h2>
            <div className="res-grid">
              {relatedPages.map((rel) => (
                <article key={rel.slug} className="res-card">
                  <div className="res-card-body">
                    <span className="res-card-cat">{rel.categoryLabel}</span>
                    <h2>{rel.title}</h2>
                    <p>{rel.subtitle}</p>
                    <Link href={rel.path} className="res-card-link">
                      <span>{rel.ctaLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
