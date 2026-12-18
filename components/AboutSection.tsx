
import React from 'react';
import { Utensils, ShoppingBag, Bike } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-brand-darker border-y border-gray-900 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <div>
              <h2 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-2">O nás</h2>
              <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6">
                Více než jen <br /> rychlé občerstvení.
              </h3>
              <div className="h-1 w-20 bg-brand-red rounded-full"></div>
            </div>
            
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Kebab House je kebab na Jeremenkově, kousek od hlavního nádraží v Olomouci. Děláme kebab v chlebu, dürüm, kebab talíř, burgery i boxy.
              </p>
              <p>
                Najíst se můžete přímo u nás, vzít si jídlo s sebou, nebo si ho objednat domů přes Wolt, Foodoru nebo Bolt Food.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="flex flex-col items-center p-4 bg-brand-surface rounded-2xl border border-gray-800 text-center">
                <Utensils className="text-green-500 mb-2" />
                <span className="text-xs font-bold text-gray-300">Jídlo<br/>na místě</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-brand-surface rounded-2xl border border-gray-800 text-center">
                <ShoppingBag className="text-brand-orange mb-2" />
                <span className="text-xs font-bold text-gray-300">Jídlo<br/>s sebou</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-brand-surface rounded-2xl border border-gray-800 text-center">
                <Bike className="text-brand-red mb-2" />
                <span className="text-xs font-bold text-gray-300">Rozvoz<br/>domů</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop" 
                alt="Restaurace interiér" 
                referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                className="rounded-3xl object-cover h-64 md:h-80 w-full transform translate-y-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=600&auto=format&fit=crop" 
                alt="Příprava jídla" 
                referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                className="rounded-3xl object-cover h-64 md:h-80 w-full"
              />
            </div>
            {/* Decorative dot grid */}
            <div className="absolute -z-10 -bottom-8 -left-8 w-32 h-32 flex flex-wrap gap-2 opacity-20">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-brand-orange"></div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
