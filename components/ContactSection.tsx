import React from 'react';
import { Phone, Mail } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <div id="contact" className="bg-brand-darker border-t border-gray-900 pt-16 pb-16 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2">
            <h4 className="text-2xl font-heading font-extrabold text-white mb-6">
              KEBAB<span className="text-brand-orange">HOUSE</span>
            </h4>
            <p className="text-gray-400 max-w-sm mb-6">
              Nejlepší kebab ve městě, připravovaný s láskou a těmi nejčerstvějšími surovinami. Přijďte ochutnat rozdíl.
            </p>
          </div>

          <div>
            <h5 className="text-white font-bold mb-6">Kontakt</h5>
            <ul className="space-y-4">
              <li>
                <a href="tel:775228697" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Phone size={18} className="text-brand-orange" />
                  +420 775 228 697
                </a>
              </li>
              <li>
                <a href="mailto:info@kebabhouse.cz" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Mail size={18} className="text-brand-orange" />
                  info@kebabhouse.cz
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactSection;