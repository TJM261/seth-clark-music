import { Link } from 'wouter';
import '../styles/albums-overview.css';

export default function AlbumsOverview() {
  return (
    <div id="spc-albums-overview">
      {/* REDESIGNED SHOWCASE HERO */}
      <section className="ao-hero" aria-labelledby="ao-title">
        <div className="ao-shell ao-hero-grid">
          <div className="ao-hero-copy">
            <span className="ao-kicker">The albums</span>
            <h1 id="ao-title" className="ao-display">
              Four collections.<span>Four sound worlds.</span>
            </h1>
            <p>
              Explore the acoustic, electronic, altered-state, and collaborative sides of Seth
              Peter Clark’s work. Each album page contains the complete collection, its full story,
              official videos, track notes, credits, and technical details.
            </p>
            <div className="ao-actions">
              <a className="ao-btn ao-btn-gold" href="#collections">
                Choose an album ↓
              </a>
              <Link className="ao-btn ao-btn-ghost" href="/about-me/the-complete-journey">
                Read the complete journey
              </Link>
            </div>
          </div>

          <div className="ao-hero-frame" aria-label="Album cover collection">
            <div className="ao-hero-frame-head">
              <span>Four Album Worlds</span>
              <span className="ao-hero-frame-sub">56 Works &amp; Previews</span>
            </div>
            <div className="ao-hero-covers">
              <Link href="/albums/promethean-conception" className="ao-hero-tile">
                <div className="ao-hero-tile-img">
                  <img
                    src="https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg"
                    alt="Promethean Conception album cover"
                  />
                </div>
                <div className="ao-hero-tile-meta">
                  <strong>Promethean Conception</strong>
                  <span>23 electronic works</span>
                </div>
              </Link>

              <Link href="/albums/all-new-good-songs-for-guitar" className="ao-hero-tile">
                <div className="ao-hero-tile-img">
                  <img
                    src="https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-all-new-good-songs-for-guitar.jpg"
                    alt="All New Good Songs for Guitar album cover"
                  />
                </div>
                <div className="ao-hero-tile-meta">
                  <strong>All New Good Songs</strong>
                  <span>14 fingerstyle pieces</span>
                </div>
              </Link>

              <Link href="/albums/mantis" className="ao-hero-tile">
                <div className="ao-hero-tile-img">
                  <img
                    src="https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg"
                    alt="Mantis album cover"
                  />
                </div>
                <div className="ao-hero-tile-meta">
                  <strong>Mantis</strong>
                  <span>15 sound-collage works</span>
                </div>
              </Link>

              <Link href="/albums/electronica-for-mammals" className="ao-hero-tile">
                <div className="ao-hero-tile-img">
                  <img
                    src="https://sethpeterclarkmusic.com/images/bagallery/original/nirvana-2012.jpeg"
                    alt="Electronica For Mammals pre-release artwork"
                  />
                </div>
                <div className="ao-hero-tile-meta">
                  <strong>Electronica For Mammals</strong>
                  <span>4 pre-release previews</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="ao-section ao-intro">
        <div className="ao-shell ao-intro-grid">
          <div>
            <span className="ao-kicker">The collection</span>
            <h2 className="ao-ed-heading">Different instruments. The same need to discover.</h2>
          </div>
          <div className="ao-intro-copy">
            <p>
              One album begins with wood, steel, open tunings, and the emotional frequency of
              personal relationships. Another moves through synthesizers, percussion systems, found
              sound, and imagined worlds. Mantis enters a more concentrated fifteen-part listening
              environment built around Mutation Synthesis, composite waveforms, trance states, and
              the memory of Patty Liu.
            </p>
            <p>
              Together, they present multiple sides of the same musical life: intimate narrative
              composition, expansive electronic architecture, experimental work focused on sound
              itself, and collaborative sound design still unfolding in public.
            </p>
            <div className="ao-pill-row">
              <span className="ao-pill">Solo fingerstyle guitar</span>
              <span className="ao-pill">Electronic percussion orchestra</span>
              <span className="ao-pill">Direct digital synthesis</span>
              <span className="ao-pill">Alternate tunings</span>
              <span className="ao-pill">Keyboard works</span>
              <span className="ao-pill">Mutation Synthesis</span>
              <span className="ao-pill">Granular sound</span>
              <span className="ao-pill">Multi-timbral synthesis</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOUR COLLECTIONS */}
      <section
        className="ao-section ao-collections"
        id="collections"
        aria-labelledby="ao-collections-title"
      >
        <div className="ao-shell">
          <div className="ao-section-head">
            <div>
              <span className="ao-kicker">Choose a collection</span>
              <h2 id="ao-collections-title" className="ao-ed-heading">
                Enter through any door.
              </h2>
            </div>
            <p>
              All album pages are interactive and include complete descriptions, searchable track
              listings, embedded official videos, credits, and technical notes.
            </p>
          </div>

          <div className="ao-album-list">
            <article className="ao-album">
              <div className="ao-album-media">
                <img
                  src="https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg"
                  alt="Promethean Conception album artwork"
                />
              </div>
              <div className="ao-album-copy">
                <div className="ao-album-top">
                  <span className="ao-kicker">Electronic collection</span>
                  <span className="ao-album-num">01</span>
                </div>
                <h3 className="ao-display">Promethean Conception</h3>
                <p>
                  A symphonically structured exploration of solo keyboard, Electronic Percussion
                  Orchestra, and free experimentation through Direct Digital Synthesis. The
                  collection moves from recognizable Western musical forms into cinematic
                  territories of timbre, rhythm, and pure sound.
                </p>
                <div className="ao-meta">
                  <span>23 works</span>
                  <span>3 compositional modes</span>
                  <span>Official videos</span>
                </div>
                <div className="ao-album-actions">
                  <Link className="ao-btn ao-btn-gold" href="/albums/promethean-conception">
                    Explore Promethean Conception →
                  </Link>
                </div>
              </div>
            </article>

            <article className="ao-album">
              <div className="ao-album-media">
                <img
                  src="https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-all-new-good-songs-for-guitar.jpg"
                  alt="All New Good Songs for Guitar album artwork"
                />
              </div>
              <div className="ao-album-copy">
                <div className="ao-album-top">
                  <span className="ao-kicker">Fingerstyle collection</span>
                  <span className="ao-album-num">02</span>
                </div>
                <h3 className="ao-serif">All New Good Songs for Guitar</h3>
                <p>
                  An intimate collection of solo acoustic fingerstyle compositions that translates
                  the emotional frequencies of personal relationships into music. Its pieces draw
                  from family, friendship, animals, memory, departure, and return.
                </p>
                <div className="ao-meta">
                  <span>14 compositions</span>
                  <span>Solo steel-string guitar</span>
                  <span>Alternate tunings</span>
                </div>
                <div className="ao-album-actions">
                  <Link className="ao-btn ao-btn-gold" href="/albums/all-new-good-songs-for-guitar">
                    Explore All New Good Songs for Guitar →
                  </Link>
                </div>
              </div>
            </article>

            <article className="ao-album">
              <div className="ao-album-media">
                <img
                  src="https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg"
                  alt="Mantis album artwork"
                />
              </div>
              <div className="ao-album-copy">
                <div className="ao-album-top">
                  <span className="ao-kicker">Experimental electronic collection</span>
                  <span className="ao-album-num">03</span>
                </div>
                <h3 className="ao-display">Mantis</h3>
                <p>
                  A fifteen-part sound collage designed to induce trance states through close
                  listening. Its central process is Mutation Synthesis, which rapidly switches
                  among simple waveforms to produce complex composite spectra. The title work uses
                  580 note statements and is dedicated to Patty Liu.
                </p>
                <div className="ao-meta">
                  <span>15 works</span>
                  <span>Mutation Synthesis</span>
                  <span>Granular and transformed sound</span>
                </div>
                <div className="ao-album-actions">
                  <Link className="ao-btn ao-btn-gold" href="/albums/mantis">
                    Explore Mantis →
                  </Link>
                </div>
              </div>
            </article>

            <article className="ao-album">
              <div className="ao-album-media">
                <img
                  src="https://sethpeterclarkmusic.com/images/bagallery/original/nirvana-2012.jpeg"
                  alt="Electronica For Mammals pre-release artwork"
                />
              </div>
              <div className="ao-album-copy">
                <div className="ao-album-top">
                  <span className="ao-kicker">Coming soon / pre-release</span>
                  <span className="ao-album-num">04</span>
                </div>
                <h3 className="ao-display">Electronica For Mammals</h3>
                <p>
                  A collaborative electronic album by Seth Clark, Hugo Keith, and Grant Miller
                  featuring electronic percussion orchestra and multi-timbral synthesized
                  soundscapes. Four tracks are available now while the complete album and official
                  cover art continue to develop.
                </p>
                <div className="ao-meta">
                  <span>4 preview tracks</span>
                  <span>Collaborative electronic work</span>
                  <span>Full release coming soon</span>
                </div>
                <div className="ao-album-actions">
                  <Link className="ao-btn ao-btn-gold" href="/albums/electronica-for-mammals">
                    Hear the pre-release →
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CHOOSE BY MOOD */}
      <section className="ao-section ao-compare">
        <div className="ao-shell">
          <div className="ao-section-head">
            <div>
              <span className="ao-kicker">Not sure where to start?</span>
              <h2 className="ao-ed-heading">Choose by mood.</h2>
            </div>
            <p>
              There is no required order. Start with the instrument, atmosphere, or type of
              storytelling that feels most compelling.
            </p>
          </div>

          <div className="ao-compare-grid">
            <article className="ao-compare-card">
              <div>
                <span className="ao-compare-kicker">Acoustic · Fingerstyle</span>
                <h3 className="ao-serif">For intimacy, melody, and human connection.</h3>
                <ul>
                  <li>Intimate solo performances</li>
                  <li>Melodic and emotional storytelling</li>
                  <li>Alternate tunings and fingerstyle technique</li>
                  <li>Music inspired by people, animals, and memory</li>
                </ul>
              </div>
              <Link className="ao-compare-link" href="/albums/all-new-good-songs-for-guitar">
                Open the acoustic collection →
              </Link>
            </article>

            <article className="ao-compare-card">
              <div>
                <span className="ao-compare-kicker">Electronic · Symphonic</span>
                <h3 className="ao-display">For cinematic scale and electronic architecture.</h3>
                <ul>
                  <li>Expansive and cinematic sound worlds</li>
                  <li>Keyboard, percussion, and synthesis</li>
                  <li>Science-fiction imagery and strange narratives</li>
                  <li>Experimental sound design and transformed timbres</li>
                </ul>
              </div>
              <Link className="ao-compare-link" href="/albums/promethean-conception">
                Open the electronic collection →
              </Link>
            </article>

            <article className="ao-compare-card">
              <div>
                <span className="ao-compare-kicker">Experimental · Sound Collage</span>
                <h3 className="ao-display">For close listening and altered focus.</h3>
                <ul>
                  <li>A fifteen-part sound collage rather than background music</li>
                  <li>Mutation Synthesis and complex composite waveforms</li>
                  <li>Close listening, trance states, and heightened focus</li>
                  <li>The title work’s dedication to Patty Liu and the 580 Freeway</li>
                </ul>
              </div>
              <Link className="ao-compare-link" href="/albums/mantis">
                Open Mantis →
              </Link>
            </article>

            <article className="ao-compare-card">
              <div>
                <span className="ao-compare-kicker">Pre-Release · Collaborative</span>
                <h3 className="ao-display">For collaboration and sound still becoming.</h3>
                <ul>
                  <li>Electronic percussion orchestra and multi-timbral soundscapes</li>
                  <li>New timbres created from software, hardware, and transformed samples</li>
                  <li>Four available preview tracks</li>
                  <li>A full album and official cover still to be revealed</li>
                </ul>
              </div>
              <Link className="ao-compare-link" href="/albums/electronica-for-mammals">
                Hear the pre-release →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="ao-closing">
        <div className="ao-shell">
          <div className="ao-closing-box">
            <div>
              <h2>Four paths. Start anywhere.</h2>
              <p>
                Move freely among the albums, their stories, and their visual worlds. Three are
                complete collections; Electronica For Mammals invites you into the process before
                the full release arrives.
              </p>
            </div>
            <div className="ao-closing-actions">
              <Link className="ao-btn ao-btn-dark" href="/about-me/the-complete-journey">
                Read the complete journey →
              </Link>
              <Link className="ao-btn ao-btn-outline-dark" href="/gallery">
                Explore the gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
