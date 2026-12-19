import { Link } from 'wouter';
import { ArrowUpRight } from 'lucide-react';
import '../styles/footer.css';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Me', href: '/about-me' },
  { label: 'The Complete Journey', href: '/about-me/the-complete-journey' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact Us', href: '/contact' },
];

const ALBUM_LINKS = [
  { label: 'All Albums', href: '/albums' },
  { label: 'Promethean Conception', href: '/albums/promethean-conception' },
  { label: 'All New Good Songs for Guitar', href: '/albums/all-new-good-songs-for-guitar' },
  { label: 'Mantis', href: '/albums/mantis' },
  { label: 'Electronica For Mammals', href: '/albums/electronica-for-mammals' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="scm-footer">
      <div className="scm-footer-main">
        <div className="scm-footer-shell scm-footer-grid">
          <div className="scm-footer-brand">
            <Link href="/" className="scm-footer-logo-link" aria-label="Seth Peter Clark Music Home">
              <img
                src="https://sethpeterclarkmusic.com/images/logo/seth-peter-clark-music-logo-1a.png"
                alt="Seth Peter Clark Music"
                className="scm-footer-logo"
              />
            </Link>
            <p className="scm-footer-tagline">
              Music built between the familiar and the impossible. From intimate solo fingerstyle guitar in alternate tunings to electronic percussion orchestras, Direct Digital Synthesis, and Mutation Synthesis, every collection explores a distinct world of sound and story. Listen across four albums, original visual art, and studio field notes from a lifelong creative journey.
            </p>
            <Link href="/contact" className="scm-footer-cta">
              <span>Start a conversation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="scm-footer-col">
            <span className="scm-footer-heading">Quick Links</span>
            <ul className="scm-footer-list">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="scm-footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="scm-footer-col">
            <span className="scm-footer-heading">Discography</span>
            <ul className="scm-footer-list">
              {ALBUM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="scm-footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="scm-subfooter">
        <div className="scm-footer-shell scm-subfooter-inner">
          <p className="scm-subfooter-copy">
            &copy; {currentYear} Seth Peter Clark. All rights reserved.
          </p>
          <div className="scm-subfooter-legal">
            <Link href="/privacy-policy" className="scm-subfooter-link">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms-of-service" className="scm-subfooter-link">
              Terms of Service
            </Link>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              className="scm-subfooter-link"
              onClick={() =>
                window.dispatchEvent(new Event('scm:open-cookie-settings'))
              }
            >
              Cookie Settings
            </button>
          </div>
          <p className="scm-subfooter-credit">
            Website designed by{' '}
            <a
              href="https://investedtechnology.com"
              target="_blank"
              rel="noopener noreferrer"
              className="scm-subfooter-credit-link"
            >
              Invested Technology
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
