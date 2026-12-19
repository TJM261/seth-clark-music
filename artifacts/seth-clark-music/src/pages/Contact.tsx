import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'wouter';
import { Mail, Send, CheckCircle2, AlertCircle, Music, Film, Mic2, MessageSquare, ArrowUpRight, Clock } from 'lucide-react';
import '../styles/contact.css';

const TOPICS = [
  'General Note',
  'Licensing & Sync',
  'Collaboration',
  'Commissions & Scoring',
  'Press & Interviews',
  'Live Performance',
] as const;

const INQUIRY_PATHS = [
  {
    icon: Film,
    title: 'Licensing & Media Sync',
    body: 'Interested in using an acoustic guitar piece, electronic percussion work, or soundscape in film, documentary, theater, or podcast production? Share the project title, timeline, and the tracks you have in mind.',
  },
  {
    icon: Music,
    title: 'Collaborations & Commissions',
    body: 'Open to creative partnerships with instrumentalists, synthesists, visual artists, and storytellers—as well as custom compositions that bridge acoustic and electronic worlds.',
  },
  {
    icon: Mic2,
    title: 'Press, Liner Notes & Teaching',
    body: 'Reaching out for an interview, program notes, festival bio, or a conversation about fingerstyle technique, alternate tunings, or electronic synthesis.',
  },
  {
    icon: MessageSquare,
    title: 'Listener Notes',
    body: 'Heard a piece that stayed with you? Notes from listeners about a track, an alternate tuning, or a memory a song brought back are always welcome.',
  },
];

