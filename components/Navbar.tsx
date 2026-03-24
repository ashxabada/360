import React, { useState, useEffect } from 'react';

const navItems = [
  { label: 'მთავარი', href: '#hero' },
  { label: 'ჩვენს შესახებ', href: '#about' },
  { label: 'პროექტები', href: '#projects' },
  { label: 'სერვისები', href: '#services' },
  { label: 'კონტაქტი', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-blur bg-dark/90 border-b border-white/5 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" onClick={(e) => handleClick(e, '#hero')} className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-brand flex items-center justify-center text-white font-bold text-lg transition-transform duration-300 group-hover:scale-110">
            M
          </div>
          <span className="text-white font-bold text-lg tracking-[0.3em] uppercase">MARDIELI</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              className="text-sm text-muted hover:text-white transition-colors duration-300 relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="tel:+995555123456"
            className="px-5 py-2.5 bg-brand text-white text-sm font-medium rounded-full hover:bg-brand-light transition-all duration-300 orange-glow-hover"
          >
            დაგვიკავშირდით
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 py-4 bg-dark-100/95 nav-blur border-t border-white/5 flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              className="text-muted hover:text-white transition-colors duration-300 text-base py-1"
            >
              {item.label}
            </a>
          ))}
          <a href="tel:+995555123456" className="px-5 py-3 bg-brand text-white text-center font-medium rounded-full mt-2">
            დაგვიკავშირდით
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
