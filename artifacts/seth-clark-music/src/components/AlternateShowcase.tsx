import '../styles/alternate-showcase.css';

type ShowcaseVariant = 'classic' | 'split';

export default function AlternateShowcase({ variant = 'classic' }: { variant?: ShowcaseVariant }) {
  const mediaBase = `${import.meta.env.BASE_URL}media/`;
  const titleId = `as-title-${variant}`;
  const gradientId = `as-signal-gradient-${variant}`;

  return (
    <section
      id={variant === 'classic' ? 'alternate-showcase' : 'split-showcase'}
      className={`as-showcase as-showcase-${variant}`}
      aria-labelledby={titleId}
    >
      <div className="as-world as-world-acoustic" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="metadata" poster={`${mediaBase}sound-bridge-poster.jpg`}>
          <source src={`${mediaBase}sound-bridge-pingpong.mp4`} type="video/mp4" />
        </video>
      </div>
      <div className="as-colorwash" aria-hidden="true" />

      <svg className="as-signal" viewBox="0 0 1440 340" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f6bd91" stopOpacity=".06" />
            <stop offset=".33" stopColor="#f6bd91" stopOpacity=".7" />
            <stop offset=".56" stopColor="#fff0cf" stopOpacity=".85" />
            <stop offset=".76" stopColor="#78d9d5" stopOpacity=".85" />
            <stop offset="1" stopColor="#78d9d5" stopOpacity=".1" />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#${gradientId})`} strokeWidth="1.3">
          <path d="M-20 120 C270 120 400 120 558 120 C670 120 690 160 740 160 C795 160 805 42 857 42 C910 42 919 270 967 270 C1015 270 1036 96 1090 96 C1150 96 1154 200 1220 200 C1300 200 1350 120 1460 120" />
          <path d="M-20 145 C270 145 400 145 558 145 C670 145 690 185 740 185 C795 185 805 67 857 67 C910 67 919 295 967 295 C1015 295 1036 121 1090 121 C1150 121 1154 225 1220 225 C1300 225 1350 145 1460 145" />
          <path d="M-20 170 C270 170 400 170 558 170 C670 170 690 210 740 210 C795 210 805 92 857 92 C910 92 919 320 967 320 C1015 320 1036 146 1090 146 C1150 146 1154 250 1220 250 C1300 250 1350 170 1460 170" />
          <path d="M-20 195 C270 195 400 195 558 195 C670 195 690 235 740 235 C795 235 805 117 857 117 C910 117 919 345 967 345 C1015 345 1036 171 1090 171 C1150 171 1154 275 1220 275 C1300 275 1350 195 1460 195" />
        </g>
      </svg>

      <div className="as-content">
        <div className="as-topline">
          <span className="as-index">02 / A SECOND WAY IN</span>
          <span className="as-topline-rule" />
          <span className="as-project">SETH PETER CLARK · THE SOUND BRIDGE</span>
        </div>

        <div className="as-story">
          <p className="as-eyebrow"><span className="as-eyebrow-line" /> THE SPACE BETWEEN INSTRUMENTS</p>
          <h2 id={titleId}>
            <span>A string</span>
            <span>can become</span>
            <em>a universe.</em>
          </h2>
          <p className="as-deck">
            One musical life, moving from the intimacy of fingerstyle guitar to the vast,
            imagined worlds of electronic composition.
          </p>
          <a className="as-main-link" href="/albums" data-testid={`link-sound-bridge-${variant}-all-albums`}>
            Explore the music <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="as-bottom" aria-label="Choose a listening path">
          <a className="as-path as-path-acoustic" href="/albums/all-new-good-songs-for-guitar" data-testid={`link-sound-bridge-${variant}-acoustic-album`}>
            <span className="as-path-number">01 / ACOUSTIC</span>
            <span className="as-path-title">The song in the hands</span>
            <span className="as-path-action">Hear the guitar album <span aria-hidden="true">↗</span></span>
          </a>
          <a className="as-path as-path-electronic" href="/albums/promethean-conception" data-testid={`link-sound-bridge-${variant}-electronic-album`}>
            <span className="as-path-number">02 / ELECTRONIC</span>
            <span className="as-path-title">The world beyond the string</span>
            <span className="as-path-action">Enter Promethean Conception <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </div>
      <div className="as-world as-world-electronic">
        <img src={`${mediaBase}event-horizon.jpeg`} alt="Event Horizon artwork by Seth Peter Clark" loading="lazy" />
      </div>
      {variant === 'classic' && <span className="as-side-label" aria-hidden="true">WOOD & STEEL&nbsp; / &nbsp;WAVE & WIRE</span>}
    </section>
  );
}