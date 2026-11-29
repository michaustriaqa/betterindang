import { Link } from 'react-router-dom';
import InfoPage, { type InfoSection } from '../components/ui/InfoPage';
import SEO from '../components/SEO';
import { useTranslation } from '../hooks/useTranslation';

const ISSUES = 'https://github.com/michaustriaqa/betterindang/issues';

export default function Accessibility() {
  const { currentLanguage } = useTranslation();
  const isFil = currentLanguage === 'fil';

  const sections: InfoSection[] = [
    {
      id: 'commitment',
      title: isFil ? 'Aming layunin' : 'Our aim',
      body: (
        <p>
          {isFil
            ? 'Nais naming magamit ng lahat ng taga-Indang ang portal na ito, kabilang ang mga may kapansanan at ang mga gumagamit ng mabagal na koneksyon o lumang telepono. Layunin naming sumunod sa WCAG 2.1 Level AA. Proyekto ito ng komunidad at hindi pa dumaan sa pormal na accessibility audit, kaya hindi namin sinasabing ganap itong sumusunod.'
            : 'We want everyone in Indang to be able to use this portal, including people with disabilities and people on slow connections or older phones. We aim to meet WCAG 2.1 Level AA. This is a community project that has not had a formal accessibility audit, so we do not claim full conformance.'}
        </p>
      ),
    },
    {
      id: 'features',
      title: isFil ? 'Ano ang mayroon na' : 'What is in place',
      body: (
        <ul>
          <li>
            {isFil
              ? 'Ingles at Filipino, at nakatakda ang wika ng pahina ayon sa pinili mo para sa mga screen reader.'
              : 'English and Filipino, with the page language set to match your choice for screen readers.'}
          </li>
          <li>
            {isFil
              ? 'Link na “Lumaktaw sa pangunahing nilalaman” at nakikitang focus para sa paggamit ng keyboard.'
              : 'A “Skip to main content” link and a visible focus outline for keyboard use.'}
          </li>
          <li>
            {isFil
              ? 'Mga heading at landmark para madaling maglibot gamit ang screen reader.'
              : 'Headings and landmarks to help you move around with a screen reader.'}
          </li>
          <li>
            {isFil
              ? 'Nag-aangkop ang layout sa telepono, tablet at computer.'
              : 'Layouts adapt to phone, tablet and desktop widths.'}
          </li>
          <li>
            {isFil
              ? 'Pinapatay ang mga animation kung naka-set ang device mo sa “reduce motion”.'
              : 'Animations are switched off when your device is set to reduce motion.'}
          </li>
          <li>
            {isFil
              ? 'May text description ang mga larawan ng mga lugar.'
              : 'Photos of places have text descriptions.'}
          </li>
        </ul>
      ),
    },
    {
      id: 'limits',
      title: isFil ? 'Mga kilalang limitasyon' : 'Known limitations',
      body: (
        <ul>
          <li>
            {isFil
              ? 'Hindi pa nasusuri ang contrast ng kulay sa bawat pahina.'
              : 'Colour contrast has not been checked page by page.'}
          </li>
          <li>
            {isFil
              ? 'Ang interaktibong gabay sa PhilHealth YAKAP ay hindi pa nasusubukan gamit ang screen reader.'
              : 'The interactive PhilHealth YAKAP guide has not been tested with screen readers.'}
          </li>
          <li>
            {isFil
              ? 'Ang malalapad na talahanayan ay maaaring kailangang i-scroll pahalang sa maliliit na screen.'
              : 'Wide tables may need sideways scrolling on small screens.'}
          </li>
          <li>
            {isFil
              ? 'Hindi pa naisasalin sa Filipino ang ilang gabay at lumalabas ang bersyong Ingles.'
              : 'Some guides are not yet translated into Filipino and show in English.'}
          </li>
          <li>
            {isFil
              ? 'May sariling antas ng accessibility ang mga website na nilalagyan namin ng link, gaya ng PhilHealth, DILG at Facebook.'
              : 'Sites we link to, such as PhilHealth, DILG and Facebook, have their own accessibility.'}
          </li>
        </ul>
      ),
    },
    {
      id: 'feedback',
      title: isFil ? 'Magsabi ng problema' : 'Tell us about a problem',
      body: (
        <>
          <p>
            {isFil
              ? 'Kung hindi mo magamit ang isang bahagi ng portal, ilarawan ang pahina at ang naging problema sa '
              : 'If you cannot use part of the portal, describe the page and what went wrong on '}
            <a href={ISSUES} target="_blank" rel="noopener noreferrer">
              GitHub issues
            </a>
            .
          </p>
          <p>
            {isFil
              ? 'Kung kailangan mo ng opisyal na impormasyon sa ibang format, makipag-ugnayan sa Munisipyo. Ang portal na ito ay hindi opisyal na website ng pamahalaan.'
              : 'If you need official information in another format, contact the Municipal Hall. This portal is not an official government website.'}{' '}
            <Link to="/contact">
              {isFil ? 'Makipag-ugnayan' : 'Contact details'}
            </Link>
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <SEO
        title={isFil ? 'Accessibility' : 'Accessibility'}
        description="Accessibility statement for the BetterIndang community portal: what is in place, known limitations and how to report a problem."
        keywords="accessibility, WCAG, Indang, screen reader, keyboard"
      />
      <InfoPage
        title={isFil ? 'Accessibility' : 'Accessibility'}
        lead={
          isFil
            ? 'Ano ang ginagawa namin para magamit ng lahat ang portal, ano ang kulang pa, at paano magsabi ng problema.'
            : 'What we do to make the portal usable for everyone, what is still missing, and how to report a problem.'
        }
        updated={
          isFil
            ? 'Huling nasuri: 29 Nobyembre 2026'
            : 'Last reviewed: 29 November 2026'
        }
        sections={sections}
      />
    </>
  );
}
