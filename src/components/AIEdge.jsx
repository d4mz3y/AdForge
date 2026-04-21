import React from 'react';
import Reveal from './Reveal';
import iconLightning from '../assets/images/icon_lightning_1776694031688.png';
import iconMoney from '../assets/images/icon_money_1776694052161.png';
import iconTarget from '../assets/images/icon_target_1776694241573.png';
import iconRefresh from '../assets/images/icon_refresh_1776694667923.png';

const AIEdge = () => {
  return (
    <section className="relative overflow-hidden py-[72px] px-6 md:py-[100px] md:px-12">
      <div className="hidden md:block absolute top-1/2 right-[-40px] -translate-y-1/2 font-bebas text-[400px] text-amber/5 leading-none pointer-events-none tracking-[-20px]">
        AI
      </div>
      
      <Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center mt-16">
          <div>
            <div className="section-tag">Our Edge</div>
            <h2 className="text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[1px] mb-5">
              WHY AI<br />CHANGES<br />EVERYTHING
            </h2>
            <p className="section-sub">We're not a traditional agency. We're a lean, AI-powered operation that delivers more output at lower cost — and passes those savings on to you.</p>
          </div>
          
          <div className="flex flex-col gap-6 relative z-10">
            <div className="flex gap-5 p-6 bg-card border border-border border-l-4 border-l-amber transition-transform duration-200 hover:translate-x-1.5">
              <img src={iconLightning} alt="Lightning" className="w-[32px] h-[32px] object-contain shrink-0" />
              <div>
                <h4 className="font-barlow-condensed text-base font-bold tracking-[1px] uppercase mb-1.5 text-white">10X Creative Velocity</h4>
                <p className="text-[13px] text-muted leading-[1.6]">We produce more ad variations faster than any traditional team, giving you more data and more winning creatives.</p>
              </div>
            </div>
            
            <div className="flex gap-5 p-6 bg-card border border-border border-l-4 border-l-amber transition-transform duration-200 hover:translate-x-1.5">
              <img src={iconMoney} alt="Money" className="w-[32px] h-[32px] object-contain shrink-0" />
              <div>
                <h4 className="font-barlow-condensed text-base font-bold tracking-[1px] uppercase mb-1.5 text-white">Lower Cost Structure</h4>
                <p className="text-[13px] text-muted leading-[1.6]">AI tools replace expensive production crews. You get premium output without the premium price tag.</p>
              </div>
            </div>
            
            <div className="flex gap-5 p-6 bg-card border border-border border-l-4 border-l-amber transition-transform duration-200 hover:translate-x-1.5">
              <img src={iconTarget} alt="Target" className="w-[32px] h-[32px] object-contain shrink-0" />
              <div>
                <h4 className="font-barlow-condensed text-base font-bold tracking-[1px] uppercase mb-1.5 text-white">Data-Driven Decisions</h4>
                <p className="text-[13px] text-muted leading-[1.6]">Every creative decision is backed by performance data. No gut feelings. No wasted budget.</p>
              </div>
            </div>
            
            <div className="flex gap-5 p-6 bg-card border border-border border-l-4 border-l-amber transition-transform duration-200 hover:translate-x-1.5">
              <img src={iconRefresh} alt="Refresh" className="w-[32px] h-[32px] object-contain shrink-0" />
              <div>
                <h4 className="font-barlow-condensed text-base font-bold tracking-[1px] uppercase mb-1.5 text-white">Always-Fresh Content</h4>
                <p className="text-[13px] text-muted leading-[1.6]">Ad fatigue is the #1 reason ROAS drops. We keep your creative library constantly refreshed so performance never stalls.</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default AIEdge;
