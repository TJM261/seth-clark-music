import { useEffect } from 'react';
import '../styles/home.css';

export default function Home() {
  useEffect(() => {
    const home = document.getElementById('spc-new-home');
    if (!home) return;
    
    const items = home.querySelectorAll('.snh-reveal');
    
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px' });
    
    items.forEach((item) => observer.observe(item));
    
    return () => observer.disconnect();
  }, []);

  return (
    <div id="spc-new-home">
      <section className="snh-hero" aria-labelledby="snh-home-title">
        <div className="snh-shell snh-hero-grid">
          <div className="snh-hero-copy snh-reveal">
            <span className="snh-kicker">Welcome. I’m Seth Peter Clark.</span>
            <h1 id="snh-home-title" className="snh-display">Two paths.<span>One musical life.</span></h1>
            <p>Acoustic fingerstyle storytelling meets electronic composition, percussion orchestras, Mutation Synthesis, direct digital synthesis, and science-fiction sound worlds.</p>
            <div className="snh-actions">
              <a className="snh-btn snh-btn-light" href="https://sethpeterclarkmusic.com/albums">Explore the albums →</a>
              <a className="snh-btn snh-btn-outline" href="https://sethpeterclarkmusic.com/about-me">Read my story</a>
            </div>
          </div>

          <div className="snh-collage snh-reveal" aria-label="Selected Seth Peter Clark albums and gallery artwork">
            <div className="snh-collage-card snh-collage-one">
              <img src="https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg" alt="Mantis album artwork" />
            </div>
            <div className="snh-collage-card snh-collage-two">
              <img src="https://sethpeterclarkmusic.com/images/bagallery/original/casteneda-s-bridge.jpeg" alt="Casteneda's Bridge artwork" />
            </div>
            <div className="snh-collage-card snh-collage-three">
              <img src="https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg" alt="Promethean Conception album artwork" />
            </div>
            <div className="snh-collage-card snh-collage-four">
              <img src="https://sethpeterclarkmusic.com/images/bagallery/original/event-horizon.jpeg" alt="Event Horizon artwork" />
            </div>
            <div className="snh-collage-card snh-collage-five">
              <img src="https://sethpeterclarkmusic.com/images/bagallery/original/before-the-storm.jpeg" alt="Before the Storm artwork" />
            </div>

            <div className="snh-collage-badge snh-badge-one">Fingerstyle<br />＋<br />Electronic</div>
            <div className="snh-collage-badge snh-badge-two">Sound<br />＋<br />Image</div>
            <div className="snh-collage-badge snh-badge-three">Acoustic<br />＋<br />Memory</div>
            <div className="snh-collage-badge snh-badge-four">Synthesis<br />＋<br />Story</div>
          </div>
        </div>
      </section>

      <div className="snh-marquee" aria-hidden="true">
        <div className="snh-marquee-track">
          <span>Solo acoustic guitar</span><span>Electronic percussion orchestra</span><span>Direct digital synthesis</span><span>Alternate tunings</span><span>Science-fiction soundscapes</span>
          <span>Solo acoustic guitar</span><span>Electronic percussion orchestra</span><span>Direct digital synthesis</span><span>Alternate tunings</span><span>Science-fiction soundscapes</span>
        </div>
      </div>

      <section className="snh-section snh-intro">
        <div className="snh-shell snh-intro-grid">
          <div className="snh-reveal">
            <span className="snh-kicker" style={{ color: 'var(--spc-purple)' }}>The work</span>
            <h2 className="snh-display">Music built between the familiar and the impossible.</h2>
          </div>
          <div className="snh-intro-copy snh-reveal">
            <p>My musical life has always followed two distinct but deeply entangled paths. One is rooted in the intimate architecture of solo fingerstyle guitar—melody, harmony, rhythm, and counterpoint carried by a single instrument.</p>
            <p>The other moves outward into electronic systems, synthetic timbres, detuned percussion, algorithmic structures, and imagined worlds. Together, these practices form one evolving body of work.</p>
            <div className="snh-pill-row">
              <span className="snh-pill">Fingerstyle guitar</span>
              <span className="snh-pill">Solo keyboard</span>
              <span className="snh-pill">Sound synthesis</span>
              <span className="snh-pill">Percussion orchestra</span>
              <span className="snh-pill">Experimental music</span>
            </div>
            <a className="snh-btn snh-btn-outline" href="https://sethpeterclarkmusic.com/about-me">The full journey →</a>
          </div>
        </div>
      </section>

      <section className="snh-section snh-albums" aria-labelledby="snh-albums-title">
        <div className="snh-shell">
          <div className="snh-section-head snh-reveal">
            <div>
              <span className="snh-kicker" style={{ color: 'var(--spc-cyan)' }}>Featured albums</span>
              <h2 id="snh-albums-title" className="snh-display">Four collections.<br />Many sides of the same imagination.</h2>
            </div>
            <p>Each album page includes the complete story behind the collection, interactive track cards, official YouTube videos, technical notes, and credits.</p>
          </div>

          <div className="snh-album-grid">
            <article className="snh-album snh-album-electronic snh-reveal">
              <img src="https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg" alt="Promethean Conception album artwork" />
              <div className="snh-album-content">
                <span className="snh-album-tag">23 electronic works</span>
                <h3 className="snh-display">Promethean Conception</h3>
                <p>A symphonically structured collision of solo keyboard, Electronic Percussion Orchestra, and free experimentation through Direct Digital Synthesis.</p>
                <a className="snh-btn" href="https://sethpeterclarkmusic.com/albums/promethean-conception">Enter the sound world →</a>
              </div>
            </article>

            <article className="snh-album snh-album-guitar snh-reveal">
              <img src="https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-all-new-good-songs-for-guitar.jpg" alt="All New Good Songs for Guitar album artwork" />
              <div className="snh-album-content">
                <span className="snh-album-tag">14 solo compositions</span>
                <h3 className="snh-serif">All New Good Songs for Guitar</h3>
                <p>An intimate fingerstyle collection mapping the emotional frequencies of family, friendship, animals, departure, memory, and return.</p>
                <a className="snh-btn" href="https://sethpeterclarkmusic.com/albums/all-new-good-songs-for-guitar">Open the songbook →</a>
              </div>
            </article>

            <article className="snh-album snh-album-mantis snh-reveal">
              <img src="https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg" alt="Mantis album artwork" />
              <div className="snh-album-content">
                <span className="snh-album-tag">15 experimental works</span>
                <h3 className="snh-display">Mantis</h3>
                <p>A fifteen-part sound collage designed for close listening and trance-like focus, built around Mutation Synthesis, transformed waveforms, complex harmonic spectra, and a deeply personal dedication to Patty Liu.</p>
                <a className="snh-btn" href="https://sethpeterclarkmusic.com/albums/mantis">Enter the altered state →</a>
              </div>
            </article>

            <article className="snh-album snh-album-mammals snh-reveal">
              <img src="https://sethpeterclarkmusic.com/images/bagallery/original/nirvana-2012.jpeg" alt="Electronica For Mammals pre-release placeholder artwork" />
              <div className="snh-album-content">
                <span className="snh-album-tag">Coming soon · 4 tracks available</span>
                <h3 className="snh-display">Electronica For Mammals</h3>
                <p>A collaborative electronic album by Seth Clark, Hugo Keith, and Grant Miller featuring electronic percussion orchestra and multi-timbral synthesized soundscapes.</p>
                <a className="snh-btn" href="https://sethpeterclarkmusic.com/albums/electronica-for-mammals">Hear the pre-release →</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="snh-section snh-about">
        <div className="snh-shell snh-about-grid">
          <div className="snh-about-image snh-reveal">
            <img src="https://sethpeterclarkmusic.com/images/2026/06/17/seth-peter-clark-music-website-about-page-seth-clark-headshot.jpg" alt="Seth Peter Clark" />
            <div className="snh-note">Composer, fingerstyle guitarist, electronic musician, teacher, and lifelong explorer of sound.</div>
          </div>

          <div className="snh-about-copy snh-reveal">
            <span className="snh-kicker" style={{ color: 'var(--spc-cyan)' }}>About Seth</span>
            <h2 className="snh-display">Classical foundations. Eclectic roots. No fixed destination.</h2>
            <p>The journey began with classical guitar lessons as a Beatles-obsessed twelve-year-old in upstate New York, expanded through jazz ensemble, marching percussion, and concert band, and eventually moved into alternate tunings, electronic composition, and radical sound design.</p>

            <div className="snh-journey">
              <div className="snh-journey-item">
                <span className="snh-journey-number">01</span>
                <div><h3>Acoustic revelation</h3><p>Fingerstyle composition became a way to combine melody, harmony, counterpoint, and personal narrative in a single performance.</p></div>
              </div>
              <div className="snh-journey-item">
                <span className="snh-journey-number">02</span>
                <div><h3>Electronic frontier</h3><p>Studies in algorithmic composition, recording media, synthesis, improvisation, and experimental systems opened an entirely different sonic language.</p></div>
              </div>
              <div className="snh-journey-item">
                <span className="snh-journey-number">03</span>
                <div><h3>Synthesizing two worlds</h3><p>Today, acoustic intimacy and science-fiction scale continue to inform and challenge one another.</p></div>
              </div>
            </div>

            <a className="snh-btn snh-btn-light" href="https://sethpeterclarkmusic.com/about-me">Read the complete biography →</a>
          </div>
        </div>
      </section>

      <section className="snh-section snh-listen">
        <div className="snh-shell">
          <div className="snh-section-head snh-reveal">
            <div>
              <span className="snh-kicker" style={{ color: 'var(--spc-purple)' }}>Choose a path</span>
              <h2 className="snh-display">Begin with wood and steel—or step into the machine.</h2>
            </div>
            <p>Both paths are personal, narrative, and exploratory. The instruments change. The impulse to discover what a sound can mean remains the same.</p>
          </div>

          <div className="snh-listen-grid">
            <article className="snh-listen-card snh-listen-acoustic snh-reveal">
              <div>
                <span className="snh-kicker">Acoustic</span>
                <h3 className="snh-serif">Melody held in the hands.</h3>
                <p>Solo steel-string guitar, alternate tunings, open strings, counterpoint, and compositions inspired by the individual energy of people and animals.</p>
              </div>
              <a className="snh-btn snh-btn-dark" href="https://sethpeterclarkmusic.com/albums/all-new-good-songs-for-guitar">Hear the guitar album →</a>
            </article>

            <article className="snh-listen-card snh-listen-electronic snh-reveal">
              <div>
                <span className="snh-kicker" style={{ color: 'var(--spc-cyan)' }}>Electronic</span>
                <h3 className="snh-display">Sound without borders.</h3>
                <p>Generative piano, synthetic timbres, found sounds, phase vocoding, tape manipulation, and percussion orchestras built for imagined worlds.</p>
              </div>
              <a className="snh-btn snh-btn-light" href="https://sethpeterclarkmusic.com/albums/promethean-conception">Hear the electronic album →</a>
            </article>

            <article className="snh-listen-card snh-listen-mantis snh-reveal">
              <div>
                <span className="snh-kicker">Experimental electronic</span>
                <h3 className="snh-display">Alter the listening state.</h3>
                <p>A focused fifteen-part sound collage using Mutation Synthesis and other electronic processes to reshape simple waveforms into complex spectra and altered states of attention.</p>
              </div>
              <a className="snh-btn" href="https://sethpeterclarkmusic.com/albums/mantis">Hear Mantis →</a>
            </article>

            <article className="snh-listen-card snh-listen-mammals snh-reveal">
              <div>
                <span className="snh-kicker">Coming soon / pre-release</span>
                <h3 className="snh-display">Hear sound become something new.</h3>
                <p>Electronic percussion orchestra, multi-timbral synthesized soundscapes, transformed samples, and collaborative sound design from Seth Clark, Hugo Keith, and Grant Miller.</p>
              </div>
              <a className="snh-btn" href="https://sethpeterclarkmusic.com/albums/electronica-for-mammals">Hear the first four tracks →</a>
            </article>
          </div>
        </div>
      </section>

      <section className="snh-section snh-gallery">
        <div className="snh-shell">
          <div className="snh-section-head snh-reveal">
            <div>
              <span className="snh-kicker" style={{ color: 'var(--spc-pink)' }}>Visual worlds</span>
              <h2 className="snh-display">Artwork from the same strange universe.</h2>
            </div>
            <p>Portraits, landscapes, speculative scenes, and visual experiments accompany and extend the music.</p>
          </div>

          <div className="snh-gallery-grid">
            <a className="snh-gallery-item snh-g1 snh-reveal" href="https://sethpeterclarkmusic.com/gallery"><img src="https://sethpeterclarkmusic.com/images/bagallery/original/a-brief-history-of-science-fiction-part-1.jpeg" alt="A Brief History of Science Fiction artwork" /></a>
            <a className="snh-gallery-item snh-g2 snh-reveal" href="https://sethpeterclarkmusic.com/gallery"><img src="https://sethpeterclarkmusic.com/images/bagallery/original/diaspora.jpeg" alt="Diaspora artwork" /></a>
            <a className="snh-gallery-item snh-g3 snh-reveal" href="https://sethpeterclarkmusic.com/gallery"><img src="https://sethpeterclarkmusic.com/images/bagallery/original/ank.jpeg" alt="Ank artwork" /></a>
            <a className="snh-gallery-item snh-g4 snh-reveal" href="https://sethpeterclarkmusic.com/gallery"><img src="https://sethpeterclarkmusic.com/images/bagallery/original/fear.jpeg" alt="Fear artwork" /></a>
            <a className="snh-gallery-item snh-g5 snh-reveal" href="https://sethpeterclarkmusic.com/gallery"><img src="https://sethpeterclarkmusic.com/images/bagallery/original/i-will-bring-you-light.jpeg" alt="I Will Bring You Light artwork" /></a>
            <a className="snh-gallery-item snh-g6 snh-reveal" href="https://sethpeterclarkmusic.com/gallery"><img src="https://sethpeterclarkmusic.com/images/bagallery/original/1968.jpeg" alt="1968 artwork" /></a>
          </div>
          <div className="snh-gallery-action snh-reveal">
            <a className="snh-btn snh-btn-outline" href="https://sethpeterclarkmusic.com/gallery">Explore the full gallery →</a>
          </div>
        </div>
      </section>

      <section className="snh-closing">
        <div className="snh-shell snh-closing-grid">
          <h2 className="snh-display snh-reveal">Run, stroll, skip, and explore.</h2>
          <div className="snh-reveal">
            <p>Follow any path—or move freely among them. Three complete albums and one evolving pre-release are here to be explored.</p>
            <div className="snh-actions">
              <a className="snh-btn snh-btn-dark" href="https://sethpeterclarkmusic.com/albums">Browse all albums →</a>
              <a className="snh-btn snh-btn-outline" href="https://sethpeterclarkmusic.com/gallery">View the gallery</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}