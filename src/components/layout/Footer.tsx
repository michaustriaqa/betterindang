import React, { useEffect } from 'react';
import {
  Facebook,
  Github,
  MessageCircle,
  Mail,
  ExternalLink,
  Box,
  Heart,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { openCookieSettings } from '../../hooks/useConsent';
import { useTranslation } from '../../hooks/useTranslation';
import VisitorCount from '../ui/VisitorCount';

const QUICK_LINKS = [
  { label: 'About the Portal', labelKey: 'footer.about', href: '/about' },
  { label: 'Sitemap', labelKey: 'footer.sitemap', href: '/sitemap' },
  {
    label: 'Accessibility',
    labelKey: 'footer.accessibility',
    href: '/accessibility',
  },
  { label: 'Cookie Policy', labelKey: 'footer.cookies', href: '/cookies' },
  {
    label: 'Community Discord',
    labelKey: 'footer.discord',
    href: 'https://discord.gg/',
    external: true,
  },
  { label: 'Contact Us', labelKey: 'footer.contactUs', href: '/contact' },
];

const RESOURCE_LINKS = [
  {
    label: 'Open Data',
    labelKey: 'footer.openData',
    href: 'https://data.gov.ph',
    external: true,
  },
  {
    label: 'Freedom of Information',
    labelKey: 'footer.foi',
    href: 'https://www.foi.gov.ph',
    external: true,
  },
  {
    label: 'LGU Indang Facebook',
    labelKey: 'footer.facebook',
    href: 'https://www.facebook.com/LGUIndangCavite',
    external: true,
  },
  {
    label: 'Sangguniang Bayan',
    labelKey: 'footer.sangguniangBayan',
    href: '/legislative',
  },
  {
    label: 'DILG Full Disclosure',
    labelKey: 'footer.dilgDisclosure',
    href: 'https://fdp.dilg.gov.ph',
    external: true,
  },
  {
    label: 'DTI CMCI',
    labelKey: 'footer.dtiCmci',
    href: 'https://cmci.dti.gov.ph',
    external: true,
  },
  {
    label: 'BLGF',
    labelKey: 'footer.blgf',
    href: 'https://blgf.gov.ph',
    external: true,
  },
];

const Footer: React.FC = () => {
  const { t } = useTranslation('common');
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/website-carbon-badges@1/b.min.js';
    script.defer = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <footer className="bg-ink text-white rounded-t-[2.5rem]">
      <div className="container mx-auto px-4 pt-12 pb-8">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 — Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center rounded-xl bg-white p-1.5">
                <img
                  src="/icons/logo.webp"
                  alt=""
                  aria-hidden="true"
                  className="h-12 w-auto object-contain"
                />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                BetterIndang.org
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-5">
              {t(
                'hero.subtitle',
                'A community-run portal to find information and services of the Municipality of Indang, Cavite.'
              )}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/LGUIndangCavite"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-gray-300 hover:bg-blue-600 hover:text-white transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/michaustriaqa/betterindang"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-gray-300 hover:bg-gray-600 hover:text-white transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://discord.gg/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-gray-300 hover:bg-indigo-600 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-sun mb-4">
              {t('footer.quickLinks', 'Quick Links')}
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(link =>
                link.external ? (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-gray-300 hover:text-white text-sm transition-colors"
                    >
                      {t(link.labelKey, link.label)}
                      <ExternalLink className="h-3 w-3 opacity-50" />
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white text-sm transition-colors"
                    >
                      {t(link.labelKey, link.label)}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Col 3 — Resources */}
          <div>
            <h4 className="text-sm font-semibold text-sun mb-4">
              {t('footer.resources', 'Resources')}
            </h4>
            <ul className="space-y-2.5">
              {RESOURCE_LINKS.map(link =>
                link.external ? (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-gray-300 hover:text-white text-sm transition-colors"
                    >
                      {t(link.labelKey, link.label)}
                      <ExternalLink className="h-3 w-3 opacity-50" />
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white text-sm transition-colors"
                    >
                      {t(link.labelKey, link.label)}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Col 4 — Cost / Contribute */}
          <div>
            <div
              className="inline-flex items-baseline gap-2 bg-green-900/40 border border-green-700/50 rounded-2xl px-4 py-3 mb-5"
              role="status"
              aria-label={t('footer.costTitle', 'Cost to the People of Indang')}
            >
              <span className="text-sm text-green-300 font-medium">
                {t('footer.costTitle', 'Cost to the People of Indang')}
              </span>
              <span className="text-2xl font-black text-green-400">₱0</span>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href="https://github.com/michaustriaqa/betterindang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 text-gray-200 hover:bg-primary-700 hover:text-white text-sm font-semibold transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {t('footer.volunteer', 'Volunteer with Us')}
              </a>
              <a
                href="https://github.com/michaustriaqa/betterindang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 text-gray-200 hover:bg-white/20 hover:text-white text-sm font-semibold transition-colors"
              >
                <Github className="h-4 w-4 shrink-0" />
                {t('footer.contribute', 'Contribute at GitHub')}
              </a>
            </div>
            <div id="wcb" className="carbonbadge wcb-d mt-1" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-10 pt-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href="https://bettergov.ph"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/icons/bettergov-footer.svg"
                  alt="BetterGov.ph"
                  className="h-8 w-auto object-contain"
                />
              </a>
              <span>&copy; {currentYear} BetterIndang.org</span>
              <span className="hidden sm:inline text-gray-700">·</span>
              {/* <span className="bg-gray-800 text-gray-400 px-2 py-0.5 rounded font-mono">
                <a
                  href="https://creativecommons.org/publicdomain/zero/1.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {' '}
                  CC0 1.0 Universal License{' '}
                </a>
              </span>
              <span className="hidden sm:inline text-gray-700">·</span> */}
              <span className="text-gray-400">
                {t('footer.notOfficial', 'Not an official government website.')}
              </span>
              <button
                type="button"
                onClick={openCookieSettings}
                className="text-gray-400 underline underline-offset-4 hover:text-white transition-colors"
              >
                {t('footer.cookieSettings', 'Cookie settings')}
              </button>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 text-gray-400">
              <Heart className="h-3.5 w-3.5" />
              <span className="font-mono">
                {t('footer.builtByCommunity', 'Built by the community')}
              </span>
            </div>
            <VisitorCount />
            <div className="flex items-center gap-1.5 shrink-0 text-gray-400">
              <Box className="h-3.5 w-3.5" />
              <span className="font-mono">v0.20.0</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
