
import React from 'react';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import KeyFactor from './components/KeyFactor';
import TechSpecs from './components/TechSpecs';
import Testimonials from './components/Testimonials';
import ProductSeries from './components/ProductSeries';
import GoogleReviews from './components/GoogleReviews';
import ComparisonGrid from './components/ComparisonGrid';
import Gallery from './components/Gallery';
import PricingCTA from './components/PricingCTA';
import Location from './components/Location';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

const App: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden bg-urban-silver">
      <Hero />
      <PainPoints />
      <KeyFactor />
      <TechSpecs />
      <Testimonials />
      <ProductSeries />
      <GoogleReviews />
      <ComparisonGrid />
      <Gallery />
      <PricingCTA />
      <Location />
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default App;
