import React, { useState } from 'react';
import { ShoppingBag, Bike, Utensils, MapPin, Clock } from 'lucide-react';

const OrderBar: React.FC = () => {
  const [orderType, setOrderType] = useState<'delivery' | 'takeaway' | 'dinein'>('delivery');

  return (
    <div className="w-full relative z-30 -mt-8 mb-16 px-4">
      <div className="max-w-5xl mx-auto bg-brand-surface border border-gray-800 rounded-2xl shadow-2xl p-4 md:p-6">
        
        {/* Toggle Buttons */}
        <div className="flex justify-center md:justify-start gap-2 mb-6 border-b border-gray-800 pb-4">
          <button
            onClick={() => setOrderType('delivery')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              orderType === 'delivery' 
                ? 'bg-brand-orange text-white shadow-md' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <Bike size={18} /> Rozvoz
          </button>
          <button
            onClick={() => setOrderType('takeaway')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              orderType === 'takeaway' 
                ? 'bg-brand-orange text-white shadow-md' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <ShoppingBag size={18} /> S sebou
          </button>
          <button
            onClick={() => setOrderType('dinein')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              orderType === 'dinein' 
                ? 'bg-brand-orange text-white shadow-md' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <Utensils size={18} /> Na místě
          </button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5 space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase ml-1">
              {orderType === 'delivery' ? 'Kam to bude?' : 'Kde nás najdete?'}
            </label>
            <div className="relative group">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-orange transition-colors" size={20} />
              <input 
                type="text" 
                placeholder={orderType === 'delivery' ? "Zadejte vaši adresu..." : "Jeremenkova, Olomouc"}
                disabled={orderType !== 'delivery'}
                className="w-full bg-black/30 border border-gray-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-brand-orange transition-all"
              />
            </div>
          </div>

          <div className="md:col-span-4 space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Kdy?</label>
            <div className="relative group">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-orange transition-colors" size={20} />
              <select className="w-full bg-black/30 border border-gray-700 rounded-xl py-3 pl-10 pr-4 text-white appearance-none focus:outline-none focus:border-brand-orange transition-all cursor-pointer">
                <option>Co nejdříve</option>
                <option>Dnes 12:00</option>
                <option>Dnes 12:30</option>
                <option>Dnes 13:00</option>
              </select>
            </div>
          </div>

          <div className="md:col-span-3">
            <button className="w-full bg-white hover:bg-gray-200 text-brand-darker font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
              Pokračovat
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderBar;