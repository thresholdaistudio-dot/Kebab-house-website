
import React, { useEffect, useState } from 'react';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { useObsah } from '../contexts/ObsahContext';
import { dnesniDoba, souhrnDoby } from '../obsah';

const HeroSection: React.FC = () => {
  const obsah = useObsah();
  // Při prvním vykreslení (i při buildu) souhrn celého týdne, po načtení v prohlížeči dnešní doba.
  const [dnes, setDnes] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    setDnes(dnesniDoba(obsah.oteviraciDoba));
  }, [obsah.oteviraciDoba]);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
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
  };

  return (
    <section id="home" className="relative pt-24 pb-12 md:pt-48 md:pb-24 overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-brand-red/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 lg:order-1 space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-surface border border-gray-800 text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange mr-2 animate-pulse"></span>
              U hlavního nádraží
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-tight">
              Kebab, který má <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-red">
                šťávu a chuť.
              </span>
            </h1>
            
            <p className="text-gray-400 text-base md:text-xl max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Kebab, burgery a boxy kousek od hlavního nádraží v Olomouci. Přijďte se najíst, vezměte si jídlo s sebou, nebo si ho nechte dovézt.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
              <button 
                onClick={(e) => scrollToSection(e, 'delivery')}
                className="bg-brand-orange hover:bg-orange-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-xl font-bold text-base md:text-lg transition-all transform hover:translate-y-[-2px] shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
              >
                Objednat Online
                <ArrowRight size={20} />
              </button>
              <button 
                onClick={(e) => scrollToSection(e, 'menu')}
                className="bg-transparent border-2 border-gray-700 hover:border-gray-500 text-white px-6 py-3 md:px-8 md:py-4 rounded-xl font-bold text-base md:text-lg transition-colors flex items-center justify-center cursor-pointer"
              >
                Zobrazit Menu
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 pt-4 text-xs md:text-sm text-gray-500 font-medium justify-center lg:justify-start">
              <div className="flex items-center justify-center gap-2">
                <Clock className="text-brand-orange" size={16} />
                <span>{dnes === undefined ? souhrnDoby(obsah.oteviraciDoba) : dnes === null ? 'Dnes zavřeno' : `Otevřeno Dnes: ${dnes}`}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <MapPin className="text-brand-red" size={16} />
                <span>Jeremenkova, Olomouc</span>
              </div>
            </div>
          </div>

          <div className="hidden md:block order-1 lg:order-2 relative">
            <div className="relative z-10 animate-float">
              <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-gray-800 relative bg-brand-surface">
                <img 
                  src={obsah.heroFoto} 
                  alt="Dürüm kebab" 
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-darker/60 to-transparent pointer-events-none"></div>
              </div>

              <div className="absolute top-10 -left-6 bg-brand-surface border border-gray-700 p-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                <div className="bg-green-500/20 p-2 rounded-lg text-green-500">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold">Najdete nás</p>
                  <p className="text-white font-bold text-sm">U hlavního nádraží</p>
                </div>
              </div>

              <div className="absolute bottom-10 -right-6 bg-brand-surface border border-gray-700 p-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce-slow delay-700">
                <div className="bg-brand-orange/20 p-2 rounded-lg text-brand-orange">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold">Rozvoz</p>
                  <p className="text-white font-bold text-sm">Wolt · Foodora · Bolt</p>
                </div>
              </div>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-gray-800 rounded-full opacity-30 -z-10"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-gray-800/50 rounded-full opacity-30 -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
