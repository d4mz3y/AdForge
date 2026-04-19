import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 py-[18px] md:px-12 md:py-5 bg-black/85 backdrop-blur-[12px] border-b transition-colors duration-200 ${
        scrolled ? 'border-amber/20' : 'border-border'
      }`}
    >
      <div className="font-bebas text-[26px] tracking-[3px] text-white">
        AdVanta <span className="text-amber">AI</span>
      </div>
      
      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-9 list-none items-center">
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

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden text-white p-2"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"} />
        </svg>
      </button>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-[12px] border-b border-border p-6 flex flex-col gap-6 md:hidden">
          <a href="#services" onClick={closeMenu} className="font-barlow-condensed text-[15px] font-semibold tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-white">
            Services
          </a>
          <a href="#how" onClick={closeMenu} className="font-barlow-condensed text-[15px] font-semibold tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-white">
            Process
          </a>
          <a href="#who" onClick={closeMenu} className="font-barlow-condensed text-[15px] font-semibold tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-white">
            Who We Serve
          </a>
          <a href="#pricing" onClick={closeMenu} className="font-barlow-condensed text-[15px] font-semibold tracking-[2px] uppercase text-muted no-underline transition-colors duration-200 hover:text-white">
            Pricing
          </a>
          <a href="#contact" onClick={closeMenu} className="font-barlow-condensed text-[15px] font-bold tracking-[2px] uppercase no-underline transition-colors duration-200 bg-amber text-black px-[22px] py-3 text-center mt-2 hover:bg-amber-dim">
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
