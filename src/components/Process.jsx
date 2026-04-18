import React from 'react';
import Reveal from './Reveal';

const Process = () => {
  return (
    <section id="how" className="bg-dark border-t border-border py-[100px] px-12 max-[900px]:py-[72px] max-[900px]:px-6">
      <Reveal className="text-center md:text-left">
        <div className="section-tag max-[900px]:text-center">The Process</div>
        <h2 className="text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[1px] mb-5 max-[900px]:text-center">
          FROM ZERO TO<br />CONVERTING CAMPAIGNS
        </h2>
        <div className="grid grid-cols-4 mt-16 relative max-[900px]:grid-cols-2 max-[900px]:gap-12 max-[900px]:mt-12 before:max-[900px]:hidden before:content-[''] before:absolute before:top-10 before:left-[12.5%] before:right-[12.5%] before:h-[1px] before:bg-gradient-to-r before:from-transparent before:via-amber before:to-transparent before:opacity-30">
          <div className="px-8 text-center relative max-[900px]:px-0">
            <div className="w-20 h-20 bg-black border border-amber rounded-none flex items-center justify-center mx-auto mb-7 font-bebas text-[30px] text-amber relative z-10 transition-transform duration-300 hover:scale-110">01</div>
            <h3 className="font-barlow-condensed text-[17px] font-bold tracking-[1px] uppercase mb-3">Discovery Call</h3>
            <p className="text-[13px] leading-[1.7] text-muted">We audit your current situation — ad accounts, creative, competitors — and map out a custom growth plan for your business.</p>
          </div>
          
          <div className="px-8 text-center relative max-[900px]:px-0">
            <div className="w-20 h-20 bg-black border border-amber rounded-none flex items-center justify-center mx-auto mb-7 font-bebas text-[30px] text-amber relative z-10 transition-transform duration-300 hover:scale-110">02</div>
            <h3 className="font-barlow-condensed text-[17px] font-bold tracking-[1px] uppercase mb-3">Strategy Build</h3>
            <p className="text-[13px] leading-[1.7] text-muted">We create your complete ad strategy, audience targeting, and a content brief for your first wave of AI-powered creatives.</p>
          </div>
          
          <div className="px-8 text-center relative max-[900px]:px-0">
            <div className="w-20 h-20 bg-black border border-amber rounded-none flex items-center justify-center mx-auto mb-7 font-bebas text-[30px] text-amber relative z-10 transition-transform duration-300 hover:scale-110">03</div>
            <h3 className="font-barlow-condensed text-[17px] font-bold tracking-[1px] uppercase mb-3">Launch & Test</h3>
            <p className="text-[13px] leading-[1.7] text-muted">Campaigns go live with multiple creative variations. We test fast, kill losers, and scale winners — data guides every decision.</p>
          </div>
          
          <div className="px-8 text-center relative max-[900px]:px-0">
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
