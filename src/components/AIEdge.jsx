import React from 'react';
import Reveal from './Reveal';

const AIEdge = () => {
  return (
    <section className="relative overflow-hidden py-[100px] px-12 max-[900px]:py-[72px] max-[900px]:px-6">
      <div className="absolute top-1/2 right-[-40px] -translate-y-1/2 font-bebas text-[400px] text-amber/5 leading-none pointer-events-none tracking-[-20px] max-[900px]:hidden">
        AI
      </div>
      
      <Reveal>
        <div className="grid grid-cols-2 gap-20 items-center mt-16 max-[900px]:grid-cols-1 max-[900px]:gap-10">
          <div>
            <div className="section-tag">Our Edge</div>
            <h2 className="text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[1px] mb-5">
              WHY AI<br />CHANGES<br />EVERYTHING
            </h2>
            <p className="section-sub">We're not a traditional agency. We're a lean, AI-powered operation that delivers more output at lower cost — and passes those savings on to you.</p>
          </div>
          
          <div className="flex flex-col gap-6 relative z-10">
            <div className="flex gap-5 p-6 bg-card border border-border border-l-4 border-l-amber transition-transform duration-200 hover:translate-x-1.5">
              <div className="text-2xl shrink-0">⚡</div>
              <div>
                <h4 className="font-barlow-condensed text-base font-bold tracking-[1px] uppercase mb-1.5 text-white">10X Creative Velocity</h4>
                <p className="text-[13px] text-muted leading-[1.6]">We produce more ad variations faster than any traditional team, giving you more data and more winning creatives.</p>
              </div>
            </div>
            
            <div className="flex gap-5 p-6 bg-card border border-border border-l-4 border-l-amber transition-transform duration-200 hover:translate-x-1.5">
              <div className="text-2xl shrink-0">💰</div>
              <div>
                <h4 className="font-barlow-condensed text-base font-bold tracking-[1px] uppercase mb-1.5 text-white">Lower Cost Structure</h4>
                <p className="text-[13px] text-muted leading-[1.6]">AI tools replace expensive production crews. You get premium output without the premium price tag.</p>
              </div>
            </div>
            
            <div className="flex gap-5 p-6 bg-card border border-border border-l-4 border-l-amber transition-transform duration-200 hover:translate-x-1.5">
              <div className="text-2xl shrink-0">🎯</div>
              <div>
                <h4 className="font-barlow-condensed text-base font-bold tracking-[1px] uppercase mb-1.5 text-white">Data-Driven Decisions</h4>
                <p className="text-[13px] text-muted leading-[1.6]">Every creative decision is backed by performance data. No gut feelings. No wasted budget.</p>
              </div>
            </div>
            
            <div className="flex gap-5 p-6 bg-card border border-border border-l-4 border-l-amber transition-transform duration-200 hover:translate-x-1.5">
              <div className="text-2xl shrink-0">🔄</div>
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
