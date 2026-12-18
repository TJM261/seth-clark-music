import { Link } from 'wouter';
import '../styles/compliance.css';
import '../styles/resources.css';

export default function TermsOfService() {
  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="legal-shell">
          <span className="legal-kicker">Legal · Website Terms</span>
          <h1>Terms of Service</h1>
          <p>
            Terms governing your access to and use of sethpeterclarkmusic.com,
            original musical recordings, artwork, listening guides, and
            communications with Seth Peter Clark Music.
          </p>
        </div>
      </section>

      <section className="legal-body">
        <div className="legal-shell">
          <div className="legal-card">
            <p className="legal-updated">
              <strong>Effective Date:</strong> December 18, 2026 &nbsp;•&nbsp;{' '}
              <strong>Website:</strong> https://sethpeterclarkmusic.com
            </p>

            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using https://sethpeterclarkmusic.com (the
              “Site”), you agree to be bound by these Terms of Service and our{' '}
              <Link href="/privacy-policy">Privacy Policy</Link>. If you do not
              agree with these terms, please discontinue use of the Site.
            </p>

            <h2>2. Intellectual Property &amp; Musical Copyright</h2>
            <p>
              All musical compositions, sound recordings, album cover artwork,
              gallery images, liner notes, tuning guides, synthesis field notes,
              text, and site graphics displayed on this Site are owned by or
              licensed to Seth Peter Clark and are protected by United States
              and international copyright and intellectual-property laws.
            </p>
            <p>
              You may stream music, view artwork, and read listening guides on
              this Site for personal, non-commercial enjoyment. You may not
              reproduce, redistribute, sample, re-upload, synchronize with video
              or film, or exploit any recording, composition, or artwork
              commercially without prior written permission from Seth Peter
              Clark.
            </p>

            <h2>3. Licensing, Press &amp; Performance Inquiries</h2>
            <p>
              Submitting a contact form, resource request, or Press +
              Performance Kit inquiry through this Site does not grant a music
              license, booking commitment, or commercial agreement. Any
              licensing, synchronization, commission, or live performance
              arrangement requires separate written confirmation.
            </p>

            <h2>4. Third-Party Streaming &amp; External Links</h2>
            <p>
              This Site embeds videos from YouTube and links to third-party
              music and social platforms. We are not responsible for the
              availability, content, terms, or privacy practices of external
              websites.
            </p>

            <h2>5. Acceptable Use</h2>
            <p>When using this Site, you agree not to:</p>
            <ul>
              <li>
                Use automated bots, scrapers, or scripts to spam, overload, or
                disrupt our forms, short links, or API endpoints.
              </li>
              <li>
                Attempt to bypass security controls, authentication, or rate
                limits.
              </li>
              <li>
                Submit unlawful, defamatory, misleading, or infringing content
                through any form on this Site.
              </li>
            </ul>

            <h2>6. Disclaimer &amp; Limitation of Liability</h2>
            <p>
              This Site and its listening guides are provided “as is” and “as
              available” without warranties of any kind, express or implied. To
              the fullest extent permitted by law, Seth Peter Clark Music shall
              not be liable for any indirect, incidental, or consequential
              damages arising from your use of or inability to use the Site.
            </p>

            <h2>7. Governing Law &amp; Updates</h2>
            <p>
              These Terms are governed by the laws of the State of New York,
              United States, without regard to conflict-of-law principles. We
              may update these Terms periodically; the effective date above
              reflects the latest revision.
            </p>

            <div className="legal-cta-row">
              <Link href="/privacy-policy" className="res-btn res-btn--dark">
                Read Privacy Policy
              </Link>
              <Link href="/contact" className="res-btn">
                Contact Seth Peter Clark
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
