import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ChevronDown, Music, ArrowUpRight } from 'lucide-react';
import '../styles/header.css';

interface AlbumMegaItem {
  title: string;
  tag: string;
  description: string;
  href: string;
  thumbnail: string;
}

const ALBUM_MEGA_ITEMS: AlbumMegaItem[] = [
  {
    title: 'Promethean Conception',
    tag: '23 electronic works',
    description: 'Solo keyboard, Electronic Percussion Orchestra, and free experimentation through Direct Digital Synthesis.',
    href: '/albums/promethean-conception',
    thumbnail: 'https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg',
  },
  {
    title: 'All New Good Songs for Guitar',
    tag: '14 solo compositions',
    description: 'Intimate fingerstyle guitar pieces mapping family, friendship, animals, memory, and return.',
    href: '/albums/all-new-good-songs-for-guitar',
    thumbnail: 'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-all-new-good-songs-for-guitar.jpg',
  },
  {
    title: 'Mantis',
    tag: '15 experimental works',
    description: 'A fifteen-part sound collage built around Mutation Synthesis, transformed waveforms, and trance-like focus.',
    href: '/albums/mantis',
    thumbnail: 'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg',
  },
  {
    title: 'Electronica For Mammals',
    tag: 'Pre-release · 4 tracks',
    description: 'Collaborative electronic percussion orchestra and multi-timbral soundscapes with Hugo Keith and Grant Miller.',
    href: '/albums/electronica-for-mammals',
    thumbnail: 'https://sethpeterclarkmusic.com/images/bagallery/original/nirvana-2012.jpeg',
  },
];

const HOME_CHILDREN = [
  {
    label: 'Sitemap',
    description: 'Browse every page, album collection, and visual gallery.',
    href: '/sitemap',
  },
  {
    label: 'Admin Portal',
    description: 'Private team login for marketing materials and review.',
    href: '/admin/login',
  },
];

const ABOUT_CHILDREN = [
  {
    label: 'Meet Seth Peter Clark',
    description: 'Two musical paths—fingerstyle guitar and electronic composition.',
    href: '/about-me',
  },
  {
    label: 'The Complete Journey',
    description: 'From classical guitar lessons to Mills College and sound synthesis.',
    href: '/about-me/the-complete-journey',
  },
];

const RESOURCE_CHILDREN = [
  {
    label: 'All Listening Resources',
    description: 'Browse all 14 listening packs, guides, stories, and kits.',
    href: '/resources',
  },
  {
    label: 'Start Here: Guitar + Electronic',
    description: 'Choose your listening path with two contrasting works.',
    href: '/start-here',
  },
  {
    label: 'The Fingerstyle Listening Pack',
    description: 'Three solo guitar works with tuning notes and stories.',
    href: '/fingerstyle-listening-pack',
  },
  {
    label: 'The Sound Laboratory',
    description: 'Plain-language field notes on Mutation & granular synthesis.',
    href: '/sound-laboratory',
  },
  {
    label: 'Open Tunings, Open Possibilities',
    description: 'Open G, Open C, DADGAD, and standard tuning listening guide.',
    href: '/open-tunings',
  },
  {
    label: 'Press + Performance Kit',
    description: 'Bios, portraits, technical summary, and presenter inquiries.',
    href: '/press-performance',
  },
];

const RESOURCE_PATHS = [
  '/resources',
  '/start-here',
  '/fingerstyle-listening-pack',
  '/pet-tiger-story',
  '/oneonta-in-a-song',
  '/sound-laboratory',
  '/mantis-listening-companion',
  '/imaginary-forest',
  '/oakland-tapes',
  '/electronica-for-mammals-updates',
  '/open-tunings',
  '/listening-room',
  '/guitar-album-download',
  '/listener-collection',
  '/press-performance',
];

