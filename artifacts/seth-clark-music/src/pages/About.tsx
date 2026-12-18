import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import '../styles/resources.css';
import '../styles/about.css';

export default function About() {
  return (
    <div id="spc-about-page">
      {/* SHOWCASE HERO (kept as-is) */}
      <section className="sa-hero" aria-labelledby="sa-about-title">
        <div className="sa-shell sa-hero-grid">
          <div className="sa-hero-copy">
            <span className="sa-kicker">About Seth Peter Clark</span>
            <h1 id="sa-about-title" className="sa-display">My journey.<span>Two paths.</span></h1>
            <p>My musical life has always moved along two distinct yet deeply entangled routes: the intimate storytelling of acoustic fingerstyle guitar and the experimental frontier of electronic sound, synthesis, and imagined worlds. Those paths now unfold across four albums, each exploring a different scale, method, collaboration, and state of attention.</p>
            <div className="sa-actions">
              <Link href="/albums" className="sa-btn sa-btn-cyan">Explore the music →</Link>
              <Link className="sa-btn sa-btn-outline" href="/gallery">View the visual work</Link>
            </div>
          </div>

          <div className="sa-portrait-wrap">
            <div className="sa-portrait-frame">
              <img className="sa-portrait" src="https://sethpeterclarkmusic.com/images/2026/06/17/seth-peter-clark-music-website-about-page-seth-clark-headshot.jpg" alt="Seth Peter Clark" />
            </div>
            <div className="sa-portrait-note">Composer · guitarist · electronic musician · teacher · lifelong explorer of sound</div>
          </div>
        </div>
      </section>

      {/* QUIET DISCIPLINE RIBBON */}
      <div className="sa-ribbon" aria-label="Musical disciplines">
        <div className="sa-shell sa-ribbon-list">
          <span>Classical foundations</span>
          <span>Fingerstyle guitar</span>
          <span>Alternate tunings</span>
          <span>Algorithmic composition</span>
          <span>Direct digital synthesis</span>
          <span>Percussion orchestra</span>
        </div>
      </div>

      {/* THE CENTRAL IDEA + TWO PATHS */}
      <section className="sa-section sa-paths">
        <div className="sa-shell">
          <div className="sa-path-intro">
            <div>
              <span className="sa-ed-kicker">The Central Idea</span>
              <h2 className="sa-ed-heading">One imagination, expressed through two paths and four albums.</h2>
            </div>
            <div className="sa-path-intro-copy">
              <p>From the wood and steel of an acoustic guitar to the limitless possibilities of a digital synthesis system, the goal has remained the same: to discover how sound can hold a memory, portray a relationship, build a landscape, or bring an impossible scene to life.</p>
              <p>These paths do not compete with one another. They inform each other. The discipline of counterpoint shapes the electronic work, while the freedom of sound design keeps the musical palette open to surprise. Promethean Conception expands into large electronic architectures, Mantis narrows the focus into trance and Mutation Synthesis, and Electronica For Mammals opens the work into collaboration, electronic percussion orchestra, and multi-timbral synthesized soundscapes.</p>
            </div>
          </div>

          <div className="sa-path-grid">
            <article className="sa-path-card">
              <span className="sa-path-num">01 · Acoustic</span>
              <h3 className="sa-serif">The acoustic path</h3>
              <p>Solo fingerstyle guitar, alternate tunings, open strings, melody, harmony, counterpoint, and music built from the distinct energy of personal relationships.</p>
              <div className="sa-path-links">
                <Link href="/albums/all-new-good-songs-for-guitar" className="sa-text-link">
                  <span>Explore All New Good Songs for Guitar</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="sa-path-card">
              <span className="sa-path-num">02 · Electronic</span>
              <h3>The electronic path</h3>
              <p>Keyboard composition, algorithmic systems, Direct Digital Synthesis, Mutation Synthesis, tape manipulation, granular sound, and percussion orchestras written for imagined futures and altered listening states.</p>
              <div className="sa-path-links">
                <Link href="/albums/promethean-conception" className="sa-text-link">
                  <span>Explore Promethean Conception</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/albums/mantis" className="sa-text-link">
                  <span>Explore Mantis</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* THE JOURNEY TIMELINE */}
      <section className="sa-section sa-timeline" aria-labelledby="sa-timeline-title">
        <div className="sa-shell">
          <div className="sa-ed-head">
            <div>
              <span className="sa-ed-kicker">The Journey</span>
              <h2 id="sa-timeline-title" className="sa-ed-heading">A life spent following sound wherever it leads.</h2>
            </div>
            <p>The route from classical guitar lessons to science-fiction percussion orchestras was never straight—and that is precisely what made it useful.</p>
          </div>

          <div className="sa-timeline-list">
            <article className="sa-timeline-item">
              <div className="sa-timeline-year">Early years</div>
              <div className="sa-timeline-content">
                <h3>Foundations and eclectic roots</h3>
                <p>My musical journey began with classical guitar lessons as a Beatles-obsessed twelve-year-old in upstate New York. I was lucky enough to have Frederic Crislip as my classical guitar teacher. He was truly the first person who set me on an unwavering musical path and prepared me very well at a young age to play fingerstyle guitar for the rest of my life. During high school, I found myself juggling three almost unrelated instruments: transcribing bass parts for jazz ensemble, hauling a bass drum through summer parades, and navigating the cold, unforgiving tuba in concert band. Those experiences created an appetite that moved freely from 1960s psychedelic rock and jazz to avant-garde experimentation. Not insignificantly, Mr. Crislip did everything he could to talk me out of the Tuba...</p>
              </div>
            </article>

            <article className="sa-timeline-item">
              <div className="sa-timeline-year">1986</div>
              <div className="sa-timeline-content">
                <h3 className="sa-serif">The acoustic revelation</h3>
                <p>The turning point happened by chance on Halloween in 1986. After a disastrous plumbing accident nearly derailed the evening, my friends and I made it to a Hot Tuna concert in New Jersey. Watching Jorma Kaukonen perform original fingerstyle compositions revealed how my classical training could become a language for writing my own music. Later, in San Francisco, longtime friend and mentor Grant Miller helped refine that language through alternate tunings, melody, harmony, and counterpoint.</p>
              </div>
            </article>

            <article className="sa-timeline-item">
              <div className="sa-timeline-year">SUNY Albany</div>
              <div className="sa-timeline-content">
                <h3>The electronic frontier</h3>
                <p>Running parallel to the acoustic work was a lifelong dedication to electronic instruments and systems. I studied under electronic music pioneer Joel Chadabe, learning algorithmic composition and pattern-recognition systems that functioned as early forms of musical artificial intelligence. I later worked for his company, Intelligent Music, helping commercialize sequencing software such as M and Realtime.</p>
              </div>
            </article>

            <article className="sa-timeline-item">
              <div className="sa-timeline-year">Mills College</div>
              <div className="sa-timeline-content">
                <h3>Sound as raw material</h3>
                <p>Seeking to push further, I studied for two years at the Mills College Center For Contemporary Music. There, I earned an MFA in Electronic Music and Recording Media. Studying with Alvin Curran and Maryanne Amacher deepened my interest in radical sound design, improvisation, recording technology, phase vocoding, graphic composition, and the transformation of everyday sounds into new musical timbres.</p>
              </div>
            </article>

            <article className="sa-timeline-item">
              <div className="sa-timeline-year">Today</div>
              <div className="sa-timeline-content">
                <h3>Synthesizing two worlds</h3>
                <p>Today, my electronic work follows several broad avenues: traditional keyboard music, Direct Digital Synthesis, Mutation Synthesis, granular and transformed sound, and what I call Science Fiction Percussion Orchestra. The latter joins my marching-band past to my love of speculative storytelling, using detuned and non-Western percussion to score scenarios such as an army of giant trees marching on Washington. Mantis brings these experiments into a concentrated fifteen-part sound collage designed for close listening and trance-like focus. The acoustic work remains equally personal, shaped by the unique emotional frequency of each person or animal who inspires a piece.</p>
              </div>
            </article>
          </div>

          <div className="sa-timeline-foot">
            <Link href="/about-me/the-complete-journey" className="res-btn">
              Read The Complete Journey
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* THE WORKING VOCABULARY */}
      <section className="sa-section sa-influences">
        <div className="sa-shell">
          <div className="sa-ed-head">
            <div>
              <span className="sa-ed-kicker">The Working Vocabulary</span>
              <h2 className="sa-ed-heading">Discipline, accident, curiosity.</h2>
            </div>
            <p>The work grows from formal technique, unlikely encounters, and the willingness to follow a sound before knowing where it will end.</p>
          </div>

          <div className="sa-influence-grid">
            <article className="sa-influence">
              <span className="sa-ed-kicker">01</span>
              <h3 className="sa-serif">Technique</h3>
              <p>Classical guitar, alternate tunings, counterpoint, jazz harmony, keyboard composition, and a long practice of learning what the hands can make possible.</p>
            </article>
            <article className="sa-influence">
              <span className="sa-ed-kicker">02</span>
              <h3>Systems</h3>
              <p>Algorithmic composition, Mutation Synthesis, granular sound, synthesis engines, phase vocoders, tape machines, software instruments, found sound, and recording studios used as instruments.</p>
            </article>
            <article className="sa-influence">
              <span className="sa-ed-kicker">03</span>
              <h3>Imagination</h3>
              <p>Science fiction, giant insects, walking forests, impossible landscapes, family stories, friendships, animals, dreams, trance states, and the emotional charge of memory.</p>
            </article>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="sa-section sa-quote">
        <div className="sa-shell sa-quote-grid">
          <div className="sa-quote-image">
            <img src="https://sethpeterclarkmusic.com/images/bagallery/original/i-will-bring-you-light.jpeg" alt="I Will Bring You Light artwork" />
          </div>
          <div>
            <blockquote>“Whether through the intricate wood and steel of an acoustic guitar or the limitless possibilities of digital synthesis, I continue to run, stroll, skip, and explore.”</blockquote>
            <cite>Seth Peter Clark</cite>
          </div>
        </div>
      </section>

      {/* THE WORK TODAY */}
      <section className="sa-section sa-today">
        <div className="sa-shell">
          <div className="sa-ed-head">
            <div>
              <span className="sa-ed-kicker">The Work Today</span>
              <h2 className="sa-ed-heading">Four albums, with one still unfolding.</h2>
            </div>
            <p>The current catalog offers four entry points into the same creative life: intimate acoustic composition, expansive electronic architecture, concentrated altered-state listening, and a collaborative pre-release built from electronic percussion orchestra and multi-timbral synthesized soundscapes.</p>
          </div>

          <div className="sa-today-grid">
            <article className="sa-today-card">
              <div>
                <span className="sa-ed-kicker">Fingerstyle collection</span>
                <h3 className="sa-serif">All New Good Songs for Guitar</h3>
                <p>Fourteen solo steel-string compositions inspired by family, friendship, animals, memory, separation, and return.</p>
              </div>
              <Link className="sa-text-link" href="/albums/all-new-good-songs-for-guitar">
                <span>Open the songbook</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>

            <article className="sa-today-card">
              <div>
                <span className="sa-ed-kicker">Electronic collection</span>
                <h3>Promethean Conception</h3>
                <p>Twenty-three works spanning solo keyboard, Direct Digital Synthesis, found-sound transformation, and Electronic Percussion Orchestra.</p>
              </div>
              <Link className="sa-text-link" href="/albums/promethean-conception">
                <span>Enter the sound world</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>

            <article className="sa-today-card">
              <div>
                <span className="sa-ed-kicker">Experimental electronic collection</span>
                <h3>Mantis</h3>
                <p>A fifteen-part sound collage designed for close listening and trance states, centered on Mutation Synthesis, composite waveforms, transformed timbres, and the memory of Patty Liu.</p>
              </div>
              <Link className="sa-text-link" href="/albums/mantis">
                <span>Enter the altered state</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>

            <article className="sa-today-card">
              <div>
                <span className="sa-ed-kicker">Coming soon · Pre-release</span>
                <h3>Electronica For Mammals</h3>
                <p>A collaborative album by Seth Clark, Hugo Keith, and Grant Miller featuring electronic percussion orchestra, multi-timbral synthesized soundscapes, and four currently available preview tracks.</p>
              </div>
              <Link className="sa-text-link" href="/albums/electronica-for-mammals">
                <span>Hear the pre-release</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="sa-closing">
        <div className="sa-shell">
          <div className="sa-closing-box">
            <div>
              <span className="sa-ed-kicker">Keep Exploring</span>
              <h2>The path is the work.</h2>
              <p>Explore the four album worlds, including the evolving Electronica For Mammals pre-release, along with their stories, videos, technical notes, and visual work.</p>
            </div>
            <div className="sa-closing-actions">
              <Link className="res-btn res-btn--dark" href="/albums">
                Browse the albums
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link className="res-btn" href="/gallery">
                Visit the gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
