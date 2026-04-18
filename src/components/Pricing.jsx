import React from 'react';
import Reveal from './Reveal';

const Pricing = () => {
  return (
    <section id="pricing" className="bg-dark border-t border-border py-[100px] px-12 max-[900px]:py-[72px] max-[900px]:px-6">
      <Reveal>
        <div className="section-tag">Investment</div>
        <h2 className="text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[1px] mb-5">
          TRANSPARENT<br />PRICING. NO SURPRISES.
        </h2>
        <p className="section-sub">Simple, honest pricing. Ad spend budget is separate and always yours — we manage it, you own it.</p>
        
        <div className="grid grid-cols-3 gap-0.5 bg-border mt-[60px] max-[900px]:grid-cols-1">
          
          <div className="bg-dark p-11 px-9 relative transition-colors duration-300 hover:bg-card">
            <div className="font-barlow-condensed text-xs font-bold tracking-[3px] uppercase text-muted mb-5">Starter</div>
            <div className="font-bebas text-6xl text-white leading-none mb-1">
              <sup className="text-[28px] align-top mt-3 inline-block text-amber">$</sup>1,200
            </div>
            <div className="text-[13px] text-muted mb-8 font-barlow-condensed tracking-[1px]">/ month</div>
            <ul className="list-none flex flex-col gap-3 mb-9">
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> 1 platform (Meta or TikTok)</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Up to 8 ad creatives/month</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Campaign setup & management</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Monthly performance report</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Email support</li>
            </ul>
            <a href="#contact" className="btn-ghost">Get Started</a>
          </div>
          
          <div className="bg-card w-full h-full p-11 px-9 relative transition-colors duration-300">
            <div className="absolute top-[-1px] left-1/2 -translate-x-1/2 bg-amber text-black font-barlow-condensed text-[10px] font-bold tracking-[3px] py-1 px-4 whitespace-nowrap">MOST POPULAR</div>
            <div className="font-barlow-condensed text-xs font-bold tracking-[3px] uppercase text-muted mb-5">Growth</div>
            <div className="font-bebas text-6xl text-white leading-none mb-1">
              <sup className="text-[28px] align-top mt-3 inline-block text-amber">$</sup>2,500
            </div>
            <div className="text-[13px] text-muted mb-8 font-barlow-condensed tracking-[1px]">/ month</div>
            <ul className="list-none flex flex-col gap-3 mb-9">
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> 2 platforms (Meta + TikTok)</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Up to 20 ad creatives/month</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> UGC content production</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Full campaign management</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Bi-weekly strategy calls</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Priority support</li>
            </ul>
            <a href="#contact" className="btn-primary w-full text-center">Most Popular</a>
          </div>
          
          <div className="bg-dark p-11 px-9 relative transition-colors duration-300 hover:bg-card">
            <div className="font-barlow-condensed text-xs font-bold tracking-[3px] uppercase text-muted mb-5">Scale</div>
            <div className="font-bebas text-6xl text-white leading-none mb-1">
              <sup className="text-[28px] align-top mt-3 inline-block text-amber">$</sup>4,500
            </div>
            <div className="text-[13px] text-muted mb-8 font-barlow-condensed tracking-[1px]">/ month</div>
            <ul className="list-none flex flex-col gap-3 mb-9">
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> All platforms</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Unlimited creatives</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Full UGC production pipeline</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Dedicated account manager</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Weekly strategy sessions</li>
              <li className="text-[13px] text-white/65 flex gap-2.5 items-center leading-[1.5]"><span className="text-amber font-bold shrink-0">✓</span> Performance-based bonuses</li>
            </ul>
            <a href="#contact" className="btn-ghost">Let's Talk</a>
          </div>
          
        </div>
      </Reveal>
    </section>
  );
};

export default Pricing;