const SOCIAL_LINKS = [
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@SethPeterClark',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/sethpeterclark/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Spotify',
    href: 'https://open.spotify.com/artist/02Vaa5PcuaHfHi3BaMv7k3',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M12 1.5A10.5 10.5 0 1 0 22.5 12 10.51 10.51 0 0 0 12 1.5Zm4.82 15.14a.79.79 0 0 1-1.08.26c-2.97-1.81-6.7-2.22-11.1-1.22a.79.79 0 0 1-.35-1.54c4.81-1.1 8.94-.63 12.27 1.41a.79.79 0 0 1 .26 1.09Zm1.54-2.86a.98.98 0 0 1-1.35.33c-3.4-2.09-8.58-2.7-12.6-1.48a.98.98 0 1 1-.57-1.88c4.59-1.39 10.3-.72 14.19 1.68a.98.98 0 0 1 .33 1.35Zm.13-2.98c-4.07-2.42-10.79-2.64-14.68-1.46a1.18 1.18 0 0 1-.69-2.26c4.46-1.35 11.88-1.09 16.57 1.7a1.18 1.18 0 0 1-1.2 2.02Z" />
      </svg>
    ),
  },
  {
    label: 'Bandcamp',
    href: 'https://sethpeterclark.bandcamp.com/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M1 18.5 7.7 5.5H23l-6.7 13H1Z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61574299842272',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12c-.3-.04-1.31-.12-2.49-.12-2.46 0-4.15 1.5-4.15 4.26v2.34H7.35v3.2h2.8V22h3.35Z" />
      </svg>
    ),
  },
];

