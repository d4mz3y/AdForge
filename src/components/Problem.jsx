import React from 'react';
import Reveal from './Reveal';

const Problem = () => {
  return (
    <section id="problem" className="bg-dark border-y border-border py-[100px] px-12 max-[900px]:py-[72px] max-[900px]:px-6">
      <Reveal>
        <div className="section-tag">The Problem</div>
        <h2 className="text-[clamp(42px,5vw,72px)] leading-[0.95] tracking-[1px] mb-5">
          YOUR COMPETITORS ARE<br />OUTSPENDING YOU.
        </h2>
        <div className="grid grid-cols-2 gap-20 items-center mt-16 max-[900px]:grid-cols-1 max-[900px]:gap-10">
          <ul className="list-none flex flex-col gap-5">
            <li className="flex gap-4 items-start p-5 bg-red-accent/5 border border-red-accent/15 border-l-4 border-l-red-accent">
              <span className="text-red-accent text-lg shrink-0 mt-0.5">✗</span>
              <span className="text-[15px] leading-[1.6] text-white/70">
                <strong className="text-white font-semibold">Ad costs keep rising</strong> — CPMs on Meta and TikTok have increased dramatically, and most brands have no plan to fight back.
              </span>
            </li>
            <li className="flex gap-4 items-start p-5 bg-red-accent/5 border border-red-accent/15 border-l-4 border-l-red-accent">
              <span className="text-red-accent text-lg shrink-0 mt-0.5">✗</span>
              <span className="text-[15px] leading-[1.6] text-white/70">
                <strong className="text-white font-semibold">Creatives burn out fast</strong> — the same ad shown too many times kills performance, but producing fresh content is expensive and slow.
              </span>
            </li>
            <li className="flex gap-4 items-start p-5 bg-red-accent/5 border border-red-accent/15 border-l-4 border-l-red-accent">
              <span className="text-red-accent text-lg shrink-0 mt-0.5">✗</span>
              <span className="text-[15px] leading-[1.6] text-white/70">
                <strong className="text-white font-semibold">Manufacturers are invisible online</strong> — great products with no digital presence, losing customers to brands that market better.
              </span>
            </li>
            <li className="flex gap-4 items-start p-5 bg-red-accent/5 border border-red-accent/15 border-l-4 border-l-red-accent">
              <span className="text-red-accent text-lg shrink-0 mt-0.5">✗</span>
              <span className="text-[15px] leading-[1.6] text-white/70">
                <strong className="text-white font-semibold">Traditional agencies overcharge and underdeliver</strong> — bloated retainers with generic strategies that don't move the needle.
              </span>
            </li>
          </ul>
          <div className="bg-card border border-border p-12 relative">
            <div className="absolute top-[-1px] right-8 bg-amber text-black font-barlow-condensed text-[10px] font-bold tracking-[3px] py-1 px-3">SOLUTION</div>
            <h3 className="font-bebas text-4xl mb-5 leading-none">There's a smarter way to grow.</h3>
            <p className="text-[15px] leading-[1.8] text-white/65 mb-7">We combine AI-powered creative production with proven social ad strategy to give you the output of a full agency team — at a price that actually makes sense for your business.</p>
            <p className="text-[15px] leading-[1.8] text-white/65 mb-7">More creative testing. Lower CPAs. Authentic content that converts. All without the overhead.</p>
            <a href="#contact" className="btn-primary">Start Today →</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Problem;
