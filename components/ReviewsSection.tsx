
import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../constants';
import { supabase } from '../lib/supabase';
import { Review } from '../types';

const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const fetchReviews = async () => {
      const { data, error } = await supabase
        .from('reviews')
        .select('*');
      
      if (error) {
        console.error("Supabase error in ReviewsSection:", error);
        setReviews(REVIEWS);
      } else {
        if (data && data.length > 0) {
          setReviews(data as Review[]);
        } else {
          setReviews(REVIEWS);
        }
      }
    };

    fetchReviews();

    const channel = supabase
      .channel('reviews_section')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reviews' }, () => {
        fetchReviews();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <section id="reviews" className="py-12 md:py-20 bg-brand-darker overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 md:mb-12 flex flex-col md:flex-row justify-between items-center md:items-end gap-4">
          <div className="text-center md:text-left">
             <h2 className="text-brand-orange font-bold uppercase tracking-widest text-[10px] md:text-sm mb-2">Hodnocení</h2>
             <h3 className="text-2xl md:text-3xl font-heading font-extrabold text-white">Co říkají zákazníci</h3>
          </div>
          <div className="flex items-center gap-1">
             <div className="flex gap-0.5">
               {[...Array(4)].map((_, i) => (
                 <Star key={i} className="text-brand-orange fill-brand-orange md:w-6 md:h-6" size={18} />
               ))}
               <Star className="text-brand-orange fill-brand-orange opacity-80 md:w-6 md:h-6" size={18} />
             </div>
             <span className="text-white font-bold ml-2 text-sm md:text-lg">4.8/5</span>
          </div>
        </div>

        {/* Grid - 2 columns on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-brand-surface p-3 md:p-6 rounded-xl md:rounded-2xl border border-gray-800 relative flex flex-col"
            >
              <div className="flex gap-0.5 mb-2 md:mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={10} 
                    className={`${i < review.rating ? 'text-brand-orange fill-brand-orange' : 'text-gray-700'} md:w-4 md:h-4`} 
                  />
                ))}
              </div>
              <p className="text-gray-300 text-[10px] md:text-sm mb-3 md:mb-6 italic flex-grow line-clamp-4 md:line-clamp-none">"{review.text}"</p>
              
              <div className="mt-auto border-t border-gray-800 pt-2 md:pt-4 flex flex-col md:flex-row justify-between md:items-center gap-1 md:gap-0">
                <span className="font-bold text-white text-[10px] md:text-sm truncate">{review.name}</span>
                <span className="text-gray-600 text-[8px] md:text-xs">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
