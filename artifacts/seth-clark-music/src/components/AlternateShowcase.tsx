import { useEffect, useRef } from 'react';
import ShowcaseStrings from '@/components/ShowcaseStrings';
import '../styles/alternate-showcase.css';

export default function AlternateShowcase() {
  const mediaBase = `${import.meta.env.BASE_URL}media/`;
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (prefersReducedMotion || connection?.saveData) return;

    let cancelled = false;
    const startPlayback = () => {
      if (cancelled) return;
      video.muted = true;
      video.loop = true;
      video.play().catch(() => {});
    };

    startPlayback();
    video.addEventListener('canplay', startPlayback, { once: true });

    return () => {
      cancelled = true;
      video.removeEventListener('canplay', startPlayback);
    };
  }, []);

  return (
    <section id="alternate-showcase" className="as-showcase" aria-labelledby="as-title">
      <div className="as-world as-world-acoustic" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={`${mediaBase}sound-bridge-poster.jpg`}
        >
          <source src={`${mediaBase}sound-bridge-road-loop-smooth.mp4`} type="video/mp4" />
        </video>
      </div>
      <div className="as-colorwash" aria-hidden="true" />

      <ShowcaseStrings />

      <div className="as-content">
        <div className="as-story">
          <p className="as-eyebrow"><span className="as-eyebrow-line" /> Welcome. I’m Seth Peter Clark.</p>
          <h1 id="as-title"><span>Two paths.</span><span className="as-title-accent">One musical life.</span></h1>
          <p className="as-deck">
            Acoustic fingerstyle storytelling meets electronic composition, percussion orchestras,
            Mutation Synthesis, direct digital synthesis, and science-fiction sound worlds.
          </p>
          <div className="as-actions">
            <a className="as-main-link" href="/albums" data-testid="link-showcase-all-albums">Explore the albums <span aria-hidden="true">↗</span></a>
            <a className="as-secondary-link" href="/about-me" data-testid="link-showcase-about">Read my story</a>
          </div>
        </div>
      </div>
      <div className="as-world as-world-electronic">
        <img src={`${mediaBase}event-horizon.jpeg`} alt="Event Horizon artwork by Seth Peter Clark" fetchPriority="high" />
      </div>
      <span className="as-side-label" aria-hidden="true">WOOD & STEEL&nbsp; / &nbsp;WAVE & WIRE</span>
    </section>
  );
}