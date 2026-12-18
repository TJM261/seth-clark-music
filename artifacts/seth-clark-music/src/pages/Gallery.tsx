import { useState, useEffect, useCallback } from 'react';
import { Link } from 'wouter';
import { X, ChevronLeft, ChevronRight, Maximize2, Images, Sparkles, ArrowUpRight } from 'lucide-react';
import '../styles/gallery.css';

type GalleryCategory =
  | 'All Works'
  | 'Speculative Worlds'
  | 'Portraits & Souls'
  | 'Sky & Horizons'
  | 'Inner Worlds';

interface ArtworkItem {
  filename: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Works'>;
  description: string;
}

const IMAGE_BASE = 'https://sethpeterclarkmusic.com/images/bagallery/original/';

const ARTWORKS: ArtworkItem[] = [
  {
    filename: '1968.jpeg',
    title: '1968',
    category: 'Inner Worlds',
    description: 'A visual echo of 1968—charged with the restless color, memory, and cultural electricity of a turning-point year.',
  },
  {
    filename: 'a-brief-history-of-science-fiction-part-1.jpeg',
    title: 'A Brief History of Science Fiction, Part 1',
    category: 'Speculative Worlds',
    description: 'Opening chapter in a three-part speculative series exploring imagined futures and cosmic storytelling.',
  },
  {
    filename: 'a-brief-history-of-science-fiction-part-2.jpeg',
    title: 'A Brief History of Science Fiction, Part 2',
    category: 'Speculative Worlds',
    description: 'The second movement of the science-fiction triptych, pushing further into strange architecture and synthetic light.',
  },
  {
    filename: 'a-brief-history-of-science-fiction-part-3.jpeg',
    title: 'A Brief History of Science Fiction, Part 3',
    category: 'Speculative Worlds',
    description: 'The closing vision of the series—where mythic imagination meets distant, uncharted horizons.',
  },
  {
    filename: 'all-about-love.jpeg',
    title: 'All About Love',
    category: 'Inner Worlds',
    description: 'A warm, contemplative visual study centered on connection, tenderness, and emotional resonance.',
  },
  {
    filename: 'all-for-love.jpeg',
    title: 'All for Love',
    category: 'Inner Worlds',
    description: 'A companion piece exploring devotion and the quiet gravity of human relationships.',
  },
  {
    filename: 'ank.jpeg',
    title: 'Ank',
    category: 'Speculative Worlds',
    description: 'An enigmatic, symbolic composition balancing ancient motif with surreal modern texture.',
  },
  {
    filename: 'before-the-storm.jpeg',
    title: 'Before the Storm',
    category: 'Sky & Horizons',
    description: 'Atmospheric tension suspended in the final quiet moments before weather and sound break open.',
  },
  {
    filename: 'casteneda-s-bridge.jpeg',
    title: "Castaneda's Bridge",
    category: 'Speculative Worlds',
    description: 'A threshold between the ordinary and the altered—crossing from familiar ground into perception unknown.',
  },
  {
    filename: 'dance.jpeg',
    title: 'Dance',
    category: 'Inner Worlds',
    description: 'Movement translated into color and rhythm, echoing the kinetic pulse behind Seth’s percussion and guitar work.',
  },
  {
    filename: 'diaspora.jpeg',
    title: 'Diaspora',
    category: 'Sky & Horizons',
    description: 'A sweeping study of distance, departure, and the long threads that carry memory across space.',
  },
  {
    filename: 'event-horizon.jpeg',
    title: 'Event Horizon',
    category: 'Speculative Worlds',
    description: 'The luminous boundary where light bends and sound crosses into new, irreversible territory.',
  },
  {
    filename: 'fear.jpeg',
    title: 'Fear',
    category: 'Inner Worlds',
    description: 'An unflinching, dramatic study in shadow, tension, and raw psychological atmosphere.',
  },
  {
    filename: 'ghost-portrait-1.jpeg',
    title: 'Ghost Portrait 1',
    category: 'Portraits & Souls',
    description: 'First of two spectral portrait studies—where presence lingers like a sustained overtone.',
  },
  {
    filename: 'ghost-portrait-2.jpeg',
    title: 'Ghost Portrait 2',
    category: 'Portraits & Souls',
    description: 'Second study in the Ghost Portrait pair, dissolving form into memory and soft translucent light.',
  },
  {
    filename: 'growling-baby-blues.jpeg',
    title: 'Growling Baby Blues',
    category: 'Inner Worlds',
    description: 'Playful, gritty, and expressive—capturing the restless spirit and humor of the blues.',
  },
  {
    filename: 'horizon.jpeg',
    title: 'Horizon',
    category: 'Sky & Horizons',
    description: 'An expansive meeting of earth and sky, built around stillness, scale, and open space.',
  },
  {
    filename: 'i-will-bring-you-light.jpeg',
    title: 'I Will Bring You Light',
    category: 'Inner Worlds',
    description: 'A radiant visual promise—warm illumination breaking through darkness with quiet resolve.',
  },
  {
    filename: 'like-the-sails-of-a-ship.jpeg',
    title: 'Like the Sails of a Ship',
    category: 'Sky & Horizons',
    description: 'Billowing forms and open currents suggesting motion, voyage, and wind-driven momentum.',
  },
  {
    filename: 'mr-rogers-was-right-black-dog-soul-portrait.jpeg',
    title: 'Mr. Rogers Was Right (Black Dog Soul Portrait)',
    category: 'Portraits & Souls',
    description: 'An affectionate soul portrait honoring the quiet warmth, loyalty, and unmistakable character of a beloved black dog.',
  },
  {
    filename: 'nirvana-2012.jpeg',
    title: 'Nirvana 2012',
    category: 'Speculative Worlds',
    description: 'Otherworldly atmosphere and vibrant stillness—also featured as the visual world of Electronica For Mammals.',
  },
  {
    filename: 'of-the-sky.jpeg',
    title: 'Of the Sky',
    category: 'Sky & Horizons',
    description: 'Weightless cloudscape and color study suspended high above the noise of the ground.',
  },
  {
    filename: 'old-man-smoking-a-pipe.jpeg',
    title: 'Old Man Smoking a Pipe',
    category: 'Portraits & Souls',
    description: 'A weathered, contemplative character study shaped by texture, shadow, and lived-in calm.',
  },
  {
    filename: 'one-path.jpeg',
    title: 'One Path',
    category: 'Sky & Horizons',
    description: 'A single route stretching forward—echoing the central theme of two musical worlds converging into one life.',
  },
  {
    filename: 'promethean-conception.jpeg',
    title: 'Promethean Conception',
    category: 'Speculative Worlds',
    description: 'Visual counterpart to Seth’s expansive electronic album—sparking with invention, scale, and synthetic fire.',
  },
  {
    filename: 'some-nights-everything-seems-like-saturn-rising.jpeg',
    title: 'Some Nights Everything Seems Like Saturn Rising',
    category: 'Sky & Horizons',
    description: 'A nocturnal, celestial reverie capturing the strange wonder of late-night skies and planetary scale.',
  },
  {
    filename: 'soul-portait-1.jpeg',
    title: 'Soul Portrait 1',
    category: 'Portraits & Souls',
    description: 'An expressive inner portrait focused on emotional frequency rather than literal likeness.',
  },
  {
    filename: 'soul-portrait-2.jpeg',
    title: 'Soul Portrait 2',
    category: 'Portraits & Souls',
    description: 'The second Soul Portrait study, exploring depth, stillness, and individual spirit through color.',
  },
  {
    filename: 'synthetic-daughter2.jpeg',
    title: 'Synthetic Daughter II',
    category: 'Portraits & Souls',
    description: 'A speculative portrait bridging human warmth and electronic imagination.',
  },
  {
    filename: 'synthetic-daughter3.jpeg',
    title: 'Synthetic Daughter III',
    category: 'Portraits & Souls',
    description: 'The next evolution in the Synthetic Daughter series—vivid, futuristic, and quietly intimate.',
  },
  {
    filename: 'television.jpeg',
    title: 'Television',
    category: 'Speculative Worlds',
    description: 'Static, broadcast glow, and modern signal noise reframed as surreal visual art.',
  },
  {
    filename: 'the-big-question.jpeg',
    title: 'The Big Question',
    category: 'Inner Worlds',
    description: 'A bold, reflective composition built around curiosity, uncertainty, and searching for meaning.',
  },
  {
    filename: 'the-invention-of-the-sky-part-1.jpeg',
    title: 'The Invention of the Sky, Part 1',
    category: 'Sky & Horizons',
    description: 'Part one of a four-work atmospheric suite imagining how color and air first took shape.',
  },
  {
    filename: 'the-invention-of-the-sky-part-2.jpeg',
    title: 'The Invention of the Sky, Part 2',
    category: 'Sky & Horizons',
    description: 'The second movement of the sky suite, expanding into deeper strata of light and cloud.',
  },
  {
    filename: 'the-invention-of-the-sky-part-3.jpeg',
    title: 'The Invention of the Sky, Part 3',
    category: 'Sky & Horizons',
    description: 'Part three shifts the horizon into heightened contrast and dramatic atmospheric movement.',
  },
  {
    filename: 'the-invention-of-the-sky-part-4.jpeg',
    title: 'The Invention of the Sky, Part 4',
    category: 'Sky & Horizons',
    description: 'The fourth and final piece of The Invention of the Sky, resolving into luminous open expanse.',
  },
  {
    filename: 'tortoise.jpeg',
    title: 'Tortoise',
    category: 'Portraits & Souls',
    description: 'A patient, grounded portrait celebrating natural rhythm, longevity, and quiet presence.',
  },
  {
    filename: 'wind-sand-stars.jpeg',
    title: 'Wind, Sand & Stars',
    category: 'Sky & Horizons',
    description: 'Elemental textures of desert air and night sky woven together in an expansive visual meditation.',
  },
  {
    filename: 'woman.jpeg',
    title: 'Woman',
    category: 'Portraits & Souls',
    description: 'An intimate, expressive portrait study balancing poise, light, and emotional depth.',
  },
];

