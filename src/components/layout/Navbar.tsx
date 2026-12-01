import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield, ArrowUpRight, FileText, QrCode } from 'lucide-react';
import { RollText } from '../ui/RollText';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'OVERVIEW', path: '/' },
    { label: 'SCHEDULE', path: '/schedule' },
    { label: 'REGULATIONS', path: '/regulations' },
    { label: 'LEADERSHIP', path: '/leadership' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (path.startsWith('/#')) {
      const hash = path.substring(2);
      if (location.pathname === '/') {
        e.preventDefault();
        const el = document.getElementById(hash);
        if (el) {
          if ((window as any).lenis) {
            (window as any).lenis.scrollTo(el, { offset: -70 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    }
  };

  const isActive = (path: string) => {
    if (path.startsWith('/#')) return false;
    return location.pathname === path;
  };

  return (
    <header className={`fixed top-0 left-0 right-0 w-full max-w-full z-50 transition-all duration-300 px-4 sm:px-8 ${scrolled ? 'bg-[#F6F7F9]/85 backdrop-blur-md py-3 border-b border-slate-200' : 'pt-5 pb-3'
      }`}>
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between">

        {/* Left: Main YUNIFEST Brand Wordmark */}
        <Link to="/" className="flex items-center group focus:outline-none shrink-0">
          <img
            src="/Yunifest.png"
            alt="YUNIFEST 2026 Edition"
            className="h-9 sm:h-11 lg:h-12 w-auto object-contain object-left select-none group-hover:scale-[1.03] transition-transform duration-300"
          />
        </Link>

        {/* Center: Floating Crisp Minimalist Pill Menu */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8 bg-white/90 backdrop-blur-md px-5 sm:px-6 xl:px-8 py-2.5 sm:py-3 rounded-full border-[1.5px] border-slate-900 shadow-sm shrink-0">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={(e) => handleNavClick(e, link.path)}
              className={`font-display text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${isActive(link.path)
                ? 'text-[#2B59FF]'
                : 'text-slate-700 hover:text-slate-950'
                }`}
            >
              <RollText text={link.label} highlightColor="text-[#2B59FF]" />
            </Link>
          ))}
        </nav>

        {/* Right: Solid Action Buttons - MY PASS alongside REGISTER NOW */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          <Link
            to="/my-pass"
            className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full font-display text-xs font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-sm group border-[1.5px] border-slate-900 ${
              isActive('/my-pass')
                ? 'bg-[#2B59FF] text-white shadow-solid-pop'
                : 'bg-white hover:bg-[#2B59FF] text-slate-950 hover:text-white'
            }`}
          >
            <QrCode className={`w-3.5 h-3.5 transition-colors ${
              isActive('/my-pass') ? 'text-white' : 'text-[#0A367B] group-hover:text-white'
            }`} />
            <RollText text="MY PASS" highlightColor="text-white" />
            <span className={`w-2 h-2 rounded-full transition-all group-hover:scale-125 ${
              isActive('/my-pass') ? 'bg-[#FEF08A]' : 'bg-[#2B59FF] group-hover:bg-[#FEF08A]'
            }`} />
          </Link>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-slate-950 hover:bg-[#2B59FF] text-white px-5 sm:px-6 py-2.5 rounded-full font-display text-xs font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-sm group border-[1.5px] border-slate-900"
          >
            <RollText text="REGISTER NOW" highlightColor="text-white" />
            <span className="w-2 h-2 rounded-full bg-[#FEF08A] group-hover:scale-125 transition-transform" />
          </Link>
        </div>

        {/* Mobile / Tablet Toggle (< 1024px): 3-Bars Menu Button Only */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2.5 rounded-2xl bg-white border-[1.5px] border-slate-900 text-slate-900 shadow-sm hover:bg-slate-50 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer (Inside the 3 Bars Menu) */}
      {isOpen && (
        <div className="lg:hidden mt-3 max-w-7xl mx-auto bg-white rounded-3xl border-[1.5px] border-slate-900 shadow-solid-pop p-6 space-y-5 animate-fadeIn">
          {/* Navigation Links */}
          <div className="flex flex-col space-y-2 font-display font-bold text-sm uppercase tracking-wider">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={(e) => {
                  handleNavClick(e, link.path);
                  setIsOpen(false);
                }}
                className={`py-2.5 px-3.5 rounded-xl transition-colors whitespace-nowrap ${isActive(link.path)
                  ? 'bg-[#2B59FF]/10 text-[#2B59FF]'
                  : 'text-slate-800 hover:bg-slate-100'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Action Buttons Set Inside the 3 Bars: MY PASS + REGISTER NOW */}
          <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
            <Link
              to="/my-pass"
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between py-3 px-4 rounded-2xl border-[1.5px] border-slate-900 font-display font-bold text-xs uppercase tracking-wider transition-all shadow-sm ${
                isActive('/my-pass')
                  ? 'bg-[#2B59FF] text-white shadow-solid-pop'
                  : 'bg-white hover:bg-slate-50 text-slate-950'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <QrCode className="w-4 h-4 text-[#0A367B]" />
                <span>MY PASS</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#2B59FF]" />
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </Link>

            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="btn-voltage w-full text-center py-3.5 text-xs justify-center shadow-solid-pop font-display font-bold uppercase tracking-wider"
            >
              <span>REGISTER NOW</span>
              <span className="w-2 h-2 rounded-full bg-[#FEF08A] ml-1" />
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
