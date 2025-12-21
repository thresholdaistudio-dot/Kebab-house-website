
import React from 'react';

const GallerySection: React.FC = () => {
  const images = [
    'https://picsum.photos/400/300?random=30',
    'https://picsum.photos/300/400?random=31',
    'https://picsum.photos/400/400?random=32',
    'https://picsum.photos/400/300?random=33',
    'https://picsum.photos/300/400?random=34',
    'https://picsum.photos/400/300?random=35',
  ];

  return (
    <section id="gallery" className="py-12 md:py-20 bg-brand-dark scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-white">Galerie</h2>
          <p className="text-gray-400 mt-2 text-sm md:text-base">Nahlédněte k nám</p>
        </div>

        <div className="columns-2 lg:columns-3 gap-3 md:gap-6 space-y-3 md:space-y-6">
          {images.map((src, idx) => (
            <div key={idx} className="break-inside-avoid relative group rounded-xl md:rounded-2xl overflow-hidden cursor-pointer">
              <img 
                src={src} 
                alt={`Gallery ${idx}`} 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <span className="text-white text-xs md:text-base font-bold border-b-2 border-brand-orange">Zvětšit</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
