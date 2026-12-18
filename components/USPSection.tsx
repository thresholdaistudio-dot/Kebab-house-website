
import React from 'react';
import { FEATURES } from '../constants';

const USPSection: React.FC = () => {
  return (
    <section className="py-12 md:py-24 bg-brand-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.id} className="group p-4 md:p-6 rounded-2xl bg-brand-surface border border-gray-800/50 hover:border-brand-orange/50 transition-all duration-300 hover:-translate-y-1 md:hover:-translate-y-2">
                <div className="w-10 h-10 md:w-14 md:h-14 bg-brand-darker rounded-lg md:rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:bg-brand-orange transition-colors duration-300">
                  <Icon className="text-brand-orange group-hover:text-white transition-colors duration-300" size={20} />
                </div>
                <h2 className="text-sm md:text-xl font-heading font-bold text-white mb-2 md:mb-3">
                  {feature.title}
                </h2>
                <p className="text-gray-500 md:text-gray-400 text-[10px] md:text-sm leading-tight md:leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default USPSection;
