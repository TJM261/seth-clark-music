import { useMemo, useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, Sparkles } from 'lucide-react';
import {
  LANDING_PAGES,
  type ResourceCategory,
} from '@/data/landing-pages';
import '../styles/resources.css';

type FilterId = 'all' | ResourceCategory;

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: `All Resources (${LANDING_PAGES.length})` },
  {
    id: 'companions',
    label: `Album Companion PDFs (${LANDING_PAGES.filter((p) => p.category === 'companions').length})`,
  },
  {
    id: 'acoustic',
    label: `Acoustic & Fingerstyle (${LANDING_PAGES.filter((p) => p.category === 'acoustic').length})`,
  },
  {
    id: 'electronic',
    label: `Electronic & Synthesis (${LANDING_PAGES.filter((p) => p.category === 'electronic').length})`,
  },
  {
    id: 'stories',
    label: `Stories & Archive (${LANDING_PAGES.filter((p) => p.category === 'stories').length})`,
  },
  {
    id: 'community',
    label: `Community, Live & Press (${LANDING_PAGES.filter((p) => p.category === 'community').length})`,
  },
];

export default function Resources() {
  const [filter, setFilter] = useState<FilterId>('all');

  const visiblePages = useMemo(() => {
    if (filter === 'all') return LANDING_PAGES;
    return LANDING_PAGES.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="res-page">
      <section className="res-hero">
        <div className="res-shell">
          <span className="res-hero-kicker">
            <Sparkles size={13} aria-hidden="true" />
            Listening Guides, Stories &amp; Studio Notes
          </span>
          <h1>Resources for Curious Listeners</h1>
          <p className="res-hero-sub">
            Explore four complete downloadable Album Companion PDFs plus fourteen listening packs, tuning references, synthesis field notes, archive stories, and presenter kits crafted around Seth Peter Clark’s acoustic guitar and electronic catalog.
          </p>
          <div className="res-hero-actions">
            <Link href="/start-here" className="res-btn">
              Start Here: Choose Your Path
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/albums" className="res-btn res-btn--ghost">
              Browse All Four Albums
            </Link>
          </div>
        </div>
      </section>

      <section className="res-section">
        <div className="res-shell">
          <div className="res-filter-bar">
            <div className="res-filter-pills" role="tablist" aria-label="Filter resources">
              {FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`res-pill ${filter === tab.id ? 'active' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="res-count-note">
              Showing {visiblePages.length} of {LANDING_PAGES.length} resources
            </span>
          </div>

          <div className="res-grid">
            {visiblePages.map((page) => (
              <article key={page.slug} className="res-card">
                <Link href={page.path} className="res-card-media">
                  <img src={page.heroImage} alt={page.title} loading="lazy" />
                  <span className="res-card-badge">{page.badge}</span>
                </Link>
                <div className="res-card-body">
                  <span className="res-card-cat">{page.categoryLabel}</span>
                  <h2>{page.title}</h2>
                  <p>{page.subtitle}</p>
                  <div className="res-card-deliverable">
                    <strong>Includes:</strong> {page.deliverableSummary}
                  </div>
                  <Link href={page.path} className="res-card-link">
                    <span>{page.ctaLabel}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
