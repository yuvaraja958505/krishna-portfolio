import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldCheck, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import cvFile from '../../assets/Prof_Dr_Krishnan_Sampath_CV.pdf';

export default function Navbar({ settings, profile }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'COACHING', path: '/coaching' },
    { label: 'CONSULTING', path: '/consulting' },
    { label: 'MENTORING', path: '/mentoring' },
    { label: 'INSIGHTS', path: '/insights' },
    { label: 'CONTACT', path: '/contact' }
  ];

  const logoText = settings?.logo_text || 'DR. KRISHNAN SAMPATH';

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8 pointer-events-none ${
        isScrolled 
          ? 'pt-3 sm:pt-4' 
          : 'pt-4 sm:pt-6'
      }`}
    >
      <div 
        className={`max-w-6xl mx-auto bg-white rounded-2xl sm:rounded-3xl border border-[#D8DCDF] px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between pointer-events-auto transition-all duration-300 ${
          isScrolled 
            ? 'shadow-lg shadow-[#292D39]/5 bg-white/95 backdrop-blur-md' 
            : 'shadow-sm'
        }`}
      >
        
        {/* Left: Monogram Badge + Bold Uppercase Name (Matching "GM DESIGN BY MATTHEW") */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#000000] text-white flex items-center justify-center font-black text-xs sm:text-sm tracking-wider shadow-sm group-hover:scale-105 transition-transform">
            KS
          </div>
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#000000] group-hover:text-[#292D39] transition-colors">
            {logoText}
          </span>
        </Link>

        {/* Center: Desktop Navigation Links Separated by Slashes (Matching "PRODUCT / RESOURCE / PRICE / ABOUT US") */}
        <nav className="hidden lg:flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#000000]">
          {navLinks.map((link, idx) => {
            const isAnchor = link.path.startsWith('#') || link.path.startsWith('/#');
            const isActive = !isAnchor && location.pathname === link.path;
            return (
              <React.Fragment key={link.label}>
                {idx > 0 && (
                  <span className="text-[#D8DCDF] font-light select-none px-1">/</span>
                )}
                {isAnchor ? (
                  <a
                    href={link.path}
                    className="hover:text-[#292D39] transition-colors py-1 px-1.5"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    to={link.path}
                    className={`py-1 px-1.5 transition-colors ${
                      isActive ? 'text-[#292D39] font-black' : 'hover:text-[#292D39]'
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Right Action Buttons (Matching "HIRE ME" Outline Button) */}
        <div className="hidden sm:flex items-center gap-2.5 sm:gap-3">
          <Link
            to="/contact"
            className="px-5 sm:px-6 py-2 rounded-full border border-[#000000] text-[#000000] hover:bg-[#000000] hover:text-white transition-all text-xs font-bold uppercase tracking-wider shadow-2xs hover:scale-105 active:scale-95"
          >
            HIRE ME
          </Link>

          <a
            href={cvFile}
            download="Prof_Dr_Krishnan_Sampath_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            title="Download Executive CV"
            className="p-2 text-[#55585C] hover:text-[#000000] hover:bg-[#F0F1F2] rounded-full transition-colors"
          >
            <Download className="w-4 h-4" />
          </a>

          <Link
            to="/admin/login"
            title="Admin Portal"
            className="p-2 text-[#55585C] hover:text-[#000000] hover:bg-[#F0F1F2] rounded-full transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center gap-1.5">
          <Link
            to="/contact"
            className="px-3.5 py-1.5 rounded-full border border-[#000000] text-[#000000] text-[11px] font-bold uppercase tracking-wider"
          >
            HIRE ME
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-[#000000] hover:bg-[#F0F1F2] rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-6xl mx-auto mt-2 bg-white rounded-2xl border border-[#D8DCDF] shadow-xl p-4 pointer-events-auto lg:hidden"
          >
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isAnchor = link.path.startsWith('#') || link.path.startsWith('/#');
                return isAnchor ? (
                  <a
                    key={link.label}
                    href={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#000000] hover:bg-[#F0F1F2]"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#000000] hover:bg-[#F0F1F2]"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-[#D8DCDF] flex flex-col gap-2">
              <a
                href={cvFile}
                download="Prof_Dr_Krishnan_Sampath_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-center text-xs font-bold uppercase tracking-wider text-[#000000] bg-[#F0F1F2] hover:bg-[#D8DCDF] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Executive CV</span>
              </a>
              <Link
                to="/admin/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2 text-xs text-[#55585C] hover:text-[#000000]"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Management</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