const QUICK_ALBUMS = [
  { title: 'Promethean Conception', href: '/albums/promethean-conception', tag: 'Electronic' },
  { title: 'All New Good Songs for Guitar', href: '/albums/all-new-good-songs-for-guitar', tag: 'Fingerstyle Guitar' },
  { title: 'Mantis', href: '/albums/mantis', tag: 'Experimental' },
  { title: 'Electronica For Mammals', href: '/albums/electronica-for-mammals', tag: 'Pre-Release' },
];

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [sentConfirmation, setSentConfirmation] = useState<string | null>(null);
  const formLoadedAtRef = useRef<number>(Date.now());

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setValidationError(null);
    setServerError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setValidationError('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError('Please enter a valid email address so Seth can reply.');
      return;
    }
    if (!trimmedSubject) {
      setValidationError('Please add a brief subject line.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setValidationError('Please write a short message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          topic,
          subject: trimmedSubject,
          message: trimmedMessage,
          websiteUrl,
          formLoadedAt: formLoadedAtRef.current,
          referrer: typeof document !== 'undefined' ? document.referrer || '' : '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setServerError(
          data.error || 'Unable to send your message right now. Please try again.',
        );
        return;
      }
      setSentConfirmation(
        data.message || 'Your message has been sent. Seth will get back to you soon.',
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setWebsiteUrl('');
      formLoadedAtRef.current = Date.now();
    } catch {
      setServerError('Network error while sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const errorBanner = validationError ?? serverError;

  return (
    <div id="spc-contact-page">
      {/* HERO */}
      <section className="ct-hero" aria-labelledby="ct-hero-title">
        <div className="ct-hero-ripples" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="ct-shell ct-hero-inner">
          <div className="ct-hero-copy">
            <span className="ct-kicker">Contact Seth Peter Clark</span>
            <h1 id="ct-hero-title" className="ct-display">
              Start a conversation <em>about sound.</em>
            </h1>
            <p className="ct-hero-lead">
              Whether you are writing about licensing a track, proposing a collaboration, requesting press materials, or simply sharing a thought after listening to an album, your message goes straight to Seth’s inbox.
            </p>
          </div>

          <div className="ct-hero-card">
            <div className="ct-hero-card-row">
              <Mail className="w-5 h-5 text-[#edbf8b] shrink-0" aria-hidden="true" />
              <div>
                <span className="ct-hero-card-label">Direct Inbox</span>
                <p className="ct-hero-card-value">Messages go straight to Seth Peter Clark</p>
              </div>
            </div>
            <div className="ct-hero-card-divider" aria-hidden="true" />
            <div className="ct-hero-card-row">
              <Clock className="w-5 h-5 text-[#edbf8b] shrink-0" aria-hidden="true" />
              <div>
                <span className="ct-hero-card-label">Typical Response</span>
                <p className="ct-hero-card-value">Usually within 2–3 business days</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN TWO-COLUMN SECTION */}
      <section className="ct-main" aria-label="Contact form and inquiry details">
        <div className="ct-shell ct-grid">
          {/* LEFT: FORM */}
          <div className="ct-form-wrap">
            <div className="ct-form-header">
              <span className="ct-section-kicker">Send a message</span>
              <h2 className="ct-display">Write to Seth</h2>
              <p>Pick the topic that fits best and leave your note below. Replies go straight back to the email address you provide.</p>
            </div>

            {sentConfirmation ? (
              <div className="ct-success-card" role="status" data-testid="contact-success">
                <CheckCircle2 className="w-10 h-10 text-[#2b102f]" aria-hidden="true" />
                <h3 className="ct-display">Message received</h3>
                <p>{sentConfirmation}</p>
                <button
                  type="button"
                  className="ct-btn-secondary"
                  onClick={() => {
                    setSentConfirmation(null);
                    setServerError(null);
                    formLoadedAtRef.current = Date.now();
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="ct-form" onSubmit={handleSubmit} noValidate>
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-9999px',
                    width: '1px',
                    height: '1px',
                    overflow: 'hidden',
                  }}
                >
                  <label htmlFor="ct-website-url">Website</label>
                  <input
                    id="ct-website-url"
                    name="websiteUrl"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                  />
                </div>
                <fieldset className="ct-fieldset">
                  <legend className="ct-label">What are you writing about?</legend>
                  <div className="ct-topic-grid" role="group" aria-label="Inquiry topic">
                    {TOPICS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={`ct-topic-pill ${topic === item ? 'is-active' : ''}`}
                        aria-pressed={topic === item}
                        onClick={() => setTopic(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="ct-row-two">
                  <div className="ct-field">
                    <label htmlFor="ct-name" className="ct-label">Your Name <span aria-hidden="true">*</span></label>
                    <input
                      id="ct-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Jane Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="ct-input"
                      data-testid="input-contact-name"
                    />
                  </div>

                  <div className="ct-field">
                    <label htmlFor="ct-email" className="ct-label">Email Address <span aria-hidden="true">*</span></label>
                    <input
                      id="ct-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="jane@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="ct-input"
                      data-testid="input-contact-email"
                    />
                  </div>
                </div>

                <div className="ct-field">
                  <label htmlFor="ct-subject" className="ct-label">Subject <span aria-hidden="true">*</span></label>
                  <input
                    id="ct-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Licensing inquiry, collaboration idea, or a note about a track"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="ct-input"
                    data-testid="input-contact-subject"
                  />
                </div>

                <div className="ct-field">
                  <label htmlFor="ct-message" className="ct-label">Message <span aria-hidden="true">*</span></label>
                  <textarea
                    id="ct-message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell Seth a little about what you're working on, which album or piece caught your ear, or how you'd like to connect..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="ct-textarea"
                    data-testid="input-contact-message"
                  />
                </div>

                {errorBanner && (
                  <div className="ct-error-banner" role="alert" data-testid="contact-error">
                    <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{errorBanner}</span>
                  </div>
                )}

                <div className="ct-form-footer">
                  <button
                    type="submit"
                    className="ct-btn-submit"
                    disabled={submitting}
                    data-testid="button-contact-submit"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending message...' : 'Send message'}</span>
                  </button>
                  <span className="ct-privacy-note">Your email is used only to reply to your inquiry.</span>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: WAYS TO CONNECT & CATALOG LINKS */}
          <aside className="ct-aside">
            <div className="ct-aside-block">
              <span className="ct-section-kicker">Ways to connect</span>
              <h2 className="ct-display ct-aside-heading">What people reach out about</h2>
              <div className="ct-paths">
                {INQUIRY_PATHS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article key={item.title} className="ct-path-card">
                      <div className="ct-path-icon" aria-hidden="true">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="ct-catalog-box">
              <span className="ct-catalog-kicker">Explore the music</span>
              <h3 className="ct-display">Four albums to listen to</h3>
              <p>Looking for a specific track title or technical note before you write? Jump straight into any collection.</p>
              <ul className="ct-catalog-list">
                {QUICK_ALBUMS.map((album) => (
                  <li key={album.href}>
                    <Link href={album.href} className="ct-catalog-link">
                      <div>
                        <span className="ct-catalog-title">{album.title}</span>
                        <span className="ct-catalog-tag">{album.tag}</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
