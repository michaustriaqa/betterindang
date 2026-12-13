import { useEffect, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useConsent } from '../../hooks/useConsent';

export default function ScrollToTop() {
  const { pathname, hash, key, state } = useLocation();
  const navigationType = useNavigationType();
  const [visible, setVisible] = useState(false);
  const { settingsOpen } = useConsent();

  // Only for in-place URL updates (filter chips), so that coming back to such
  // an address later still starts at the top.
  const keepPosition =
    navigationType === 'REPLACE' && Boolean(state?.preserveScroll);

  // Scroll to top on route change
  useEffect(() => {
    if (hash || keepPosition) return;
    window.scrollTo(0, 0);
    // Only a new path resets the position, not a state or hash change on it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Scroll to #anchors. Pages load lazily, so wait for the target to appear.
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const deadline = Date.now() + 3000;
    let frame = 0;
    const tick = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
        target.focus({ preventScroll: true });
      } else if (Date.now() < deadline) {
        frame = requestAnimationFrame(tick);
      }
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  // Show button after scrolling 400px
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-24 right-4 lg:bottom-6 lg:right-6 z-50 w-11 h-11 rounded-full bg-primary-700 text-white shadow-lg flex items-center justify-center hover:bg-primary-800 transition-all duration-300 ${
        visible && !settingsOpen
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
