import Hero from '../components/sections/Hero';
import FeaturedServiceSection from '../components/home/FeaturedServiceSection';
import ServiceGroupsSection from '../components/home/ServiceGroupsSection';
import ExploreSection from '../components/home/ExploreSection';
import LeadershipSection from '../components/home/LeadershipSection';
import SEO from '../components/SEO';

/**
 * Home is organised in five blocks: find, browse services, featured
 * service, explore Indang, and government. History, weather and the old
 * contact strip moved to their own pages (Explore, Contact).
 */
const Home: React.FC = () => {
  return (
    <>
      <SEO
        title="Home"
        description="Community-run portal for the Municipality of Indang, Cavite. Find government services, officials, places to visit and public information."
        keywords="Indang, Cavite, government, local government, services, municipality of indang"
      />
      <main className="flex-grow">
        <Hero />
        <ServiceGroupsSection />
        <FeaturedServiceSection />
        <ExploreSection />
        <LeadershipSection />
      </main>
    </>
  );
};

export default Home;
