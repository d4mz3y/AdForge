import React from 'react';

const Ticker = () => {
  const items = [
    "Meta Ads", "TikTok Ads", "UGC Content", "AI Creative Production", 
    "Instagram Ads", "Manufacturer Marketing", "E-Commerce Growth", "Cost Reduction"
  ];
  
  return (
    <div className="bg-amber py-3.5 overflow-hidden whitespace-nowrap">
      <div className="inline-flex animate-ticker gap-0">
        {[...items, ...items].map((item, index) => (
          <span key={index} className="font-bebas text-base tracking-[3px] text-black px-10 flex items-center gap-5">
            <span className="w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
