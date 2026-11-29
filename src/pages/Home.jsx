import Benefits from '../components/Benefits';
import FeaturedSystems from '../components/FeaturedSystems';
import Gallery from '../components/Gallery';
import Hero from '../components/Hero';
import MapSection from '../components/MapSection';
import SolarCalculator from '../components/SolarCalculator';
import TrustStrip from '../components/TrustStrip';
import WhySolarDays from '../components/WhySolarDays';

export default function Home() {
  return (
    <>
      <Hero />
      <SolarCalculator />
      <TrustStrip />
      <FeaturedSystems />
      <Benefits />
      <WhySolarDays />
      <Gallery />
      <MapSection />
    </>
  );
}
