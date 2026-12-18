import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import '../styles/admin.css';

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}api/admin/me`, {
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data?.authenticated) {
          setLocation('/admin/resources');
          return;
        }
        setCheckingSession(false);
      })
      .catch(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, [setLocation]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'Invalid email address or password.');
        return;
      }
      setLocation('/admin/resources');
    } catch {
      setError('Network error while signing in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div id="scm-admin-root">
      <section className="portal-login-section">
        <div className="portal-login-shell">
          <div className="portal-login-intro">
            <span className="portal-kicker">Private Team Portal</span>
            <h1>
              Seth Peter Clark <em>Admin Login</em>
            </h1>
            <p>
              Sign in to access private marketing materials, upcoming social
              media posts, email blasts, newsletters, and internal documents for
              review.
            </p>
            <div className="portal-login-notice">
              <ShieldCheck size={18} />
              <span>
                Restricted internal area. Content inside this portal is private
                and never published to the public website.
              </span>
            </div>
          </div>

          <form className="portal-login-card" onSubmit={handleSubmit}>
            <div className="portal-login-card-head">
              <span className="portal-lock-badge">
                <Lock size={18} />
              </span>
              <div>
                <h2>Team Sign In</h2>
                <p>Use your authorized email address and password.</p>
              </div>
            </div>

            {checkingSession ? (
              <p className="portal-muted">Checking active session…</p>
            ) : (
              <>
                <label className="portal-field">
                  <span>Email Address</span>
                  <input
                    type="email"
                    required
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </label>

                <label className="portal-field">
                  <span>Password</span>
                  <div className="portal-password-wrap">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      className="portal-password-toggle"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((v) => !v)}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </label>

                {error && (
                  <div className="portal-error" role="alert">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="portal-btn portal-btn--full"
                  disabled={submitting}
                >
                  {submitting ? 'Signing In…' : 'Sign In to Admin Portal'}
                  <ArrowRight size={17} />
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
