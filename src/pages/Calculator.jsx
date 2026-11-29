import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageCTA from '../components/PageCTA';
import PageHero from '../components/PageHero';
import SolarCalculator from '../components/SolarCalculator';

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Solar calculator"
        title="See what solar could save you"
        copy="Use your KSEB bill to estimate the rooftop system size, annual generation and electricity bill savings for your home or business in Kerala."
      >
        <a href="#solar-calculator" className="btn-primary w-full sm:w-auto">
          Start calculating
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
        <Link to="/contact" className="btn-outline-light w-full sm:w-auto">
          Talk to our team
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>
      <SolarCalculator />
      <PageCTA
        title="Ready to turn the estimate into a real system?"
        copy="Share your bill and location with us. We will check your roof, sanctioned load and consumption pattern before recommending a system."
      />
    </>
  );
}
