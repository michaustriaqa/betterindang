import { lazy, Suspense } from 'react';
import { NuqsAdapter } from 'nuqs/adapters/react';
import { HelmetProvider } from 'react-helmet-async';
import {
  BrowserRouter as Router,
  Navigate,
  Routes,
  Route,
} from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BottomTabBar from './components/layout/BottomTabBar';
import { LangSync, SkipLink } from './components/layout/A11y';
import ScrollToTop from './components/ui/ScrollToTop';
import CookieConsent from './components/consent/CookieConsent';

const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const YakapInteractive = lazy(() => import('./pages/YakapInteractive'));
const Document = lazy(() => import('./pages/Document'));
const Government = lazy(() => import('./pages/Government'));
const Statistics = lazy(() => import('./pages/Statistics'));
const Legislative = lazy(() => import('./pages/Legislative'));
const Transparency = lazy(() => import('./pages/Transparency'));
const Explore = lazy(() => import('./pages/explore/ExploreHub'));
const ExploreProfile = lazy(() => import('./pages/explore/Profile'));
const ExploreDirectory = lazy(() => import('./pages/explore/Directory'));
const Tourism = lazy(() => import('./pages/Tourism'));
const IndangHistory = lazy(() => import('./pages/IndangHistory'));
const ExecutiveDirectory = lazy(() => import('./pages/ExecutiveDirectory'));
const SangguniangBayan = lazy(() => import('./pages/SangguniangBayan'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Cookies = lazy(() => import('./pages/Cookies'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const Accessibility = lazy(() => import('./pages/Accessibility'));

function App() {
  return (
    <HelmetProvider>
      <Router>
        <NuqsAdapter>
          <div className="min-h-screen flex flex-col bg-ground pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
            <LangSync />
            <SkipLink />
            {/* Early in the page so keyboard users reach it first. */}
            <CookieConsent className="bottom-[calc(4rem+env(safe-area-inset-bottom))] lg:bottom-0" />
            <Navbar />
            <ScrollToTop />
            <div
              id="main-content"
              tabIndex={-1}
              className="flex flex-grow flex-col outline-none"
            >
              <Suspense fallback={<div className="flex-grow" />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route
                    path="/services/health-services/access-free-check-ups-labs-and-medicines-through-philhealth-yakap"
                    element={<YakapInteractive />}
                  />
                  <Route path="/services/:category" element={<Services />} />
                  <Route path="/services" element={<Services />} />
                  <Route
                    path="/services/:category/:documentSlug"
                    element={<Document categoryType="service" />}
                  />
                  <Route
                    path="/government/departments/officials"
                    element={<SangguniangBayan />}
                  />
                  <Route
                    path="/government/departments/executive"
                    element={<ExecutiveDirectory />}
                  />
                  <Route
                    path="/government/legislative"
                    element={<Legislative />}
                  />
                  {/* Old links: this page never had content; see /transparency */}
                  <Route
                    path="/government/transparency-documents"
                    element={<Navigate to="/transparency" replace />}
                  />
                  <Route
                    path="/government/:category"
                    element={<Government />}
                  />
                  <Route path="/government" element={<Government />} />
                  <Route
                    path="/government/:category/:documentSlug"
                    element={<Document categoryType="government" />}
                  />
                  <Route path="/statistics" element={<Statistics />} />
                  <Route path="/legislative" element={<Legislative />} />
                  <Route path="/transparency" element={<Transparency />} />
                  <Route path="/explore" element={<Explore />} />
                  <Route path="/explore/profile" element={<ExploreProfile />} />
                  <Route
                    path="/explore/directory"
                    element={<ExploreDirectory />}
                  />
                  <Route path="/tourism/history" element={<IndangHistory />} />
                  {/* One route, so the search text survives a chip change. */}
                  <Route path="/tourism/:category?" element={<Tourism />} />
                  <Route path="/sitemap" element={<Sitemap />} />
                  <Route path="/cookies" element={<Cookies />} />
                  {/* Offline for now: pages/Announcements and
                      pages/EventsCalendar are kept but not routed. */}
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/accessibility" element={<Accessibility />} />
                  <Route path="/:lang/:documentSlug" element={<Document />} />
                  <Route path="/:documentSlug" element={<Document />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </div>
            <Footer />
            <BottomTabBar />
          </div>
        </NuqsAdapter>
      </Router>
    </HelmetProvider>
  );
}

export default App;
