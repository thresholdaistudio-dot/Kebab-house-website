
import React from 'react';
import { MapPin, Navigation, Bus } from 'lucide-react';
import { useObsah } from '../contexts/ObsahContext';
import { seskupitDoby } from '../obsah';
import PopularTimes from './PopularTimes';

const LocationSection: React.FC = () => {
  const OPENING_HOURS = seskupitDoby(useObsah().oteviraciDoba);
  return (
    <section id="location" className="py-12 md:py-20 bg-brand-dark scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
          
          {/* Info Card - 1/2 width on mobile */}
          <div className="bg-brand-surface p-4 md:p-8 rounded-2xl md:rounded-3xl border border-gray-800 flex flex-col justify-between">
            <div className="overflow-hidden">
              <h3 className="text-sm md:text-2xl font-heading font-bold text-white mb-4 md:mb-6 truncate">Kde nás najdete</h3>
              
              <div className="space-y-3 md:space-y-6">
                <div className="flex items-start gap-2 md:gap-4">
                  <div className="bg-brand-darker p-1.5 md:p-3 rounded-lg md:rounded-xl text-brand-orange">
                    {/* Fix: Removed invalid md:size prop and replaced with responsive tailwind classes */}
                    <MapPin size={16} className="md:w-6 md:h-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-500 text-[8px] md:text-sm mb-0.5 uppercase">Adresa</p>
                    <p className="text-white font-bold text-[10px] md:text-lg leading-tight truncate">Jeremenkova 103/23</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 md:gap-4">
                  <div className="bg-brand-darker p-1.5 md:p-3 rounded-lg md:rounded-xl text-brand-red">
                    {/* Fix: Removed invalid md:size prop and replaced with responsive tailwind classes */}
                    <Bus size={16} className="md:w-6 md:h-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-500 text-[8px] md:text-sm mb-0.5 uppercase">MHD</p>
                    <p className="text-white font-medium text-[10px] md:text-base leading-tight truncate">Hlavní nádraží</p>
                  </div>
                </div>
              </div>

              {/* Opening hours - very compact for mobile */}
              <div className="mt-4 pt-4 border-t border-gray-800 hidden md:block">
                <h4 className="text-white font-bold mb-4 text-xs md:text-sm uppercase tracking-wider opacity-60">Otevírací doba</h4>
                <ul className="space-y-3">
                  {OPENING_HOURS.map((oh, idx) => (
                    <li key={idx} className="flex justify-between text-sm">
                      <span className="text-gray-400">{oh.day}</span>
                      <span className="text-white font-medium">{oh.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hide complex elements like PopularTimes on small mobile column to save space */}
              <div className="hidden md:block">
                <PopularTimes />
              </div>
            </div>

            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Jeremenkova+103/23,+Olomouc"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 md:mt-8 w-full bg-white hover:bg-gray-200 text-brand-darker font-bold py-2 md:py-3 rounded-lg md:rounded-xl text-[10px] md:text-base transition-colors flex items-center justify-center gap-1.5 md:gap-2"
            >
              {/* Fix: Removed invalid md:size prop and replaced with responsive tailwind classes */}
              <Navigation size={14} className="md:w-[18px] md:h-[18px]" />
              <span className="truncate">Navigovat</span>
            </a>
          </div>

          {/* Map - 1/2 width on mobile */}
          <div className="lg:col-span-2 h-auto rounded-2xl md:rounded-3xl overflow-hidden border border-gray-800 relative bg-gray-900">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2578.0768397397034!2d17.2784381!3d49.5918428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47124f00c95356b1%3A0x691d7a31fa29c1ec!2sKurdsk%C3%BD%20kebab!5e0!3m2!1scs!2scz!4v1700000000000!5m2!1scs!2scz" 
               width="100%" 
               height="100%" 
               style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.7)' }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="Map"
             ></iframe>
             <div className="absolute inset-0 pointer-events-none border-2 md:border-4 border-gray-800 rounded-2xl md:rounded-3xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LocationSection;
