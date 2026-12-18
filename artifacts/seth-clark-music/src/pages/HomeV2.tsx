import { Link } from 'wouter';
import { ArrowRight, Sparkles } from 'lucide-react';
import '../styles/resources.css';
import '../styles/home-v2.css';

const PORTRAIT_URL =
  'https://sethpeterclarkmusic.com/images/2026/06/17/seth-peter-clark-music-website-about-page-seth-clark-headshot.jpg';

const FEATURED_ALBUMS = [
  {
    title: 'Promethean Conception',
    tag: '23 electronic works',
    description:
      'A symphonically structured collision of solo keyboard, Electronic Percussion Orchestra, and free experimentation through Direct Digital Synthesis.',
    image:
      'https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg',
    href: '/albums/promethean-conception',
    action: 'Enter the sound world',
  },
  {
    title: 'All New Good Songs for Guitar',
    tag: '14 solo compositions',
    description:
      'An intimate fingerstyle collection mapping the emotional frequencies of family, friendship, animals, departure, memory, and return.',
    image:
      'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-all-new-good-songs-for-guitar.jpg',
    href: '/albums/all-new-good-songs-for-guitar',
    action: 'Open the songbook',
  },
  {
    title: 'Mantis',
    tag: '15 experimental works',
    description:
      'A fifteen-part sound collage designed for close listening and trance-like focus, built around Mutation Synthesis, transformed waveforms, complex harmonic spectra, and a deeply personal dedication to Patty Liu.',
    image:
      'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg',
    href: '/albums/mantis',
    action: 'Enter the altered state',
  },
  {
    title: 'Electronica For Mammals',
    tag: 'Coming soon · 4 tracks available',
    description:
      'A collaborative electronic album by Seth Clark, Hugo Keith, and Grant Miller featuring electronic percussion orchestra and multi-timbral synthesized soundscapes.',
    image:
      'https://sethpeterclarkmusic.com/images/bagallery/original/nirvana-2012.jpeg',
    href: '/albums/electronica-for-mammals',
    action: 'Hear the pre-release',
  },
];

const LISTENING_PATHS = [
  {
    kicker: 'Acoustic',
    title: 'Melody held in the hands.',
    body: 'Solo steel-string guitar, alternate tunings, open strings, counterpoint, and compositions inspired by the individual energy of people and animals.',
    href: '/albums/all-new-good-songs-for-guitar',
    cta: 'Hear the guitar album',
  },
  {
    kicker: 'Electronic',
    title: 'Sound without borders.',
    body: 'Generative piano, synthetic timbres, found sounds, phase vocoding, tape manipulation, and percussion orchestras built for imagined worlds.',
    href: '/albums/promethean-conception',
    cta: 'Hear the electronic album',
  },
  {
    kicker: 'Experimental Electronic',
    title: 'Alter the listening state.',
    body: 'A focused fifteen-part sound collage using Mutation Synthesis and other electronic processes to reshape simple waveforms into complex spectra and altered states of attention.',
    href: '/albums/mantis',
    cta: 'Hear Mantis',
  },
  {
    kicker: 'Pre-Release',
    title: 'Hear sound become something new.',
    body: 'Electronic percussion orchestra, multi-timbral synthesized soundscapes, transformed samples, and collaborative sound design from Seth Clark, Hugo Keith, and Grant Miller.',
    href: '/albums/electronica-for-mammals',
    cta: 'Hear the first four tracks',
  },
];

const GALLERY_PREVIEW = [
  {
    src: 'https://sethpeterclarkmusic.com/images/bagallery/original/a-brief-history-of-science-fiction-part-1.jpeg',
    alt: 'A Brief History of Science Fiction artwork',
  },
  {
    src: 'https://sethpeterclarkmusic.com/images/bagallery/original/diaspora.jpeg',
    alt: 'Diaspora artwork',
  },
  {
    src: 'https://sethpeterclarkmusic.com/images/bagallery/original/ank.jpeg',
    alt: 'Ank artwork',
  },
  {
    src: 'https://sethpeterclarkmusic.com/images/bagallery/original/fear.jpeg',
    alt: 'Fear artwork',
  },
  {
    src: 'https://sethpeterclarkmusic.com/images/bagallery/original/i-will-bring-you-light.jpeg',
    alt: 'I Will Bring You Light artwork',
  },
  {
    src: 'https://sethpeterclarkmusic.com/images/bagallery/original/1968.jpeg',
    alt: '1968 artwork',
  },
];

const DISCIPLINES = [
  'Fingerstyle guitar',
  'Solo keyboard',
  'Sound synthesis',
  'Percussion orchestra',
  'Experimental music',
];

