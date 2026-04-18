import React from 'react';
import Reveal from './Reveal';

const WhoWeServe = () => {
  return (
    <section id="who" className="py-[100px] px-12 max-[900px]:py-[72px] max-[900px]:px-6">
      <Reveal>
        <div className="section-tag">Who We Serve</div>
        <h2 className="text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[1px] mb-5">
          BUILT FOR TWO<br />TYPES OF BUSINESS
        </h2>
        <div className="grid grid-cols-2 gap-6 mt-[60px] max-[900px]:grid-cols-1 max-[900px]:gap-10">
          
          <div className="bg-card border border-border p-12 relative overflow-hidden transition-colors duration-300 hover:border-amber group">
            <div className="absolute bottom-0 right-0 w-[120px] h-[120px] serve-radial-bg"></div>
            <div className="text-[40px] mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">🏭</div>
            <h3 className="font-bebas text-[32px] tracking-[1px] mb-3">Manufacturers</h3>
            <p className="text-sm text-white/55 leading-[1.7] mb-6">
              You make great products but the digital world feels foreign. We bridge that gap — building your brand online, reaching consumers directly, and supporting your retail partners.
            </p>
            <ul className="list-none flex flex-col gap-2.5">
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> Home & Kitchen product manufacturers</li>
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> Health, wellness & supplement brands</li>
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> Outdoor, tools & hardware companies</li>
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> Consumer goods at any scale</li>
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> B2B manufacturers wanting DTC reach</li>
            </ul>
          </div>
          
          <div className="bg-card border border-border p-12 relative overflow-hidden transition-colors duration-300 hover:border-amber group">
            <div className="absolute bottom-0 right-0 w-[120px] h-[120px] serve-radial-bg"></div>
            <div className="text-[40px] mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">🛒</div>
            <h3 className="font-bebas text-[32px] tracking-[1px] mb-3">E-Commerce Brands</h3>
            <p className="text-sm text-white/55 leading-[1.7] mb-6">
              You're already selling online but your ads are eating into margins. We take over creative production and campaign management so you can focus on your product and operations.
            </p>
            <ul className="list-none flex flex-col gap-2.5">
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> DTC brands on Shopify or Amazon</li>
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> Brands spending $3K–$100K/month on ads</li>
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> Brands with stale creatives and declining ROAS</li>
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> Scaling brands needing more content volume</li>
              <li className="text-[13px] text-white/70 flex gap-2.5 items-center"><span className="text-amber shrink-0">→</span> Founders who don't want to manage ads themselves</li>
            </ul>
          </div>
          
        </div>
      </Reveal>
    </section>
  );
};

export default WhoWeServe;
