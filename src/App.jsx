import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Problem from './components/Problem';
import Services from './components/Services';
import Process from './components/Process';
import WhoWeServe from './components/WhoWeServe';
import AIEdge from './components/AIEdge';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Ticker />
      <Problem />
      <Services />
      <Process />
      <WhoWeServe />
      <AIEdge />
      <Pricing />
      <CTA />
      <Footer />
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default App;
