import '../styles/signal-band.css';

const sounds = [
  'Solo acoustic guitar',
  'Electronic percussion orchestra',
  'Direct digital synthesis',
  'Alternate tunings',
  'Science-fiction soundscapes',
];

export default function SignalBand() {
  return (
    <section className="snh-signal" aria-label="The sounds behind Seth's music">
      <div className="snh-signal-ribbon">
        <ul className="snh-signal-terms">
          {sounds.map((sound) => <li key={sound}>{sound}</li>)}
        </ul>
      </div>
    </section>
  );
}