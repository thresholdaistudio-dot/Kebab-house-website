
import React from 'react';
import { Bike, ExternalLink } from 'lucide-react';

const DeliverySection: React.FC = () => {
  return (
    <section id="delivery" className="py-24 bg-brand-surface relative overflow-hidden scroll-mt-24">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-orange to-brand-red opacity-50"></div>
      <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-brand-darker rounded-2xl mb-6 shadow-lg border border-gray-800">
            <Bike className="text-brand-orange" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-6">
            Nechte si dovézt <br />
            <span className="text-brand-orange">ten nejlepší kebab v Olomouci</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Nemáte cestu kolem? Nevadí. Objednejte si přes svou oblíbenou aplikaci a my se postaráme o zbytek. Klikněte níže pro objednání.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Wolt Button */}
          <a 
            href="https://wolt.com/cs/cze/olomouc/restaurant/kurdsk-kebab-olomouc?utm_source=googlemapreserved&utm_campaign=kurdsk-kebab-olomouc&utm_content=66c46d7e1b48145f19367e5d&rwg_token=ACgRB3eDtWunGhXmG9bueuXXbJJd5QM4G6aZTBGuQpowiyOAw7Lk7lalLYVbhsYtprZJtHQwi2qbUvmLsS871G0lkckclTyXSg%3D%3D" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative flex flex-col items-center justify-center py-12 px-6 rounded-3xl bg-[#009DE0] hover:bg-[#008ecb] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,157,224,0.3)]"
          >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <ExternalLink className="text-white/50" size={20} />
            </div>
            <h3 className="text-4xl font-black text-white tracking-tighter mb-2">Wolt</h3>
            <span className="text-white/90 font-medium">Objednat doručení</span>
          </a>

          {/* Foodora Button */}
          <a 
            href="https://www.foodora.cz/restaurant/dgfh/kurdsky-kebab-olomouc-dgfh?utm_campaign=google_reserve_place_order_action_CH-SEO_" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative flex flex-col items-center justify-center py-12 px-6 rounded-3xl bg-[#D70F64] hover:bg-[#b80d56] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(215,15,100,0.3)]"
          >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <ExternalLink className="text-white/50" size={20} />
            </div>
            <h3 className="text-4xl font-black text-white tracking-tighter mb-2">Foodora</h3>
            <span className="text-white/90 font-medium">Objednat doručení</span>
          </a>

          {/* Bolt Food Button */}
          <a 
            href="https://food.bolt.eu/en/432-olomouc/p/108970-kurdsky-kebab-olomouc/?utm_source=google_integration" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative flex flex-col items-center justify-center py-12 px-6 rounded-3xl bg-[#34D186] hover:bg-[#2db674] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(52,209,134,0.3)]"
          >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <ExternalLink className="text-white/50" size={20} />
            </div>
            <h3 className="text-4xl font-black text-white tracking-tighter mb-2">Bolt Food</h3>
            <span className="text-white/90 font-medium">Objednat doručení</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default DeliverySection;
