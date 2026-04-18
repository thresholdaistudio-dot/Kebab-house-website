
import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1626700051175-6818013e184f?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1619894991209-9f9394627ec7?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600&auto=format&fit=crop',
];

const GallerySection: React.FC = () => {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    const fetchImages = async () => {
      const { data, error } = await supabase
        .from('gallery_images')
        .select('src');
      
      if (error) {
        console.error("Supabase error in GallerySection:", error);
        setImages(DEFAULT_IMAGES);
      } else {
        if (data && data.length > 0) {
          setImages(data.map(img => img.src));
        } else {
          setImages(DEFAULT_IMAGES);
        }
      }
    };

    fetchImages();

    const channel = supabase
      .channel('gallery_images_section')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'gallery_images' }, () => {
        fetchImages();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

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
                referrerPolicy="no-referrer"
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
