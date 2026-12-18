import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-8 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-600 text-sm">
          &copy; 2026 Kebab House Olomouc. Všechna práva vyhrazena.
        </p>
        <div className="flex items-center gap-4">
          <p className="text-gray-700 text-sm">
            Website created by <span className="text-brand-orange">Jakub Navrátil</span>
          </p>
          <a href="/admin/" rel="nofollow" className="text-gray-800 hover:text-gray-600 text-[10px] transition-colors">Admin</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;