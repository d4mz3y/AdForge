import React from 'react';
import Reveal from './Reveal';

const Process = () => {
  return (
    <section id="how" className="bg-dark border-t border-border py-[72px] px-6 md:py-[100px] md:px-12">
      <Reveal className="text-center md:text-left">
        <div className="section-tag text-center md:text-left">The Process</div>
        <h2 className="text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[1px] mb-5 text-center md:text-left">
          FROM ZERO TO<br />CONVERTING CAMPAIGNS
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 lg:mt-16 gap-12 lg:gap-0 relative before:hidden lg:before:block before:content-[''] before:absolute before:top-10 before:left-[12.5%] before:right-[12.5%] before:h-[1px] before:bg-gradient-to-r before:from-transparent before:via-amber before:to-transparent before:opacity-30">
          <div className="px-0 lg:px-8 text-center relative">
            <div className="w-20 h-20 bg-black border border-amber rounded-none flex items-center justify-center mx-auto mb-7 font-bebas text-[30px] text-amber relative z-10 transition-transform duration-300 hover:scale-110">01</div>
            <h3 className="font-barlow-condensed text-[17px] font-bold tracking-[1px] uppercase mb-3">Discovery Call</h3>
            <p className="text-[13px] leading-[1.7] text-muted">We audit your current situation — ad accounts, creative, competitors — and map out a custom growth plan for your business.</p>
          </div>
          
          <div className="px-0 lg:px-8 text-center relative">
            <div className="w-20 h-20 bg-black border border-amber rounded-none flex items-center justify-center mx-auto mb-7 font-bebas text-[30px] text-amber relative z-10 transition-transform duration-300 hover:scale-110">02</div>
            <h3 className="font-barlow-condensed text-[17px] font-bold tracking-[1px] uppercase mb-3">Strategy Build</h3>
            <p className="text-[13px] leading-[1.7] text-muted">We create your complete ad strategy, audience targeting, and a content brief for your first wave of AI-powered creatives.</p>
          </div>
          
          <div className="px-0 lg:px-8 text-center relative">
            <div className="w-20 h-20 bg-black border border-amber rounded-none flex items-center justify-center mx-auto mb-7 font-bebas text-[30px] text-amber relative z-10 transition-transform duration-300 hover:scale-110">03</div>
            <h3 className="font-barlow-condensed text-[17px] font-bold tracking-[1px] uppercase mb-3">Launch & Test</h3>
            <p className="text-[13px] leading-[1.7] text-muted">Campaigns go live with multiple creative variations. We test fast, kill losers, and scale winners — data guides every decision.</p>
          </div>
          
          <div className="px-0 lg:px-8 text-center relative">
            <div className="w-20 h-20 bg-black border border-amber rounded-none flex items-center justify-center mx-auto mb-7 font-bebas text-[30px] text-amber relative z-10 transition-transform duration-300 hover:scale-110">04</div>
            <h3 className="font-barlow-condensed text-[17px] font-bold tracking-[1px] uppercase mb-3">Scale & Optimize</h3>
            <p className="text-[13px] leading-[1.7] text-muted">Monthly reporting, continuous creative refresh, and ongoing optimization keep your CPAs falling and your revenue climbing.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Process;
