import React from 'react';

const CTA = () => {
  return (
    <section id="contact" className="bg-amber py-[100px] px-12 text-center relative overflow-hidden max-[900px]:py-[72px] max-[900px]:px-6">
      <div className="absolute inset-0 cta-grid-pattern"></div>
      <div className="relative z-10">
        <h2 className="font-bebas text-[clamp(52px,7vw,100px)] text-black leading-[0.9] mb-6">
          READY TO STOP<br />LEAVING MONEY<br />ON THE TABLE?
        </h2>
        <p className="text-lg text-black/65 max-w-[520px] mx-auto mb-11 leading-[1.6] font-medium">
          Book a free 30-minute strategy call. We'll audit your current situation and show you exactly where the opportunity is — no obligation.
        </p>
        <a href="mailto:hello@advantaai.com" className="btn-dark">Book Your Free Strategy Call →</a>
      </div>
    </section>
  );
};

export default CTA;
