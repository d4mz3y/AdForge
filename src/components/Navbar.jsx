import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-12 py-5 bg-black/85 backdrop-blur-[12px] border-b transition-colors duration-200 ${
        scrolled ? 'border-amber/20' : 'border-border'
      } max-[900px]:px-6 max-[900px]:py-[18px]`}
    >
      <div className="font-bebas text-[26px] tracking-[3px] text-white">
        AdVanta <span className="text-amber">AI</span>
      </div>
      <ul className="flex gap-9 list-none max-[900px]:hidden items-center">
        <li>
          <a href="#services" className="font-barlow-condensed text-[13px] font-semibold tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-white">
            Services
          </a>
        </li>
        <li>
          <a href="#how" className="font-barlow-condensed text-[13px] font-semibold tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-white">
            Process
          </a>
        </li>
        <li>
          <a href="#who" className="font-barlow-condensed text-[13px] font-semibold tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-white">
            Who We Serve
          </a>
        </li>
        <li>
          <a href="#pricing" className="font-barlow-condensed text-[13px] font-semibold tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-white">
            Pricing
          </a>
        </li>
        <li>
          <a href="#contact" className="font-barlow-condensed text-[13px] font-bold tracking-[2px] uppercase no-underline transition-colors duration-200 bg-amber text-black px-[22px] py-2.5 hover:bg-amber-dim hover:text-black">
            Get Started
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
