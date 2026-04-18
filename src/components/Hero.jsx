import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen grid grid-cols-2 items-center pt-[140px] px-12 pb-20 relative overflow-hidden max-[900px]:grid-cols-1 max-[900px]:px-6 max-[900px]:pt-[120px] max-[900px]:pb-[60px]">
      <div className="absolute top-[-100px] right-[-200px] w-[700px] h-[700px] hero-radial-bg pointer-events-none"></div>
      <div className="absolute inset-0 hero-grid-pattern"></div>
      
      <div className="hero-left relative z-10">
        <div className="font-barlow-condensed text-xs font-semibold tracking-[4px] uppercase text-amber mb-6 flex items-center gap-2.5">
          <span className="inline-block w-8 h-[1px] bg-amber"></span>
          AI-Powered Growth Agency
        </div>
        <h1 className="text-[clamp(64px,7vw,110px)] leading-[0.92] tracking-[2px] text-white mb-8">
          <span className="block">More Sales.</span>
          <span className="block text-amber">Less Spend.</span>
          <span className="block text-outline">Real Results.</span>
        </h1>
        <p className="text-[17px] leading-[1.7] text-white/60 max-w-[440px] mb-11 font-light">
          We help manufacturers and e-commerce brands dominate social media with AI-powered ads and authentic UGC content — at a fraction of traditional agency costs.
        </p>
        <div className="flex gap-4 flex-wrap">
          <a href="#contact" className="btn-primary">Book Free Strategy Call</a>
          <a href="#services" className="btn-ghost">See How It Works</a>
        </div>
      </div>
      
      <div className="flex flex-col items-end gap-5 relative z-10 max-[900px]:hidden">
        <div className="bg-card border border-border p-6 px-8 w-[260px] relative overflow-hidden animate-float-in">
          <div className="absolute top-0 left-0 w-[3px] h-full bg-amber"></div>
          <div className="font-bebas text-[52px] text-amber leading-none mb-1">3X</div>
          <div className="text-xs tracking-[1.5px] uppercase text-muted font-barlow-condensed">Average ROAS Improvement</div>
        </div>
        <div className="bg-card border border-border p-6 px-8 w-[260px] relative overflow-hidden animate-float-in mr-[60px]" style={{ animationDelay: '0.15s' }}>
          <div className="absolute top-0 left-0 w-[3px] h-full bg-amber"></div>
          <div className="font-bebas text-[52px] text-amber leading-none mb-1">40%</div>
          <div className="text-xs tracking-[1.5px] uppercase text-muted font-barlow-condensed">Reduction in Ad Spend Waste</div>
        </div>
        <div className="bg-card border border-border p-6 px-8 w-[260px] relative overflow-hidden animate-float-in" style={{ animationDelay: '0.3s' }}>
          <div className="absolute top-0 left-0 w-[3px] h-full bg-amber"></div>
          <div className="font-bebas text-[52px] text-amber leading-none mb-1">10X</div>
          <div className="text-xs tracking-[1.5px] uppercase text-muted font-barlow-condensed">More Creative Output vs Agencies</div>
        </div>
        <div className="bg-card border border-border p-6 px-8 w-[260px] relative overflow-hidden animate-float-in mr-[40px]" style={{ animationDelay: '0.45s' }}>
          <div className="absolute top-0 left-0 w-[3px] h-full bg-amber"></div>
          <div className="font-bebas text-[52px] text-amber leading-none mb-1">72HR</div>
          <div className="text-xs tracking-[1.5px] uppercase text-muted font-barlow-condensed">Average Campaign Launch Time</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
