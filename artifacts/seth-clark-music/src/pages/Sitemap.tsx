import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { LANDING_PAGES } from '@/data/landing-pages';
import '../styles/sitemap.css';

interface SitemapItem {
  label: string;
  href: string;
  description: string;
}

interface SitemapGroup {
  eyebrow: string;
  title: string;
  links: SitemapItem[];
}

const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    eyebrow: 'Core Website',
    title: 'Main Pages',
    links: [
      {
        label: 'Home',
        href: '/',
        description:
          'Overview of Seth Peter Clark’s acoustic fingerstyle guitar and electronic composition worlds.',
      },
      {
        label: 'About Me',
        href: '/about-me',
        description:
          'Meet Seth Peter Clark and explore the two musical paths that shape his catalog.',
      },
      {
        label: 'The Complete Journey',
        href: '/about-me/the-complete-journey',
        description:
          'Full biography from early classical guitar lessons through SUNY Albany, Mills College, and sound synthesis.',
      },
      {
        label: 'Gallery',
        href: '/gallery',
        description:
          '39 original visual works, portraits, speculative landscapes, and atmospheric studies with full-screen lightbox viewing.',
      },
      {
        label: 'Resources',
        href: '/resources',
        description:
          'Four downloadable Album Companion PDFs plus fourteen listening packs, tuning guides, synthesis field notes, archive stories, and presenter kits.',
      },
      {
        label: 'Contact Us',
        href: '/contact',
        description:
          'Reach out directly for licensing, collaborations, commissions, press, or listener notes.',
      },
      {
        label: 'Privacy Policy',
        href: '/privacy-policy',
        description:
          'Data protection, GDPR cookie choices, and accessibility statement for Seth Peter Clark Music.',
      },
      {
        label: 'Terms of Service',
        href: '/terms-of-service',
        description:
          'Website terms, musical copyright protections, and acceptable use policies.',
      },
    ],
  },
  {
    eyebrow: 'The Discography',
    title: 'Albums & Collections',
    links: [
      {
        label: 'All Albums',
        href: '/albums',
        description:
          'Browse all four acoustic and electronic collections in one place.',
      },
      {
        label: 'Promethean Conception',
        href: '/albums/promethean-conception',
        description:
          '23 electronic works across solo keyboard, Electronic Percussion Orchestra, and Direct Digital Synthesis.',
      },
      {
        label: 'All New Good Songs for Guitar',
        href: '/albums/all-new-good-songs-for-guitar',
        description:
          '14 intimate solo fingerstyle guitar compositions rooted in family, friendship, animals, and hometown memory.',
      },
      {
        label: 'Mantis',
        href: '/albums/mantis',
        description:
          '15 experimental works built around Mutation Synthesis, transformed waveforms, and trance-like focus.',
      },
      {
        label: 'Electronica For Mammals',
        href: '/albums/electronica-for-mammals',
        description:
          'Pre-release collaborative electronic percussion orchestra and multi-timbral soundscapes.',
      },
    ],
  },
  {
    eyebrow: 'Listening Guides & Kits',
    title: 'Resources & Landing Pages',
    links: LANDING_PAGES.map((lp) => ({
      label: lp.title,
      href: lp.path,
      description: lp.subtitle,
    })),
  },
];

export default function Sitemap() {
  return (
    <div id="spc-sitemap-page">
      <section className="sm-hero" aria-labelledby="sm-hero-title">
        <div className="sm-shell">
          <span className="sm-kicker">Site Directory</span>
          <h1 id="sm-hero-title" className="sm-display">
            Website <em>Sitemap</em>
          </h1>
          <p className="sm-hero-lead">
            Browse every public page, album collection, biography chapter, and
            visual gallery across Seth Peter Clark Music.
          </p>
        </div>
      </section>

      <section className="sm-main" aria-label="Sitemap directory">
        <div className="sm-shell sm-groups">
          {SITEMAP_GROUPS.map((group) => (
            <div key={group.title} className="sm-group">
              <span className="sm-group-eyebrow">{group.eyebrow}</span>
              <h2 className="sm-display">{group.title}</h2>
              <div className="sm-link-grid">
                {group.links.map((item) => (
                  <Link key={item.href} href={item.href} className="sm-link-card">
                    <div>
                      <div className="sm-link-top">
                        <span className="sm-link-title">{item.label}</span>
                        <ArrowRight className="sm-link-arrow w-4 h-4" aria-hidden="true" />
                      </div>
                      <p className="sm-link-desc">{item.description}</p>
                    </div>
                    <span className="sm-link-path">{item.href}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
