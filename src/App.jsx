import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsTicker from './components/StatsTicker';
import ProblemSection from './components/ProblemSection';
import HowItWorks from './components/HowItWorks';
import DemoSection from './components/DemoSection';
import FeaturesGrid from './components/FeaturesGrid';
import StackSection from './components/StackSection';
import PricingSection from './components/PricingSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-slate-100 overflow-x-hidden">
      <Navbar />
      <main>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Hero />
          <StatsTicker />
        </div>
        <ProblemSection />
        <HowItWorks />
        <DemoSection />
        <FeaturesGrid />
        <StackSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
