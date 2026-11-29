import { Link } from 'react-router-dom';
import InfoPage, { type InfoSection } from '../components/ui/InfoPage';
import SEO from '../components/SEO';
import { useTranslation } from '../hooks/useTranslation';

const REPO = 'https://github.com/michaustriaqa/betterindang';
const STARTER = 'https://github.com/iyanski/betterlocalgov';

export default function About() {
  const { currentLanguage } = useTranslation();
  const isFil = currentLanguage === 'fil';

  const ext = (href: string, label: string) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );

  const sections: InfoSection[] = [
    {
      id: 'what',
      title: isFil ? 'Ano ang BetterIndang' : 'What BetterIndang is',
      body: (
        <p>
          {isFil
            ? 'Ang BetterIndang ay portal na pinapatakbo ng komunidad para sa Munisipalidad ng Indang, Cavite. Nasa iisang lugar, sa Ingles at Filipino, ang mga serbisyo ng pamahalaan, tanggapan at opisyal, datos ng munisipalidad, mga lugar na bibisitahin, at mga abiso at kaganapan.'
            : 'BetterIndang is a community-run portal for the Municipality of Indang, Cavite. It puts government services, offices and officials, municipal data, places to visit, and local notices and events in one place, in English and Filipino.'}
        </p>
      ),
    },
    {
      id: 'not-official',
      title: isFil
        ? 'Hindi opisyal na website ng pamahalaan'
        : 'Not an official government website',
      body: (
        <>
          <p>
            {isFil
              ? 'Hindi pinapatakbo ng Munisipalidad ng Indang ang portal na ito. Para sa mga opisyal na transaksyon, kumpirmahin muna ang mga requirement, bayarin at iskedyul sa Munisipyo o sa kinauukulang ahensiya, dahil maaaring may nagbago.'
              : 'This portal is not run by the Municipality of Indang. For official transactions, confirm requirements, fees and schedules with the Municipal Hall or the agency concerned first, because things change.'}
          </p>
          <p>
            <Link to="/contact">
              {isFil
                ? 'Makipag-ugnayan sa Munisipyo'
                : 'Contact the Municipal Hall'}
            </Link>
          </p>
        </>
      ),
    },
    {
      id: 'sources',
      title: isFil
        ? 'Saan galing ang impormasyon'
        : 'Where the information comes from',
      body: (
        <>
          <p>
            {isFil
              ? 'Pinagsama ang nilalaman mula sa mga pampublikong mapagkukunan, tulad ng mga tanggapan ng munisipyo, mga ahensiya ng pambansang pamahalaan (halimbawa PhilHealth, DILG at DTI), ang senso, at ang opisyal na Facebook page ng LGU.'
              : 'Content is compiled from public sources such as municipal offices, national agencies (for example PhilHealth, DILG and DTI), the census, and the LGU’s official Facebook page.'}
          </p>
          <p>
            {isFil
              ? 'Bawat anunsyo at kaganapan ay may link sa orihinal na post, at hindi ipinapakita ang mga walang link. Kung may nakita kang mali o luma, pakisabi sa amin.'
              : 'Every announcement and event links to its original post, and entries without a link are not shown. If you find something wrong or out of date, please tell us.'}
          </p>
        </>
      ),
    },
    {
      id: 'open',
      title: isFil ? 'Libre at bukas ang code' : 'Free and open source',
      body: (
        <>
          <p>
            {isFil
              ? 'Libre ang portal na ito at walang ads. Nasa public domain (CC0 1.0) ang source code, kaya maaaring gamitin, baguhin at ibahagi ng sinuman.'
              : 'This portal is free and has no ads. The source code is public domain (CC0 1.0), so anyone can use, change and share it.'}
          </p>
          <p>
            {isFil ? 'Ang source code ay nasa ' : 'The source code is on '}
            {ext(REPO, 'GitHub')}
            {isFil ? '. Itinayo ito mula sa ' : '. It is built on the '}
            {ext(STARTER, 'Local Government Website Starter Kit')}
            {isFil
              ? ' ni iyanski at mga kontribyutor. Kung gagawa ka ng portal para sa ibang bayan o lungsod, doon ka magsimula.'
              : ' by iyanski and contributors. If you are building a portal for another town or city, start there.'}
          </p>
        </>
      ),
    },
    {
      id: 'help',
      title: isFil ? 'Paano tumulong' : 'How to help',
      body: (
        <ul>
          <li>
            {isFil
              ? 'Mag-ulat ng maling numero, lumang impormasyon o nawawalang pahina sa '
              : 'Report a wrong number, outdated information or a missing page on '}
            {ext(`${REPO}/issues`, isFil ? 'GitHub issues' : 'GitHub issues')}.
          </li>
          <li>
            {isFil
              ? 'Magmungkahi ng kaganapan o anunsyo gamit ang button na “Magdagdag ng kaganapan” o “Magdagdag ng anunsiyo” sa '
              : 'Suggest an event or announcement with the “Add an event” or “Add an announcement” button on the '}
            <Link to="/calendar">
              {isFil ? 'kalendaryo' : 'events calendar'}
            </Link>
            {isFil ? ' o ' : ' or '}
            <Link to="/announcements">
              {isFil ? 'pahina ng balita' : 'news page'}
            </Link>
            .
          </li>
          <li>
            {isFil
              ? 'Magsulat o mag-edit ng mga gabay at isalin ang mga ito sa Filipino. Simple YAML at Markdown lang ang nilalaman.'
              : 'Write or edit guides and translate them into Filipino. Content is plain YAML and Markdown files.'}
          </li>
        </ul>
      ),
    },
    {
      id: 'privacy',
      title: isFil ? 'Privacy' : 'Privacy',
      body: (
        <>
          <p>
            {isFil
              ? 'Gumagamit ang site na ito ng Google Analytics para bilangin ang mga bumibisita: aling mga pahina ang binubuksan, uri ng device at tinatayang lokasyon. Ang bilang na makikita sa ibaba ng bawat pahina ay galing dito.'
              : 'This site uses Google Analytics to count visits: which pages are opened, device type and approximate location. The visit count in the footer comes from it.'}
          </p>
          <p>
            {isFil
              ? 'Walang account o form sa portal at hindi ito humihingi ng personal na impormasyon. Kapag nagpadala ka ng kaganapan o anunsyo, ang email app mo ang direktang magpapadala nito sa mga boluntaryo ng portal.'
              : 'There are no accounts or forms and the portal does not ask for personal information. If you submit an event or announcement, your own email app sends it directly to the portal’s volunteers.'}
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <SEO
        title={isFil ? 'Tungkol sa Portal' : 'About the Portal'}
        description="BetterIndang is a free, community-run portal for the Municipality of Indang, Cavite. It is not an official government website."
        keywords="about BetterIndang, community portal, Indang, open source"
      />
      <InfoPage
        title={isFil ? 'Tungkol sa Portal' : 'About the Portal'}
        lead={
          isFil
            ? 'Isang libreng portal na gawa ng komunidad para mas madaling mahanap ng mga taga-Indang ang kailangan nilang impormasyon.'
            : 'A free, community-built portal that makes it easier for Indangueños to find the information they need.'
        }
        sections={sections}
      />
    </>
  );
}
