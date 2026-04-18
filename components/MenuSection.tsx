
import React, { useState, useEffect } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';
import { ShoppingBag, ChevronDown, ChevronUp } from 'lucide-react';
import { supabase, handleSupabaseError } from '../lib/supabase';

const CATEGORIES = [
  { id: 'all', label: 'Vše' },
  { id: 'kebab', label: 'Kebaby' },
  { id: 'burger', label: 'Burgery' },
  { id: 'box', label: 'Boxy' },
  { id: 'sides', label: 'Přílohy' },
  { id: 'drinks', label: 'Nápoje' },
] as const;

type CategoryId = typeof CATEGORIES[number]['id'];

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [isExpanded, setIsExpanded] = useState(false);
  const [items, setItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    const fetchMenuItems = async () => {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .order('name');
      
      if (error) {
        console.error("Supabase error in MenuSection:", error);
        setItems(MENU_ITEMS);
      } else {
        if (data && data.length > 0) {
          setItems(data as MenuItem[]);
        } else {
          setItems(MENU_ITEMS);
        }
      }
    };

    fetchMenuItems();

    // Realtime subscription
    const channel = supabase
      .channel('menu_items_section')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'menu_items' }, () => {
        fetchMenuItems();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filteredItems = activeCategory === 'all' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  // Logic to limit items in 'All' category until expanded
  const itemsToDisplay = (activeCategory === 'all' && !isExpanded) 
    ? filteredItems.slice(0, 4) 
    : filteredItems;

  const handleCategoryChange = (id: CategoryId) => {
    setActiveCategory(id);
    setIsExpanded(false); // Reset expansion when changing category
  };

  const scrollToDelivery = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('delivery');
    if (element) {
      const offset = 80;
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

  const handleToggleExpand = () => {
    if (isExpanded) {
      // Pokud zavíráme, odrolujeme zpět na začátek menu, aby uživatel nezůstal uprostřed stránky
      const element = document.getElementById('menu');
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    setIsExpanded(!isExpanded);
  };

  return (
    <section id="menu" className="py-12 md:py-20 bg-brand-dark relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-brand-orange font-bold uppercase tracking-widest text-[10px] md:text-sm mb-2">Naše Nabídka</h2>
          <h3 className="text-2xl md:text-5xl font-heading font-extrabold text-white">Vyberte si chuťovku</h3>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-1.5 md:gap-4 mb-8 md:mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3 py-1.5 md:px-6 md:py-2.5 rounded-full text-[11px] md:text-base font-bold transition-all duration-300 border ${
                activeCategory === cat.id
                  ? 'bg-white text-brand-darker border-white'
                  : 'bg-transparent text-gray-400 border-gray-700 hover:border-gray-500 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid - 2 columns on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
          {itemsToDisplay.map((item) => (
            <div key={item.id} className="group bg-brand-surface border border-gray-800 rounded-2xl md:rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-brand-orange/10 transition-all duration-300">
              <div className="relative h-32 md:h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-surface to-transparent opacity-60"></div>
                
                {/* Tags - smaller on mobile */}
                <div className="absolute top-2 left-2 flex gap-1">
                  {item.tags?.map(tag => (
                    <span 
                      key={tag} 
                      className={`text-[8px] md:text-xs font-bold px-1.5 py-0.5 md:px-3 md:py-1 rounded-md md:rounded-lg text-white shadow-lg ${
                        tag === 'Pálivé' ? 'bg-brand-red' : 'bg-brand-orange'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 md:p-6 relative">
                <div className="flex flex-col md:flex-row justify-between items-start mb-1 md:mb-2">
                  <h4 className="text-sm md:text-xl font-heading font-bold text-white group-hover:text-brand-orange transition-colors line-clamp-1">
                    {item.name}
                  </h4>
                  <span className="text-sm md:text-xl font-bold text-white whitespace-nowrap">
                    {item.price} Kč
                  </span>
                </div>
                
                <p className="hidden md:block text-gray-400 text-sm mb-6 line-clamp-2">
                  {item.description}
                </p>

                <button 
                  onClick={scrollToDelivery}
                  className="w-full py-2 md:py-3 rounded-lg md:rounded-xl bg-gray-800 hover:bg-brand-orange text-white text-[11px] md:text-base font-bold transition-colors flex items-center justify-center gap-1.5 md:gap-2 group/btn mt-2 md:mt-0"
                >
                  <ShoppingBag size={14} className="md:w-[18px] md:h-[18px] group-hover/btn:scale-110 transition-transform" />
                  Objednat
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Show More / Show Less Button */}
        {activeCategory === 'all' && filteredItems.length > 4 && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleToggleExpand}
              className="flex items-center gap-2 px-6 py-2 rounded-full bg-brand-surface border border-gray-800 text-gray-400 hover:text-white hover:border-gray-600 transition-all text-sm font-bold group"
            >
              {isExpanded ? (
                <>
                  Zobrazit méně
                  <ChevronUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
                </>
              ) : (
                <>
                  Zobrazit více
                  <ChevronDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default MenuSection;
