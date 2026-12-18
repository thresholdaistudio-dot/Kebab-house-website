
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const orderBtnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Výška navbaru
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Scroll na začátek stránky
    window.scrollTo({top: 0, behavior: 'smooth'});
    
    // Spustit animaci zatřesení (pro logo i tlačítko)
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
    }, 400);
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-darker/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center relative">
            <a 
              href="#" 
              onClick={handleLogoClick}
              className={`flex items-center gap-2 relative z-10 select-none group transition-all duration-300 ${
                isAnimating ? 'animate-shake scale-105' : 'hover:scale-105 active:scale-95'
              }`}
            >
              <span className="text-2xl font-heading font-extrabold text-white tracking-tighter">
                KEBAB<span className="text-brand-orange group-hover:text-orange-400 transition-colors">HOUSE</span>
              </span>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-gray-300 hover:text-brand-orange transition-colors text-sm font-medium font-alt uppercase tracking-wide cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <a 
              ref={orderBtnRef}
              href="#delivery"
              onClick={(e) => scrollToSection(e, '#delivery')}
              className={`bg-brand-orange hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-bold transition-all transform shadow-lg shadow-orange-500/20 flex items-center gap-2 text-sm cursor-pointer ${
                isAnimating ? 'animate-shake scale-105' : 'hover:scale-105'
              }`}
            >
              <ShoppingBag size={18} />
              Objednat Online
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Zavřít menu' : 'Otevřít menu'}
              aria-expanded={isOpen}
              className="text-gray-300 hover:text-white p-2 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-brand-darker border-t border-gray-800 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 visible max-h-screen' : 'opacity-0 invisible max-h-0 overflow-hidden'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 shadow-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="block px-3 py-4 text-lg font-medium text-gray-300 hover:text-brand-orange hover:bg-gray-800 rounded-md transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4">
            <button 
              onClick={(e) => scrollToSection(e as any, '#delivery')}
              className={`w-full bg-brand-orange text-white px-5 py-4 rounded-xl font-bold flex justify-center items-center gap-2 text-lg shadow-lg ${
                isAnimating ? 'animate-shake' : ''
              }`}
            >
              <ShoppingBag size={22} />
              Objednat Online
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
