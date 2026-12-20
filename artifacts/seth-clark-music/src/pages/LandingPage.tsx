import { useRef, useState } from 'react';
import { useLocation } from 'wouter';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Music,
  Sparkles,
} from 'lucide-react';
import {
  LANDING_PAGE_BY_PATH,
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

  return (
    <div className="res-page res-page--squeeze">
      {/* ABOVE-THE-FOLD SQUEEZE HERO: Value proposition + conversion form */}
      <section
        className="res-hero res-hero--visual lp-squeeze-hero"
        style={{
          backgroundImage: `linear-gradient(102deg, rgba(20, 8, 25, 0.96) 0%, rgba(43, 16, 47, 0.91) 54%, rgba(20, 8, 25, 0.84) 100%), url("${page.heroImage}")`,
        }}
      >
        <div className="res-shell">
          <div className="lp-squeeze-hero-grid">
            <div className="lp-squeeze-hero-copy">
              <span className="res-hero-kicker">
                <Sparkles size={13} aria-hidden="true" />
                {page.badge} · {page.audienceLabel}
              </span>
              <h1>{page.headline}</h1>
              <p className="res-hero-sub">{page.subtitle}</p>

              <ul className="lp-squeeze-hero-bullets">
                {page.highlights.map((item, i) => (
                  <li key={i}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="lp-squeeze-hero-story">
                <span className="lp-squeeze-story-kicker">{page.title}</span>
                <h2>{page.storyHeading}</h2>
                {page.storyParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <aside id="resource-form" className="lp-form-card lp-form-card--hero">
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

                <p className="lp-trust-note">
                  <Lock size={12} aria-hidden="true" />
                  <span>
                    {page.downloadUrl
                      ? 'Instant download after submitting · Zero spam · Unsubscribe anytime'
                      : 'Direct from Seth Peter Clark · Zero spam · Unsubscribe anytime'}
                  </span>
                </p>
              </form>
            </aside>
          </div>
        </div>
      </section>

      {/* SUPPORTING CONTEXT: Full-width shell matching the hero above, zero outbound links */}
      <section className="res-section">
        <div className="res-shell">
          <div className="lp-squeeze-below-grid">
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
                <span className="lp-section-kicker">Featured Inside</span>
                <h2>Works Covered in This Resource</h2>
                <div className="lp-track-list">
                  {page.featuredTracks.map((track) => (
                    <div key={track.title} className="lp-track-item lp-track-item--static">
                      <div>
                        <span className="lp-track-title">{track.title}</span>
                        <span className="lp-track-meta">
                          {track.album} · {track.note}
                        </span>
                      </div>
                      <Music size={17} color="#7c4d1f" aria-hidden="true" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lp-squeeze-bottom-cta">
            <h2>Ready for {page.title}?</h2>
            <p>{page.formSubtitle}</p>
            <a href="#resource-form" className="res-btn">
              {page.ctaLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
