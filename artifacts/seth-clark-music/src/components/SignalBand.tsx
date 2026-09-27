import '../styles/signal-band.css';

export default function SignalBand() {
  return (
    <section className="snh-signal" aria-labelledby="snh-signal-title">
      <div className="snh-signal-inner">
        <div className="snh-signal-folio" aria-hidden="true">
          <span>WOOD / WIRE</span>
          <span className="snh-signal-folio-rule" />
          <span>AN INTERLUDE</span>
        </div>

        <div className="snh-signal-statement">
          <p className="snh-signal-overline">A thought between the sounds</p>
          <h2 id="snh-signal-title">
            Begin with a string.<br />
            <em>End somewhere impossible.</em>
          </h2>
        </div>

        <div className="snh-signal-aside">
          <span className="snh-signal-aside-mark" aria-hidden="true" />
          <p>Whether played by hand or built from circuitry, the question stays the same: <i>what else could this sound become?</i></p>
        </div>
      </div>
      <div className="snh-signal-imprint" aria-hidden="true">S</div>
    </section>
  );
}