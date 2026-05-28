import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-2 group">
          <div className="relative w-8 h-8 flex items-center justify-center bg-white text-black font-extrabold text-lg rounded-sm tracking-tighter transition-all duration-300 group-hover:scale-105 shadow-neopop-green">
            C
          </div>
          <span className="font-extrabold text-2xl tracking-widest text-white font-outfit ml-1">
            CRED
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wider font-inter">
          <a href="#trust" className="text-gray-400 hover:text-white transition-colors duration-200 uppercase">
            Exclusivity
          </a>
          <a href="#features" className="text-gray-400 hover:text-white transition-colors duration-200 uppercase">
            Features
          </a>
          <a href="#neopop" className="text-gray-400 hover:text-white transition-colors duration-200 uppercase">
            NeoPOP Design
          </a>
          <a href="#security" className="text-gray-400 hover:text-white transition-colors duration-200 uppercase">
            Security
          </a>
          <a href="#ratings" className="text-gray-400 hover:text-white transition-colors duration-200 uppercase">
            Club Stats
          </a>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a 
            href="#neopop" 
            className="neopop-btn-white px-5 py-2.5 text-xs font-extrabold tracking-widest uppercase flex items-center gap-1.5"
          >
            Join Club <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          className="md:hidden text-white hover:text-cred-green transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black border-b border-cred-border p-6 flex flex-col space-y-6 md:hidden animate-fadeIn">
          <a 
            href="#trust" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-gray-300 hover:text-white text-lg font-semibold tracking-wide uppercase"
          >
            Exclusivity
          </a>
          <a 
            href="#features" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-gray-300 hover:text-white text-lg font-semibold tracking-wide uppercase"
          >
            Features
          </a>
          <a 
            href="#neopop" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-gray-300 hover:text-white text-lg font-semibold tracking-wide uppercase"
          >
            NeoPOP Design
          </a>
          <a 
            href="#security" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-gray-300 hover:text-white text-lg font-semibold tracking-wide uppercase"
          >
            Security
          </a>
          <a 
            href="#ratings" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-gray-300 hover:text-white text-lg font-semibold tracking-wide uppercase"
          >
            Club Stats
          </a>
          <a 
            href="#neopop" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="neopop-btn-white w-full py-3.5 text-center text-xs font-extrabold tracking-widest uppercase flex justify-center items-center gap-2"
          >
            Join Club <ArrowUpRight size={14} />
          </a>
        </div>
      )}
    </nav>
  );
}