export default function HomeV2() {
  const mediaBase = `${import.meta.env.BASE_URL}media/`;

  return (
    <div className="hv2-page">
      {/* HERO */}
      <section className="hv2-hero" aria-labelledby="hv2-hero-title">
        <div className="hv2-shell hv2-hero-grid">
          <div>
            <span className="hv2-kicker">
              <Sparkles size={13} aria-hidden="true" />
              Welcome. I’m Seth Peter Clark.
            </span>
            <h1 id="hv2-hero-title">
              Two paths.
              <em>One musical life.</em>
            </h1>
            <p className="hv2-hero-lead">
              Acoustic fingerstyle storytelling meets electronic composition,
              percussion orchestras, Mutation Synthesis, direct digital
              synthesis, and science-fiction sound worlds.
            </p>
            <div className="hv2-actions">
              <Link href="/albums" className="res-btn">
                Explore the albums
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/about-me" className="res-btn res-btn--ghost">
                Read my story
              </Link>
              <Link href="/start-here" className="res-btn res-btn--ghost">
                Start Here Guide
              </Link>
            </div>
          </div>

          <figure className="hv2-hero-visual">
            <img
              src={`${mediaBase}event-horizon.jpeg`}
              alt="Event Horizon artwork by Seth Peter Clark"
              fetchPriority="high"
            />
            <figcaption className="hv2-hero-caption">
              <span>Wood &amp; Steel · Wave &amp; Wire</span>
              <span>4 Collections</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ABOUT SETH & THE WORK */}
      <section className="hv2-section" aria-labelledby="hv2-about-title">
        <div className="hv2-shell hv2-about-grid">
          <figure className="hv2-portrait-card">
            <img
              src={PORTRAIT_URL}
              alt="Portrait of Seth Peter Clark"
              loading="lazy"
            />
            <figcaption>
              <span>Composer · Guitarist · Sound Explorer</span>
            </figcaption>
          </figure>

          <div className="hv2-about-copy">
            <span className="hv2-section-kicker">About Seth &amp; The Work</span>
            <h2 id="hv2-about-title">
              A life in two frequencies—music built between the familiar and the
              impossible.
            </h2>
            <p className="hv2-about-lead">
              It began with classical guitar lessons and a Beatles obsession at
              twelve, in upstate New York. It didn’t stay in one place.
            </p>
            <p>
              Jazz ensemble, marching percussion, and concert band widened the
              map. My musical life has always followed two distinct but deeply
              entangled paths: one rooted in the intimate architecture of solo
              fingerstyle guitar—melody, harmony, rhythm, and counterpoint
              carried by a single pair of hands.
            </p>
            <p>
              The other moves outward into electronic systems, synthetic
              timbres, detuned percussion, algorithmic structures, and imagined
              worlds. Together, these practices form one evolving body of work.
            </p>

            <div className="hv2-pills" aria-label="Musical disciplines">
              {DISCIPLINES.map((item) => (
                <span key={item} className="hv2-pill">
                  {item}
                </span>
              ))}
            </div>

            <Link href="/about-me" className="res-btn res-btn--dark">
              Read Seth’s full journey
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED ALBUMS */}
      <section
        className="hv2-section hv2-section--white"
        aria-labelledby="hv2-albums-title"
      >
        <div className="hv2-shell">
          <div className="hv2-section-head">
            <div>
              <span className="hv2-section-kicker">Featured Albums</span>
              <h2 id="hv2-albums-title">
                Four collections. Many sides of the same imagination.
              </h2>
            </div>
            <p>
              Each album page includes the complete story behind the collection,
              interactive track cards, official YouTube videos, technical notes,
              and credits.
            </p>
          </div>

          <div className="hv2-album-grid">
            {FEATURED_ALBUMS.map((album) => (
              <article key={album.href} className="hv2-album-card">
                <Link href={album.href} className="hv2-album-art">
                  <img
                    src={album.image}
                    alt={`${album.title} album artwork`}
                    loading="lazy"
                  />
                </Link>
                <div className="hv2-album-body">
                  <span className="hv2-album-tag">{album.tag}</span>
                  <h3>{album.title}</h3>
                  <p>{album.description}</p>
                  <Link href={album.href} className="hv2-text-link">
                    <span>{album.action}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CHOOSE A PATH */}
      <section
        className="hv2-section hv2-section--plum"
        aria-labelledby="hv2-paths-title"
      >
        <div className="hv2-shell">
          <div className="hv2-section-head">
            <div>
              <span className="hv2-section-kicker">Choose a Path</span>
              <h2 id="hv2-paths-title">
                Begin with wood and steel—or step into the machine.
              </h2>
            </div>
            <p>
              Both paths are personal, narrative, and exploratory. The
              instruments change. The impulse to discover what a sound can mean
              remains the same.
            </p>
          </div>

          <div className="hv2-path-grid">
            {LISTENING_PATHS.map((path) => (
              <article key={path.href} className="hv2-path-card">
                <div>
                  <span className="hv2-path-kicker">{path.kicker}</span>
                  <h3>{path.title}</h3>
                  <p>{path.body}</p>
                </div>
                <Link href={path.href} className="hv2-path-link">
                  <span>{path.cta}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL WORLDS GALLERY PREVIEW */}
      <section className="hv2-section" aria-labelledby="hv2-gallery-title">
        <div className="hv2-shell">
          <div className="hv2-section-head">
            <div>
              <span className="hv2-section-kicker">Visual Worlds</span>
              <h2 id="hv2-gallery-title">
                Artwork from the same strange universe.
              </h2>
            </div>
            <p>
              Portraits, landscapes, speculative scenes, and visual experiments
              accompany and extend the music.
            </p>
          </div>

          <div className="hv2-gallery-grid">
            {GALLERY_PREVIEW.map((item) => (
              <Link key={item.src} href="/gallery" className="hv2-gallery-item">
                <img src={item.src} alt={item.alt} />
              </Link>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <Link href="/gallery" className="res-btn res-btn--dark">
              Explore the full gallery
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* CLOSING INVITATION */}
      <section className="hv2-section" style={{ paddingTop: 0 }}>
        <div className="hv2-shell">
          <div className="hv2-closing-box">
            <div>
              <span className="hv2-section-kicker">Keep Exploring</span>
              <h2>Run, stroll, skip, and explore.</h2>
              <p>
                Follow any path—or move freely among them. Three complete albums
                and one evolving pre-release are here to be explored.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="/albums" className="res-btn res-btn--dark">
                Browse all albums
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/resources" className="res-btn">
                Listening Resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
