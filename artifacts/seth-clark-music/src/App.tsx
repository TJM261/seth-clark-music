import { type ReactNode, useEffect } from 'react';
import { Redirect, Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import NotFound from '@/pages/not-found';
import HomeV2 from '@/pages/HomeV2';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieConsentBar from '@/components/CookieConsent';
import AccessibilityWidget from '@/components/AccessibilityWidget';
import AlbumPage from '@/pages/AlbumPage';
import About from '@/pages/About';
import CompleteJourney from '@/pages/CompleteJourney';
import AlbumsOverview from '@/pages/AlbumsOverview';
import Gallery from '@/pages/Gallery';
import Contact from '@/pages/Contact';
import Sitemap from '@/pages/Sitemap';
import GoRedirect from '@/pages/GoRedirect';
import Resources from '@/pages/Resources';
import LandingPage from '@/pages/LandingPage';
import LandingThankYou from '@/pages/LandingThankYou';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import { LANDING_PAGE_BY_PATH, LANDING_PAGES } from '@/data/landing-pages';
import AdminLogin from '@/pages/AdminLogin';
import AdminResources from '@/pages/AdminResources';
import {
  getRouteJsonLdScripts,
  getSeoForRoute,
  INDEX_ROBOTS,
  OG_IMAGE_ALT,
  OG_IMAGE_URL,
  SITE_URL,
} from '@/lib/seo-data';

const queryClient = new QueryClient();

function setMeta(selector: string, attrName: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

function setJsonLdScript(
  key: 'page-jsonld' | 'breadcrumb-jsonld',
  data: Record<string, unknown> | null,
) {
  const existing = Array.from(
    document.head.querySelectorAll<HTMLScriptElement>(
      `script[type="application/ld+json"][data-scm-seo="${key}"]`,
    ),
  );
  if (!data) {
    existing.forEach((el) => el.remove());
    return;
  }
  const [primary, ...extras] = existing;
  extras.forEach((el) => el.remove());
  const script = primary ?? document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-scm-seo', key);
  script.textContent = JSON.stringify(data);
  if (!primary) {
    document.head.appendChild(script);
  }
}

function RouteMetadata() {
  const [location] = useLocation();
  useEffect(() => {
    const seo = getSeoForRoute(location) ?? {
      title: 'Page Not Found | Seth Peter Clark Music',
      description: 'The requested page could not be found on Seth Peter Clark Music.',
      canonicalPath: location,
      robots: 'noindex, nofollow',
      h1: 'Page Not Found',
    };
    const canonicalUrl = `${SITE_URL}${seo.canonicalPath}`;
    const ogImage = seo.ogImage ?? OG_IMAGE_URL;
    const ogImageAlt = seo.ogImageAlt ?? OG_IMAGE_ALT;

    document.title = seo.title;
    setMeta('meta[name="description"]', 'name', 'description', seo.description);
    setMeta('meta[name="robots"]', 'name', 'robots', seo.robots ?? INDEX_ROBOTS);
    setCanonical(canonicalUrl);

    setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType ?? 'website');
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImageAlt);

    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);
    setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', ogImageAlt);

    const { pageJsonLd, breadcrumbJsonLd } = getRouteJsonLdScripts(seo, location);
    setJsonLdScript('page-jsonld', pageJsonLd);
    setJsonLdScript('breadcrumb-jsonld', breadcrumbJsonLd);

    if (!window.location.hash) window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  const [location] = useLocation();
  const cleanPath =
    location.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const isSqueezeLandingPage = Boolean(LANDING_PAGE_BY_PATH[cleanPath]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <RouteMetadata />
      {isSqueezeLandingPage ? (
        <header className="lp-squeeze-header" aria-label="Seth Peter Clark Music">
          <div className="res-shell lp-squeeze-header-inner">
            <img
              src="/images/logo/seth-peter-clark-music-logo-1a.png"
              alt="Seth Peter Clark Music"
              className="lp-squeeze-logo"
            />
            <span className="lp-squeeze-tagline">
              Acoustic Fingerstyle Guitar · Electronic Composition
            </span>
          </div>
        </header>
      ) : (
        <Header />
      )}
      <main className="flex-1">
        <RoutedErrorBoundary>
          <Switch>
            <Route path="/" component={HomeV2} />
            {/* Legacy & alias URL redirects */}
            <Route path="/home">{() => <Redirect to="/" />}</Route>
            <Route path="/home-v2">{() => <Redirect to="/" />}</Route>
            <Route path="/about">{() => <Redirect to="/about-me" />}</Route>
            <Route path="/about-seth">{() => <Redirect to="/about-me" />}</Route>
            <Route path="/the-complete-journey">{() => <Redirect to="/about-me/the-complete-journey" />}</Route>
            <Route path="/contact-us">{() => <Redirect to="/contact" />}</Route>
            <Route path="/music">{() => <Redirect to="/albums" />}</Route>
            <Route path="/discography">{() => <Redirect to="/albums" />}</Route>
            <Route path="/promethean-conception">{() => <Redirect to="/albums/promethean-conception" />}</Route>
            <Route path="/all-new-good-songs-for-guitar">{() => <Redirect to="/albums/all-new-good-songs-for-guitar" />}</Route>
            <Route path="/mantis">{() => <Redirect to="/albums/mantis" />}</Route>
            <Route path="/electronica-for-mammals">{() => <Redirect to="/albums/electronica-for-mammals" />}</Route>

            {/* Primary routes */}
            <Route path="/about-me/the-complete-journey" component={CompleteJourney} />
            <Route path="/about-me" component={About} />
            <Route path="/albums/promethean-conception">{() => <AlbumPage album="promethean" />}</Route>
            <Route path="/albums/all-new-good-songs-for-guitar">{() => <AlbumPage album="guitar" />}</Route>
            <Route path="/albums/mantis">{() => <AlbumPage album="mantis" />}</Route>
            <Route path="/albums/electronica-for-mammals">{() => <AlbumPage album="mammals" />}</Route>
            <Route path="/albums" component={AlbumsOverview} />
            <Route path="/gallery" component={Gallery} />
            <Route path="/resources" component={Resources} />
            {LANDING_PAGES.map((lp) => (
              <Route key={lp.slug} path={lp.path}>
                {() => <LandingPage configOverride={lp} />}
              </Route>
            ))}
            <Route path="/thank-you/:slug" component={LandingThankYou} />
            <Route path="/contact" component={Contact} />
            <Route path="/sitemap" component={Sitemap} />
            <Route path="/privacy-policy" component={PrivacyPolicy} />
            <Route path="/terms-of-service" component={TermsOfService} />
            <Route path="/go/:slug" component={GoRedirect} />
            <Route path="/admin">{() => <Redirect to="/admin/resources" />}</Route>
            <Route path="/admin/login" component={AdminLogin} />
            <Route path="/admin/resources" component={AdminResources} />
            <Route component={NotFound} />
          </Switch>
        </RoutedErrorBoundary>
      </main>
      {isSqueezeLandingPage ? (
        <footer className="lp-squeeze-footer">
          <div className="res-shell lp-squeeze-footer-inner">
            <span>© {new Date().getFullYear()} Seth Peter Clark. All rights reserved.</span>
            <div className="lp-squeeze-legal">
              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>
              <span aria-hidden="true">·</span>
              <a href="/terms-of-service" target="_blank" rel="noopener noreferrer">
                Terms of Service
              </a>
            </div>
          </div>
        </footer>
      ) : (
        <Footer />
      )}
      <CookieConsentBar />
      <AccessibilityWidget />
    </div>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App({ ssrPath }: { ssrPath?: string }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={base} ssrPath={ssrPath}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
