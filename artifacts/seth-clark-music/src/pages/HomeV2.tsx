import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import AlternateShowcase from '@/components/AlternateShowcase';
import SignalBand from '@/components/SignalBand';
import AboutSethFeature from '@/components/AboutSethFeature';
import FeaturedAlbumsFeature from '@/components/FeaturedAlbumsFeature';
import '../styles/resources.css';
import '../styles/home-v2.css';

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

export default function HomeV2() {
  return (
    <div className="hv2-page">
      {/* V1 SHOWCASE + SIGNAL BAND + ABOUT SETH + FEATURED ALBUMS */}
      <AlternateShowcase />
      <SignalBand />
      <AboutSethFeature />
      <FeaturedAlbumsFeature />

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
