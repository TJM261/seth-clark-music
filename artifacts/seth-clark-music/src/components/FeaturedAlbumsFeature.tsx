import '../styles/featured-albums-feature.css';

const albums = [
  {
    slug: 'promethean',
    number: '01',
    title: 'Promethean Conception',
    count: '23 electronic works',
    description: 'A symphonically structured collision of solo keyboard, Electronic Percussion Orchestra, and free experimentation through Direct Digital Synthesis.',
    image: 'https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg',
    imageAlt: 'Promethean Conception album artwork',
    href: '/albums/promethean-conception',
    action: 'Enter the sound world',
    notation: 'KEYBOARD / PERCUSSION / SYNTHESIS',
    form: 'The expansive one',
  },
  {
    slug: 'guitar',
    number: '02',
    title: 'All New Good Songs for Guitar',
    count: '14 solo compositions',
    description: 'An intimate fingerstyle collection mapping the emotional frequencies of family, friendship, animals, departure, memory, and return.',
    image: 'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-all-new-good-songs-for-guitar.jpg',
    imageAlt: 'All New Good Songs for Guitar album artwork',
    href: '/albums/all-new-good-songs-for-guitar',
    action: 'Open the songbook',
    notation: 'WOOD / STEEL / MEMORY',
    form: 'The intimate one',
  },
  {
    slug: 'mantis',
    number: '03',
    title: 'Mantis',
    count: '15 experimental works',
    description: 'A fifteen-part sound collage designed for close listening and trance-like focus, built around Mutation Synthesis, transformed waveforms, complex harmonic spectra, and a deeply personal dedication to Patty Liu.',
    image: 'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg',
    imageAlt: 'Mantis album artwork',
    href: '/albums/mantis',
    action: 'Enter the altered state',
    notation: 'MUTATION / WAVEFORM / FOCUS',
    form: 'The altered one',
  },
  {
    slug: 'mammals',
    number: '04',
    title: 'Electronica For Mammals',
    count: 'Coming soon · 4 tracks available',
    description: 'A collaborative electronic album by Seth Clark, Hugo Keith, and Grant Miller featuring electronic percussion orchestra and multi-timbral synthesized soundscapes.',
    image: 'https://sethpeterclarkmusic.com/images/bagallery/original/nirvana-2012.jpeg',
    imageAlt: 'Electronica For Mammals pre-release placeholder artwork',
    href: '/albums/electronica-for-mammals',
    action: 'Hear the pre-release',
    notation: 'THREE ARTISTS / ONE NEW WORLD',
    form: 'The emerging one',
  },
] as const;

export default function FeaturedAlbumsFeature() {
  return (
    <section className="faf" id="featured-albums-feature" aria-labelledby="faf-title">
      <div className="faf-inner">
        <header className="faf-masthead">
          <div>
            <span className="faf-kicker">Featured albums / an invitation to listen</span>
            <h2 id="faf-title"><span>Four collections.</span> <em>Many sides of the same imagination.</em></h2>
          </div>
          <p className="faf-intro">Each album page includes the complete story behind the collection, interactive track cards, official YouTube videos, technical notes, and credits.</p>
        </header>

        <div className="faf-sequence">
          {albums.map((album) => (
            <article className={`faf-record faf-record--${album.slug}`} key={album.slug} aria-labelledby={`faf-${album.slug}-title`}>
              <span className="faf-record-marker" aria-hidden="true">{album.number}</span>
              <div className="faf-record-panel">
                <figure className="faf-art">
                  <img src={album.image} alt={album.imageAlt} loading="lazy" />
                  <figcaption>Collection {album.number} / 04</figcaption>
                </figure>
                <div className="faf-record-copy">
                  <div className="faf-record-top">
                    <span className="faf-overline" data-testid={`status-featured-${album.slug}`}>{album.count}</span>
                    <span className="faf-record-index" aria-hidden="true">SPC—{album.number}</span>
                  </div>
                  <h3 id={`faf-${album.slug}-title`}>{album.title}</h3>
                  <p>{album.description}</p>
                  <a className="faf-cta" href={album.href} data-testid={`link-featured-${album.slug}`} aria-label={`${album.action}: ${album.title}`}>
                    <span>{album.action}</span><span aria-hidden="true">↗</span>
                  </a>
                  <div className="faf-record-foot" aria-hidden="true">
                    <span>{album.notation}</span>
                    <span>{album.form}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="faf-bottomline" aria-hidden="true">
          <span>Four records. No single way through.</span>
          <span>Keep listening / SPC</span>
        </div>
      </div>
    </section>
  );
}