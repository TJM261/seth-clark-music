import '../styles/about-seth-feature.css';

const portrait = 'https://sethpeterclarkmusic.com/images/2026/06/17/seth-peter-clark-music-website-about-page-seth-clark-headshot.jpg';

export default function AboutSethFeature() {
  return (
    <section id="about-seth-feature" className="asf" aria-labelledby="asf-title">
      <div className="asf-ripples" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="asf-inner">
        <div className="asf-topline snh-reveal">
          <span className="asf-section-number">01 / THE PERSON BEHIND THE SOUND</span>
          <span className="asf-topline-rule" aria-hidden="true" />
          <span className="asf-topline-end">SETH PETER CLARK</span>
        </div>

        <div className="asf-layout">
          <div className="asf-story snh-reveal">
            <span className="asf-eyebrow"><span className="asf-eyebrow-mark" aria-hidden="true" /> About Seth</span>
            <h2 id="asf-title">A life in <em>two frequencies.</em></h2>
            <div className="asf-story-bottom">
              <p className="asf-lead">It began with classical guitar lessons and a Beatles obsession at twelve, in upstate New York. It didn’t stay in one place.</p>
              <p className="asf-detail">Jazz ensemble, marching percussion, and concert band widened the map. Fingerstyle guitar and alternate tunings made room for melody, harmony, and counterpoint in a single pair of hands; electronic composition opened a world of synthesis and sounds that had yet to exist.</p>
              <a className="asf-link" href="/about-me" data-testid="link-about-seth-feature-biography">
                <span>Read Seth’s story</span>
                <span className="asf-link-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <figure className="asf-portrait snh-reveal">
            <div className="asf-image-wrap">
              <img src={portrait} alt="Portrait of Seth Peter Clark" loading="lazy" />
              <span className="asf-image-index" aria-hidden="true">SPC / PORTRAIT 01</span>
            </div>
            <figcaption>
              <span>COMPOSER <b>/</b> GUITARIST <b>/</b> EXPLORER OF SOUND</span>
              <a href="/about-me" data-testid="link-about-seth-feature-portrait">THE STORY CONTINUES <span aria-hidden="true">↗</span></a>
            </figcaption>
          </figure>
        </div>

        <div className="asf-footer snh-reveal" aria-label="Seth's musical paths">
          <span>One musical life</span>
          <span className="asf-footer-track" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></span>
          <span>Wood &amp; steel <b>—</b> wave &amp; wire</span>
        </div>
      </div>
    </section>
  );
}