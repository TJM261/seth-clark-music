import { type ReactNode, useEffect } from 'react';
import { Redirect, Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import NotFound from '@/pages/not-found';
import Home from '@/pages/Home';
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
import { LANDING_PAGES } from '@/data/landing-pages';
import AdminLogin from '@/pages/AdminLogin';
import AdminResources from '@/pages/AdminResources';

const queryClient = new QueryClient();

const descriptions: Record<string, [string, string]> = {
  '/': ['Seth Peter Clark Music', 'Acoustic fingerstyle storytelling meets electronic composition and science-fiction sound worlds.'],
  '/home-v2': ['Home V2 | Seth Peter Clark Music', 'Acoustic fingerstyle storytelling meets electronic composition and science-fiction sound worlds.'],
  '/about-me': ['About Me | Seth Peter Clark Music', 'Meet Seth Peter Clark and explore the acoustic and electronic paths of his musical life.'],
  '/about-me/the-complete-journey': ['The Complete Journey | Seth Peter Clark Music', 'Follow Seth Peter Clark’s complete musical journey through guitar, electronic composition, and sound design.'],
  '/albums': ['Albums | Seth Peter Clark Music', 'Explore four collections of fingerstyle guitar and experimental electronic music by Seth Peter Clark.'],
  '/albums/promethean-conception': ['Promethean Conception | Seth Peter Clark Music', 'Explore the music and track stories of Promethean Conception.'],
  '/albums/all-new-good-songs-for-guitar': ['All New Good Songs for Guitar | Seth Peter Clark Music', 'Explore the music and stories behind All New Good Songs for Guitar.'],
  '/albums/mantis': ['Mantis | Seth Peter Clark Music', 'Explore the experimental music and track stories of Mantis.'],
  '/albums/electronica-for-mammals': ['Electronica For Mammals | Seth Peter Clark Music', 'Hear the pre-release tracks and story of Electronica For Mammals.'],
  '/gallery': ['Gallery | Seth Peter Clark Music', 'Explore 39 original visual works, portraits, and speculative landscapes from Seth Peter Clark.'],
  '/resources': ['Resources | Seth Peter Clark Music', 'Explore fourteen listening packs, tuning references, synthesis field notes, archive stories, and presenter kits from Seth Peter Clark.'],
  '/contact': ['Contact Us | Seth Peter Clark Music', 'Get in touch with Seth Peter Clark for licensing, collaborations, commissions, press, or listener notes.'],
  '/sitemap': ['Sitemap | Seth Peter Clark Music', 'Browse every page, album collection, biography chapter, and artwork gallery on Seth Peter Clark Music.'],
  '/privacy-policy': ['Privacy Policy | Seth Peter Clark Music', 'How Seth Peter Clark Music collects, uses, protects, and respects your personal information, including GDPR cookie preferences.'],
  '/terms-of-service': ['Terms of Service | Seth Peter Clark Music', 'Terms governing your access to sethpeterclarkmusic.com, original recordings, artwork, and listening guides.'],
  '/admin/login': ['Admin Login | Seth Peter Clark Music', 'Private team login for Seth Peter Clark Music marketing resources.'],
  '/admin/resources': ['Admin Portal | Seth Peter Clark Music', 'Private marketing resources and review hub for Seth Peter Clark Music.'],
};

const landingDescriptions: Record<string, [string, string]> = Object.fromEntries(
  LANDING_PAGES.flatMap((lp) => [
    [lp.path, [`${lp.title} | Seth Peter Clark Music`, lp.subtitle]],
    [lp.thankYouPath, [`Thank You · ${lp.title} | Seth Peter Clark Music`, lp.thankYouBody]],
  ]),
);

function RouteMetadata() {
  const [location] = useLocation();
  useEffect(() => {
    const [title, description] =
      descriptions[location] ??
      landingDescriptions[location] ?? [
        'Page not found | Seth Peter Clark Music',
        'Explore Seth Peter Clark’s music and story.',
      ];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);

    const isAdmin = location.startsWith('/admin');
    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (isAdmin) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.name = 'robots';
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.content = 'noindex, nofollow';
    } else if (robotsMeta) {
      robotsMeta.remove();
    }

    if (!window.location.hash) window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <RouteMetadata />
      <Header />
      <main className="flex-1">
        <RoutedErrorBoundary>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/home-v2" component={HomeV2} />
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
      <Footer />
      <CookieConsentBar />
      <AccessibilityWidget />
    </div>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;