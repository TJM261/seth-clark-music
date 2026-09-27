import '../styles/signal-band.css';

const sounds = [
  { id: 'acoustic', label: 'Solo acoustic guitar' },
  { id: 'percussion', label: 'Electronic percussion orchestra' },
  { id: 'synthesis', label: 'Direct digital synthesis' },
  { id: 'tunings', label: 'Alternate tunings' },
  { id: 'soundscapes', label: 'Science-fiction soundscapes' },
] as const;

export default function SignalBand() {
  return (
    <div className="snh-signal" role="group" aria-label="The sounds behind Seth's music">
      <div className="snh-signal-intro">
        <span className="snh-signal-live" aria-hidden="true" />
        <span>SOUND<br />IN MOTION</span>
      </div>
      <div className="snh-signal-grid">
        {sounds.map((sound, index) => (
          <div className={`snh-signal-item snh-signal-item--${sound.id}`} key={sound.id}>
            <span className="snh-signal-index" aria-hidden="true">0{index + 1} / 05</span>
            <span className="snh-signal-label">{sound.label}</span>
            <span className="snh-signal-wave" aria-hidden="true">
              {Array.from({ length: 9 }, (_, bar) => <i key={bar} />)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}