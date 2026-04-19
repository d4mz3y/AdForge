import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-border p-12 flex justify-between items-center flex-wrap gap-6 max-[900px]:flex-col max-[900px]:text-center max-[900px]:p-[36px_24px]">
      <div className="font-bebas text-[22px] tracking-[3px] text-white">
        AdVanta <span className="text-amber">AI</span>
      </div>
      <p className="text-xs text-muted tracking-[1px] m-0">
        © {new Date().getFullYear()} AdVanta AI. AI-Powered Growth for Manufacturers & Brands.
      </p>
      <ul className="flex gap-8 list-none m-0 p-0 max-[900px]:flex-wrap max-[900px]:justify-center">
        <li>
          <a href="#services" className="font-barlow-condensed text-xs tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-amber">Services</a>
        </li>
        <li>
          <a href="#pricing" className="font-barlow-condensed text-xs tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-amber">Pricing</a>
        </li>
        <li>
          <a href="#contact" className="font-barlow-condensed text-xs tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-amber">Contact</a>
        </li>
      </ul>
    </footer>
  );
};

export default Footer;
