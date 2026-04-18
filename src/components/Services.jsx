import React from 'react';
import Reveal from './Reveal';

const Services = () => {
  return (
    <section id="services" className="py-[100px] px-12 max-[900px]:py-[72px] max-[900px]:px-6">
      <Reveal>
        <div className="flex justify-between items-end mb-14 flex-wrap gap-8">
          <div>
            <div className="section-tag">What We Do</div>
            <h2 className="text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[1px] mb-5">
              FULL-STACK<br />GROWTH SERVICES
            </h2>
          </div>
          <p className="section-sub mb-5">Everything you need to acquire customers, cut costs, and scale — under one roof.</p>
        </div>
        
        <div className="grid grid-cols-3 gap-0.5 bg-border max-[900px]:grid-cols-1">
          <div className="bg-dark p-11 relative overflow-hidden transition-colors duration-300 hover:bg-card group cursor-default">
            <div className="font-bebas text-6xl text-white/5 leading-none mb-6 transition-colors duration-300 group-hover:text-amber">01</div>
            <div className="text-[28px] mb-4">📱</div>
            <h3 className="font-barlow-condensed text-xl font-bold tracking-[1px] uppercase mb-3 text-white">Social Media Ad Management</h3>
            <p className="text-sm leading-[1.7] text-white/50">Data-driven campaign management across Meta, TikTok, and Instagram. We build, test, and optimize your ads for maximum return on every dollar spent.</p>
            <span className="inline-block mt-5 font-barlow-condensed text-[11px] tracking-[2px] uppercase text-amber border border-amber/30 py-1 px-2.5">Meta · TikTok · Instagram</span>
          </div>
          
          <div className="bg-dark p-11 relative overflow-hidden transition-colors duration-300 hover:bg-card group cursor-default">
            <div className="font-bebas text-6xl text-white/5 leading-none mb-6 transition-colors duration-300 group-hover:text-amber">02</div>
            <div className="text-[28px] mb-4">🎬</div>
            <h3 className="font-barlow-condensed text-xl font-bold tracking-[1px] uppercase mb-3 text-white">UGC Ad Creation</h3>
            <p className="text-sm leading-[1.7] text-white/50">Authentic user-generated content that converts — produced with AI tools and real creator direction. Lower CPMs, higher trust, faster testing at scale.</p>
            <span className="inline-block mt-5 font-barlow-condensed text-[11px] tracking-[2px] uppercase text-amber border border-amber/30 py-1 px-2.5">AI-Powered · High Volume</span>
          </div>
          
          <div className="bg-dark p-11 relative overflow-hidden transition-colors duration-300 hover:bg-card group cursor-default">
            <div className="font-bebas text-6xl text-white/5 leading-none mb-6 transition-colors duration-300 group-hover:text-amber">03</div>
            <div className="text-[28px] mb-4">🏭</div>
            <h3 className="font-barlow-condensed text-xl font-bold tracking-[1px] uppercase mb-3 text-white">Manufacturer Digital Launch</h3>
            <p className="text-sm leading-[1.7] text-white/50">We build social ad strategies from scratch for manufacturers — reaching end consumers directly, supporting retail partners, and generating wholesale leads.</p>
            <span className="inline-block mt-5 font-barlow-condensed text-[11px] tracking-[2px] uppercase text-amber border border-amber/30 py-1 px-2.5">B2B · DTC · Wholesale</span>
          </div>
          
          <div className="bg-dark p-11 relative overflow-hidden transition-colors duration-300 hover:bg-card group cursor-default">
            <div className="font-bebas text-6xl text-white/5 leading-none mb-6 transition-colors duration-300 group-hover:text-amber">04</div>
            <div className="text-[28px] mb-4">🤖</div>
            <h3 className="font-barlow-condensed text-xl font-bold tracking-[1px] uppercase mb-3 text-white">AI Creative Production</h3>
            <p className="text-sm leading-[1.7] text-white/50">Rapid-fire creative output using the latest AI video and image tools. Product demos, lifestyle content, and ad variations — produced in days, not weeks.</p>
            <span className="inline-block mt-5 font-barlow-condensed text-[11px] tracking-[2px] uppercase text-amber border border-amber/30 py-1 px-2.5">Runway · Kling · Midjourney</span>
          </div>
          
          <div className="bg-dark p-11 relative overflow-hidden transition-colors duration-300 hover:bg-card group cursor-default">
            <div className="font-bebas text-6xl text-white/5 leading-none mb-6 transition-colors duration-300 group-hover:text-amber">05</div>
            <div className="text-[28px] mb-4">📊</div>
            <h3 className="font-barlow-condensed text-xl font-bold tracking-[1px] uppercase mb-3 text-white">Ad Cost Reduction Strategy</h3>
            <p className="text-sm leading-[1.7] text-white/50">Audit your current ad account, identify waste, restructure campaigns, and implement creative testing frameworks that drive down your cost per acquisition.</p>
            <span className="inline-block mt-5 font-barlow-condensed text-[11px] tracking-[2px] uppercase text-amber border border-amber/30 py-1 px-2.5">CPA · ROAS · CPM Optimization</span>
          </div>
          
          <div className="bg-dark p-11 relative overflow-hidden transition-colors duration-300 hover:bg-card group cursor-default">
            <div className="font-bebas text-6xl text-white/5 leading-none mb-6 transition-colors duration-300 group-hover:text-amber">06</div>
            <div className="text-[28px] mb-4">⚡</div>
            <h3 className="font-barlow-condensed text-xl font-bold tracking-[1px] uppercase mb-3 text-white">Growth Consulting</h3>
            <p className="text-sm leading-[1.7] text-white/50">Strategic advisory for brands who want to understand their numbers, build sustainable ad systems, and scale without burning budget on guesswork.</p>
            <span className="inline-block mt-5 font-barlow-condensed text-[11px] tracking-[2px] uppercase text-amber border border-amber/30 py-1 px-2.5">Strategy · Reporting · Scaling</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Services;
