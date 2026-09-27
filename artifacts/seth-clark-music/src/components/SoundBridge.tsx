import { useState } from 'react';

const sounds = [
  {
    id: 'fingerstyle',
    label: 'Fingerstyle',
    kicker: 'Acoustic · Solo guitar',
    title: 'Melody, held in the hands.',
    description: 'Open strings, alternate tunings, and interwoven melody and rhythm turn one guitar into a whole musical landscape.',
    image: 'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-all-new-good-songs-for-guitar.jpg',
    imageAlt: 'All New Good Songs for Guitar album artwork',
    href: '/albums/all-new-good-songs-for-guitar',
    action: 'Explore the guitar album',
  },
  {
    id: 'electronic',
    label: 'Electronic',
    kicker: 'Electronic · Composition',
    title: 'Sound without borders.',
    description: 'Solo keyboard, electronic percussion orchestra, and direct digital synthesis move familiar musical forms into imagined worlds.',
    image: 'https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg',
    imageAlt: 'Promethean Conception album artwork',
    href: '/albums/promethean-conception',
    action: 'Explore the electronic album',
  },
  {
    id: 'experimental',
    label: 'Experimental',
    kicker: 'Experimental · Mutation Synthesis',
    title: 'Change the way sound behaves.',
    description: 'Simple waveforms become shifting textures in Mantis, a fifteen-part sound collage made for close listening.',
    image: 'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg',
    imageAlt: 'Mantis album artwork',
    href: '/albums/mantis',
    action: 'Enter the Mantis sound world',
  },
] as const;

const waveform = [14, 21, 16, 29, 19, 35, 23, 42, 25, 51, 32, 63, 37, 73, 44, 84, 49, 96, 54, 78, 41, 88, 48, 69, 34, 81, 44, 60, 30, 74, 38, 55, 26, 67, 31, 48, 23, 57, 20, 42, 17, 33, 14];

export default function SoundBridge() {
  const [activeSound, setActiveSound] = useState<(typeof sounds)[number]['id']>('fingerstyle');
  const sound = sounds.find(({ id }) => id === activeSound) ?? sounds[0];

  return (
    <section className="snh-bridge" aria-labelledby="snh-bridge-title">
      <div className="snh-shell">
        <div className="snh-bridge-heading snh-reveal">
          <div>
            <span className="snh-kicker">One musical life</span>
            <h2 id="snh-bridge-title" className="snh-display">Follow the sound.</h2>
          </div>
          <p>From strings to synthesis, each path leads somewhere different. Choose one to hear what’s inside.</p>
        </div>

        <div className="snh-bridge-panel snh-reveal" data-sound={sound.id}>
          <div className="snh-bridge-copy">
            <div className="snh-bridge-tabs" role="group" aria-label="Choose a musical path">
              {sounds.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="snh-bridge-tab"
                  aria-pressed={activeSound === option.id}
                  onClick={() => setActiveSound(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="snh-bridge-story" aria-live="polite">
              <span className="snh-bridge-kicker">{sound.kicker}</span>
              <h3 className="snh-display">{sound.title}</h3>
              <p>{sound.description}</p>
              <a className="snh-btn snh-bridge-cta" href={sound.href}>
                {sound.action}<span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="snh-bridge-art-stage">
            <div className="snh-bridge-wave" aria-hidden="true">
              {waveform.map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <figure className="snh-bridge-art" key={sound.id}>
              <img src={sound.image} alt={sound.imageAlt} />
              <figcaption>
                <span>Now exploring</span>
                <strong>{sound.label}</strong>
              </figcaption>
            </figure>
            <span className="snh-bridge-art-note" aria-hidden="true">A sound in motion</span>
          </div>
        </div>
      </div>
    </section>
  );
}