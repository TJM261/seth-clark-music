import { Link } from 'wouter';
import { SlidersHorizontal } from 'lucide-react';
import '../styles/compliance.css';
import '../styles/resources.css';

export default function PrivacyPolicy() {
  function openCookieSettings() {
    window.dispatchEvent(new Event('scm:open-cookie-settings'));
  }

  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="legal-shell">
          <span className="legal-kicker">Legal · Privacy &amp; Data Protection</span>
          <h1>Privacy Policy</h1>
          <p>
            How Seth Peter Clark Music collects, uses, protects, and respects
            your personal information across sethpeterclarkmusic.com, including
            your GDPR and U.S. privacy rights.
          </p>
        </div>
      </section>

      <section className="legal-body">
        <div className="legal-shell">
          <div className="legal-card">
            <p className="legal-updated">
              <strong>Effective Date:</strong> December 18, 2026 &nbsp;•&nbsp;{' '}
              <strong>Applies to:</strong> https://sethpeterclarkmusic.com
            </p>

            <h2>1. Who We Are</h2>
            <p>
              Seth Peter Clark Music (“we,” “us,” or “our”) is the official
              music portfolio, archive, and listener resource website for
              composer and guitarist Seth Peter Clark. If you have questions
              about this Privacy Policy or how your information is handled,
              please contact us through our{' '}
              <Link href="/contact">Contact Us page</Link>.
            </p>

            <h2>2. Information You Voluntarily Provide</h2>
            <p>
              You do not need an account or login to listen to music, view
              artwork, or browse sethpeterclarkmusic.com. We collect personal
              information only when you voluntarily submit a form on the site:
            </p>
            <ul>
              <li>
                <strong>Contact Form:</strong> Your name, email address,
                inquiry topic, subject line, and message.
              </li>
              <li>
                <strong>Listening Resource &amp; Guide Forms:</strong> Your
                name, email address, listening preferences, optional notes, and
                explicit opt-in choice when requesting a listening pack, tuning
                guide, synthesis field notes, archive story, or release update.
              </li>
              <li>
                <strong>Press, Performance &amp; Licensing Inquiries:</strong>{' '}
                Your name, email address, organization or venue, inquiry type,
                and event or project details.
              </li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>We use the information you submit solely to:</p>
            <ul>
              <li>
                Deliver the listening guide, resource information, or response
                you requested.
              </li>
              <li>
                Reply to licensing, press, performance, collaboration, or
                listener messages.
              </li>
              <li>
                Send occasional studio letters, release notices, or newsletters{' '}
                <strong>only</strong> if you explicitly opt in. You may
                unsubscribe at any time.
              </li>
              <li>
                Maintain basic anti-spam protection and measure aggregate
                interest across short listening links.
              </li>
            </ul>
            <p>
              <strong>
                We never sell, rent, or trade your personal information
              </strong>{' '}
              to third-party data brokers or advertisers.
            </p>

            <h2>4. Cookies, Local Storage &amp; Your Consent (GDPR)</h2>
            <p>
              Our site includes a cookie preference bar allowing you to choose
              between <strong>Accept All Cookies</strong>,{' '}
              <strong>Accept Limited Cookies</strong>,{' '}
              <strong>No Cookies</strong>, or customized categories:
            </p>
            <ul>
              <li>
                <strong>Strictly Necessary:</strong> Supports core site
                navigation, video playback modals, and form security.
              </li>
              <li>
                <strong>Functional &amp; Accessibility Preferences:</strong>{' '}
                Saves your text size, contrast mode, and display choices in
                browser storage only when enabled.
              </li>
              <li>
                <strong>Analytics &amp; Performance:</strong> Optional aggregate
                usage insights to improve album guides and listening resources.
              </li>
            </ul>
            <p>
              If you select <strong>No Cookies</strong>, persistent preference
              cookies and accessibility local storage are cleared and not
              written.
            </p>

            <h2>5. Embedded Videos &amp; External Platforms</h2>
            <p>
              Album track players embed official YouTube videos, and header or
              album links may direct you to external platforms such as YouTube,
              Spotify, Bandcamp, or Instagram. When you play an embedded video
              or follow an external link, those platforms operate under their
              own privacy policies.
            </p>

            <h2>6. Data Retention &amp; Your Rights</h2>
            <p>
              We retain form submissions only as long as needed to fulfill your
              request, manage opted-in listener updates, or satisfy legal
              obligations. Under GDPR and applicable U.S. state privacy laws,
              you may request access to, correction of, or deletion of your
              personal information at any time via our{' '}
              <Link href="/contact">Contact Us page</Link>.
            </p>

            <h2>7. Accessibility Commitment</h2>
            <p>
              Seth Peter Clark Music is committed to digital accessibility for
              all listeners. Use the floating Accessibility button in the bottom
              left corner of any page to adjust text size, magnification, color
              contrast, reading guides, motion reduction, or audio read-aloud.
            </p>

            <div className="legal-cta-row">
              <button
                type="button"
                className="res-btn res-btn--dark"
                onClick={openCookieSettings}
              >
                <SlidersHorizontal size={15} aria-hidden="true" />
                Manage Cookie Preferences
              </button>
              <Link href="/terms-of-service" className="res-btn">
                Read Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