type DesktopMenuKey = 'home' | 'about' | 'albums' | 'resources' | null;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<DesktopMenuKey>(null);
  const [mobileHomeOpen, setMobileHomeOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileAlbumsOpen, setMobileAlbumsOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [location] = useLocation();
  const navCloseTimer = useRef<number | null>(null);

  function cancelNavClose() {
    if (navCloseTimer.current !== null) {
      window.clearTimeout(navCloseTimer.current);
      navCloseTimer.current = null;
    }
  }

  function openNavMenu(key: Exclude<DesktopMenuKey, null>) {
    cancelNavClose();
    setOpenMenu(key);
  }

  function scheduleNavClose() {
    cancelNavClose();
    navCloseTimer.current = window.setTimeout(() => {
      setOpenMenu(null);
      navCloseTimer.current = null;
    }, 450);
  }

  function closeAllMenus() {
    cancelNavClose();
    setOpenMenu(null);
    setIsOpen(false);
  }

  useEffect(() => {
    cancelNavClose();
    setOpenMenu(null);
    setIsOpen(false);
    setMobileHomeOpen(false);
    setMobileAboutOpen(false);
    setMobileAlbumsOpen(false);
    setMobileResourcesOpen(false);
  }, [location]);

  useEffect(() => {
    return () => cancelNavClose();
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const isHomeActive =
    location === '/' ||
    location === '/home-v2' ||
    location === '/sitemap' ||
    location.startsWith('/admin');
  const isAboutActive = location.startsWith('/about-me');
  const isAlbumsActive = location.startsWith('/albums');
  const isResourcesActive =
    RESOURCE_PATHS.includes(location) || location.startsWith('/thank-you/');
  const isContactActive = location === '/contact';

  return (
    <header className="scm-header">
      {/* Top utility bar */}
      <div className="scm-topbar">
        <div className="scm-shell scm-topbar-inner">
          <span className="scm-topbar-note hidden sm:inline-flex">
            Acoustic Guitar <span className="scm-topbar-star" aria-hidden="true">✦</span> Electronic Composition
          </span>

          <div className="scm-topbar-right">
            <div className="scm-social-list" aria-label="Social media">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="scm-social-link"
                  aria-label={social.label}
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <span className="scm-topbar-divider" aria-hidden="true" />

            <Link
              href="/albums"
              className="scm-topbar-contact"
              aria-current={isAlbumsActive ? 'page' : undefined}
              data-testid="link-topbar-listen"
            >
              <Music className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Listen Here</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main purple & gold menu bar */}
      <div className="scm-mainbar">
        <div className="scm-shell scm-mainbar-inner">
          <Link href="/" className="scm-logo-link" aria-label="Seth Peter Clark Music Home">
            <img
              className="scm-logo-desktop"
              src="https://sethpeterclarkmusic.com/images/logo/seth-peter-clark-music-logo-1a.png"
              alt="Seth Peter Clark Music"
            />
            <img
              className="scm-logo-mobile"
              src="https://sethpeterclarkmusic.com/images/logo/seth-peter-clark-music-logo-1a-mobile-square.png"
              alt="Seth Peter Clark Music"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="scm-desktop-nav hidden lg:flex">
            <div
              className={`scm-nav-item ${openMenu === 'home' ? 'is-menu-open' : ''}`}
              onMouseEnter={() => openNavMenu('home')}
              onMouseLeave={scheduleNavClose}
            >
              <Link
                href="/"
                className="scm-nav-link"
                aria-current={isHomeActive ? 'page' : undefined}
                onClick={closeAllMenus}
              >
                Home
                <ChevronDown className="scm-nav-chevron ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>

              <div
                className="scm-dropdown scm-dropdown--about"
                onMouseEnter={() => openNavMenu('home')}
                onMouseLeave={scheduleNavClose}
              >
                <div className="scm-dropdown-panel">
                  <div className="scm-dropdown-list">
                    {HOME_CHILDREN.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="scm-dropdown-link"
                        aria-current={location === child.href ? 'page' : undefined}
                        onClick={closeAllMenus}
                      >
                        <span className="scm-dropdown-title">{child.label}</span>
                        <span className="scm-dropdown-desc">{child.description}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`scm-nav-item ${openMenu === 'about' ? 'is-menu-open' : ''}`}
              onMouseEnter={() => openNavMenu('about')}
              onMouseLeave={scheduleNavClose}
            >
              <Link
                href="/about-me"
                className="scm-nav-link"
                aria-current={isAboutActive ? 'page' : undefined}
                onClick={closeAllMenus}
              >
                About Me
                <ChevronDown className="scm-nav-chevron ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>

              <div
                className="scm-dropdown scm-dropdown--about"
                onMouseEnter={() => openNavMenu('about')}
                onMouseLeave={scheduleNavClose}
              >
                <div className="scm-dropdown-panel">
                  <div className="scm-dropdown-list">
                    {ABOUT_CHILDREN.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="scm-dropdown-link"
                        aria-current={location === child.href ? 'page' : undefined}
                        onClick={closeAllMenus}
                      >
                        <span className="scm-dropdown-title">{child.label}</span>
                        <span className="scm-dropdown-desc">{child.description}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`scm-nav-item scm-nav-item--mega ${openMenu === 'albums' ? 'is-menu-open' : ''}`}
              onMouseEnter={() => openNavMenu('albums')}
              onMouseLeave={scheduleNavClose}
            >
              <Link
                href="/albums"
                className="scm-nav-link"
                aria-current={isAlbumsActive ? 'page' : undefined}
                data-testid="link-nav-albums"
                onClick={closeAllMenus}
              >
                Albums
                <ChevronDown className="scm-nav-chevron ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>

              <div
                className="scm-mega"
                role="region"
                aria-label="Albums mega menu"
                onMouseEnter={() => openNavMenu('albums')}
                onMouseLeave={scheduleNavClose}
              >
                <div className="scm-mega-panel">
                  <div className="scm-mega-head">
                    <div>
                      <span className="scm-mega-kicker">The Discography</span>
                      <p className="scm-mega-subtitle">Four collections across acoustic guitar and electronic sound worlds.</p>
                    </div>
                    <Link href="/albums" className="scm-mega-all" onClick={closeAllMenus}>
                      <span>View all albums</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="scm-mega-grid">
                    {ALBUM_MEGA_ITEMS.map((album) => (
                      <Link
                        key={album.href}
                        href={album.href}
                        className="scm-mega-card"
                        aria-current={location === album.href ? 'page' : undefined}
                        onClick={closeAllMenus}
                      >
                        <img
                          src={album.thumbnail}
                          alt={`${album.title} artwork`}
                          className="scm-mega-thumb"
                          loading="lazy"
                        />
                        <div className="scm-mega-copy">
                          <span className="scm-mega-tag">{album.tag}</span>
                          <span className="scm-mega-title">{album.title}</span>
                          <span className="scm-mega-desc">{album.description}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="scm-nav-item">
              <Link
                href="/gallery"
                className="scm-nav-link"
                aria-current={location === '/gallery' ? 'page' : undefined}
                onClick={closeAllMenus}
              >
                Gallery
              </Link>
            </div>

            <div
              className={`scm-nav-item ${openMenu === 'resources' ? 'is-menu-open' : ''}`}
              onMouseEnter={() => openNavMenu('resources')}
              onMouseLeave={scheduleNavClose}
            >
              <Link
                href="/resources"
                className="scm-nav-link"
                aria-current={isResourcesActive ? 'page' : undefined}
                data-testid="link-nav-resources"
                onClick={closeAllMenus}
              >
                Resources
                <ChevronDown className="scm-nav-chevron ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>

              <div
                className="scm-dropdown scm-dropdown--resources"
                onMouseEnter={() => openNavMenu('resources')}
                onMouseLeave={scheduleNavClose}
              >
                <div className="scm-dropdown-panel">
                  <div className="scm-dropdown-list">
                    {RESOURCE_CHILDREN.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="scm-dropdown-link"
                        aria-current={location === child.href ? 'page' : undefined}
                        onClick={closeAllMenus}
                      >
                        <span className="scm-dropdown-title">{child.label}</span>
                        <span className="scm-dropdown-desc">{child.description}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="scm-nav-item">
              <Link
                href="/contact"
                className="scm-nav-link"
                aria-current={isContactActive ? 'page' : undefined}
                data-testid="link-nav-contact"
                onClick={closeAllMenus}
              >
                Contact Us
              </Link>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="scm-menu-trigger"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              <span className="sr-only">{isOpen ? 'Close main menu' : 'Open main menu'}</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`scm-mobile-menu lg:hidden ${isOpen ? 'is-open' : ''}`}
      >
        <div className="scm-mobile-inner">
          <div className="scm-mobile-item">
            <div className="flex items-center justify-between">
              <Link href="/" className="scm-mobile-link" aria-current={isHomeActive ? 'page' : undefined}>
                Home
              </Link>
              <button
                type="button"
                onClick={() => setMobileHomeOpen(!mobileHomeOpen)}
                className="scm-mobile-expand"
                aria-expanded={mobileHomeOpen}
                aria-label="Toggle Home submenu"
              >
                <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${mobileHomeOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {mobileHomeOpen && (
              <div className="scm-mobile-sublist">
                {HOME_CHILDREN.map((child) => (
                  <Link key={child.href} href={child.href} className="scm-mobile-sublink">
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="scm-mobile-item">
            <div className="flex items-center justify-between">
              <Link href="/about-me" className="scm-mobile-link" aria-current={isAboutActive ? 'page' : undefined}>
                About Me
              </Link>
              <button
                type="button"
                onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                className="scm-mobile-expand"
                aria-expanded={mobileAboutOpen}
                aria-label="Toggle About Me submenu"
              >
                <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${mobileAboutOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {mobileAboutOpen && (
              <div className="scm-mobile-sublist">
                {ABOUT_CHILDREN.map((child) => (
                  <Link key={child.href} href={child.href} className="scm-mobile-sublink">
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="scm-mobile-item">
            <div className="flex items-center justify-between">
              <Link href="/albums" className="scm-mobile-link" aria-current={isAlbumsActive ? 'page' : undefined}>
                Albums
              </Link>
              <button
                type="button"
                onClick={() => setMobileAlbumsOpen(!mobileAlbumsOpen)}
                className="scm-mobile-expand"
                aria-expanded={mobileAlbumsOpen}
                aria-label="Toggle Albums submenu"
              >
                <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${mobileAlbumsOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {mobileAlbumsOpen && (
              <div className="scm-mobile-albums">
                {ALBUM_MEGA_ITEMS.map((album) => (
                  <Link key={album.href} href={album.href} className="scm-mobile-album-card">
                    <img src={album.thumbnail} alt="" className="scm-mobile-album-thumb" loading="lazy" />
                    <div className="min-w-0">
                      <span className="scm-mobile-album-title">{album.title}</span>
                      <span className="scm-mobile-album-desc">{album.tag}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="scm-mobile-item">
            <Link href="/gallery" className="scm-mobile-link" aria-current={location === '/gallery' ? 'page' : undefined}>
              Gallery
            </Link>
          </div>

          <div className="scm-mobile-item">
            <div className="flex items-center justify-between">
              <Link href="/resources" className="scm-mobile-link" aria-current={isResourcesActive ? 'page' : undefined}>
                Resources
              </Link>
              <button
                type="button"
                onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                className="scm-mobile-expand"
                aria-expanded={mobileResourcesOpen}
                aria-label="Toggle Resources submenu"
              >
                <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${mobileResourcesOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {mobileResourcesOpen && (
              <div className="scm-mobile-sublist">
                {RESOURCE_CHILDREN.map((child) => (
                  <Link key={child.href} href={child.href} className="scm-mobile-sublink">
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="scm-mobile-item">
            <Link href="/contact" className="scm-mobile-link" aria-current={isContactActive ? 'page' : undefined}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