const CATEGORIES: GalleryCategory[] = [
  'All Works',
  'Speculative Worlds',
  'Portraits & Souls',
  'Sky & Horizons',
  'Inner Worlds',
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All Works');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleArtworks =
    activeCategory === 'All Works'
      ? ARTWORKS
      : ARTWORKS.filter((art) => art.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleArtworks.length) % visibleArtworks.length,
    );
  }, [visibleArtworks.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleArtworks.length,
    );
  }, [visibleArtworks.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentArtwork = lightboxIndex !== null ? visibleArtworks[lightboxIndex] : null;

  return (
    <div id="spc-gallery-page">
      {/* HERO */}
      <section className="gl-hero" aria-labelledby="gl-hero-title">
        <div className="gl-hero-ripples" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="gl-shell gl-hero-inner">
          <div className="gl-hero-copy">
            <span className="gl-kicker">Visual Worlds</span>
            <h1 id="gl-hero-title" className="gl-display">
              Artwork from the same <em>strange universe.</em>
            </h1>
            <p className="gl-hero-lead">
              Portraits, speculative landscapes, atmospheric studies, and visual experiments that accompany and extend Seth Peter Clark’s acoustic and electronic music.
            </p>
          </div>

          <div className="gl-hero-card">
            <div className="gl-hero-card-row">
              <Images className="w-5 h-5 text-[#edbf8b] shrink-0" aria-hidden="true" />
              <div>
                <span className="gl-hero-card-label">Complete Collection</span>
                <p className="gl-hero-card-value">{ARTWORKS.length} original artworks</p>
              </div>
            </div>
            <div className="gl-hero-card-divider" aria-hidden="true" />
            <div className="gl-hero-card-row">
              <Sparkles className="w-5 h-5 text-[#edbf8b] shrink-0" aria-hidden="true" />
              <div>
                <span className="gl-hero-card-label">Closer Inspection</span>
                <p className="gl-hero-card-value">Select any piece to open full-screen view</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER BAR & GALLERY GRID */}
      <section className="gl-main" aria-label="Artwork gallery">
        <div className="gl-shell">
          <div className="gl-toolbar">
            <div className="gl-filters" role="group" aria-label="Filter artwork by theme">
              {CATEGORIES.map((category) => {
                const count =
                  category === 'All Works'
                    ? ARTWORKS.length
                    : ARTWORKS.filter((item) => item.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`gl-filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                    aria-pressed={activeCategory === category}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                  >
                    <span>{category}</span>
                    <span className="gl-filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
            <p className="gl-showing" aria-live="polite">
              Showing {visibleArtworks.length} of {ARTWORKS.length} works
            </p>
          </div>

          <div className="gl-grid">
            {visibleArtworks.map((artwork, index) => (
              <article key={artwork.filename} className="gl-card">
                <button
                  type="button"
                  className="gl-card-media"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${artwork.title} in full-screen viewer`}
                >
                  <img
                    src={`${IMAGE_BASE}${artwork.filename}`}
                    alt={artwork.title}
                    loading="lazy"
                  />
                  <span className="gl-card-zoom" aria-hidden="true">
                    <Maximize2 className="w-4 h-4" />
                    <span>View full size</span>
                  </span>
                </button>
                <div className="gl-card-body">
                  <span className="gl-card-category">{artwork.category}</span>
                  <h2 className="gl-card-title gl-display">{artwork.title}</h2>
                  <p className="gl-card-desc">{artwork.description}</p>
                </div>
              </article>
            ))}
          </div>

          {/* BOTTOM CTA */}
          <div className="gl-cta-band">
            <div>
              <span className="gl-cta-kicker">Continue exploring</span>
              <h2 className="gl-display">Hear the music behind the imagery.</h2>
              <p>Step into the four album worlds or reach out to Seth about prints, visual collaborations, or licensing.</p>
            </div>
            <div className="gl-cta-actions">
              <Link href="/albums" className="gl-btn-gold">
                <span>Explore the albums</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="gl-btn-outline">
                <span>Contact Seth</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {currentArtwork && lightboxIndex !== null && (
        <div
          className="gl-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={currentArtwork.title}
          onClick={closeLightbox}
        >
          <div className="gl-lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <div className="gl-lightbox-top">
              <span className="gl-lightbox-counter">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(visibleArtworks.length).padStart(2, '0')} · {currentArtwork.category}
              </span>
              <button
                type="button"
                className="gl-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close full-screen viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="gl-lightbox-frame">
              <button
                type="button"
                className="gl-lightbox-nav gl-lightbox-nav--prev"
                onClick={showPrev}
                aria-label="Previous artwork"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <img
                src={`${IMAGE_BASE}${currentArtwork.filename}`}
                alt={currentArtwork.title}
                className="gl-lightbox-img"
              />

              <button
                type="button"
                className="gl-lightbox-nav gl-lightbox-nav--next"
                onClick={showNext}
                aria-label="Next artwork"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="gl-lightbox-caption">
              <h3 className="gl-display">{currentArtwork.title}</h3>
              <p>{currentArtwork.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
