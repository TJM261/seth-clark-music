import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { Cookie, SlidersHorizontal, X } from 'lucide-react';
import '../styles/compliance.css';

export type ConsentLevel = 'all' | 'limited' | 'none';

export interface CookieConsentState {
  level: ConsentLevel;
  essential: true;
  preferences: boolean;
  analytics: boolean;
  updatedAt: string;
}

const COOKIE_NAME = 'scm_cookie_consent';
const SESSION_KEY = 'scm_cookie_consent_session';

function readCookie(name: string): string | null {
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null;
}

function deleteCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

function writeCookie(name: string, value: string, days = 180) {
  const maxAge = days * 24 * 60 * 60;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax${secure}`;
}

export function loadSavedConsent(): CookieConsentState | null {
  try {
    const cookieRaw = readCookie(COOKIE_NAME);
    if (cookieRaw) {
      return JSON.parse(cookieRaw) as CookieConsentState;
    }
    const sessionRaw = window.sessionStorage.getItem(SESSION_KEY);
    if (sessionRaw) {
      return JSON.parse(sessionRaw) as CookieConsentState;
    }
  } catch {
    // ignore malformed values
  }
  return null;
}

function applyConsentState(state: CookieConsentState) {
  (window as unknown as { __scmConsent?: CookieConsentState }).__scmConsent =
    state;
  document.documentElement.dataset.cookieConsent = state.level;

  if (state.level === 'none') {
    deleteCookie(COOKIE_NAME);
    try {
      window.localStorage.removeItem('scm_a11y_prefs');
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  } else {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    writeCookie(COOKIE_NAME, JSON.stringify(state), 180);
  }

  window.dispatchEvent(new CustomEvent('scm:consent-change', { detail: state }));
}

export default function CookieConsentBar() {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [prefsEnabled, setPrefsEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    const saved = loadSavedConsent();
    if (saved) {
      (window as unknown as { __scmConsent?: CookieConsentState }).__scmConsent =
        saved;
      document.documentElement.dataset.cookieConsent = saved.level;
      setPrefsEnabled(saved.preferences);
      setAnalyticsEnabled(saved.analytics);
      setVisible(false);
    } else {
      setVisible(true);
    }

    const onOpenSettings = () => {
      const current = loadSavedConsent();
      if (current) {
        setPrefsEnabled(current.preferences);
        setAnalyticsEnabled(current.analytics);
      }
      setShowCustomize(true);
      setVisible(true);
    };
    window.addEventListener('scm:open-cookie-settings', onOpenSettings);
    return () =>
      window.removeEventListener('scm:open-cookie-settings', onOpenSettings);
  }, []);

  function saveChoice(
    level: ConsentLevel,
    preferences: boolean,
    analytics: boolean,
  ) {
    const next: CookieConsentState = {
      level,
      essential: true,
      preferences,
      analytics,
      updatedAt: new Date().toISOString(),
    };
    applyConsentState(next);
    setPrefsEnabled(preferences);
    setAnalyticsEnabled(analytics);
    setShowCustomize(false);
    setVisible(false);
  }

  function saveCustom() {
    if (prefsEnabled && analyticsEnabled) {
      saveChoice('all', true, true);
    } else if (prefsEnabled || analyticsEnabled) {
      saveChoice('limited', prefsEnabled, analyticsEnabled);
    } else {
      saveChoice('none', false, false);
    }
  }

  if (!visible) return null;

  return (
    <div
      className={`scm-cookie-bar${showCustomize ? ' is-expanded' : ''}`}
      role="region"
      aria-label="Cookie Consent Preferences"
    >
      <div className="scm-cookie-inner">
        <div className="scm-cookie-copy">
          <div className="scm-cookie-title">
            <Cookie size={18} aria-hidden="true" />
            <strong>Your Privacy &amp; Cookie Choices (GDPR)</strong>
          </div>
          <p className="scm-cookie-desc">
            Seth Peter Clark Music uses strictly necessary security checks for
            forms, and optional cookies for accessibility preferences and site
            analytics. Choose your preference below or review our{' '}
            <Link href="/privacy-policy">Privacy Policy</Link> and{' '}
            <Link href="/terms-of-service">Terms of Service</Link>.
          </p>
        </div>

        {showCustomize && (
          <div className="scm-cookie-custom">
            <label className="scm-cookie-cat">
              <input type="checkbox" checked disabled />
              <span>
                <strong>Strictly Necessary (Always Active)</strong>
                <small>
                  Required for core site navigation, playback modals, and
                  anti-spam form protection.
                </small>
              </span>
            </label>
            <label className="scm-cookie-cat">
              <input
                type="checkbox"
                checked={prefsEnabled}
                onChange={(e) => setPrefsEnabled(e.target.checked)}
              />
              <span>
                <strong>Functional &amp; Accessibility Preferences</strong>
                <small>
                  Remembers your text size, contrast mode, and display settings
                  between visits.
                </small>
              </span>
            </label>
            <label className="scm-cookie-cat">
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              />
              <span>
                <strong>Analytics &amp; Performance</strong>
                <small>
                  Helps us understand aggregate listening interest to improve
                  album guides and resources.
                </small>
              </span>
            </label>
          </div>
        )}

        <div className="scm-cookie-actions">
          {showCustomize ? (
            <>
              <button
                type="button"
                className="scm-cookie-primary"
                onClick={saveCustom}
              >
                Save Preferences
              </button>
              <button
                type="button"
                className="scm-cookie-ghost"
                onClick={() => setShowCustomize(false)}
              >
                <X size={14} /> Back
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="scm-cookie-primary"
                onClick={() => saveChoice('all', true, true)}
              >
                Accept All Cookies
              </button>
              <button
                type="button"
                className="scm-cookie-outline"
                onClick={() => saveChoice('limited', true, false)}
              >
                Accept Limited Cookies
              </button>
              <button
                type="button"
                className="scm-cookie-outline"
                onClick={() => saveChoice('none', false, false)}
              >
                No Cookies
              </button>
              <button
                type="button"
                className="scm-cookie-ghost"
                onClick={() => setShowCustomize(true)}
              >
                <SlidersHorizontal size={14} /> Customize
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
