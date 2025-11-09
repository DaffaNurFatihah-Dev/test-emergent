import React from 'react';
import { Car, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">MobilKlaten</h3>
                <p className="text-xs text-gray-400">Mobil Bekas Terpercaya</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Platform jual beli mobil bekas terpercaya di Kabupaten Klaten dan sekitarnya.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Menu Cepat</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('cars')} className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  Mobil Tersedia
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  Tentang Kami
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('articles')} className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  Artikel & Tips
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start text-sm text-gray-400">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-orange-500" />
                Kabupaten Klaten, Jawa Tengah
              </li>
              <li className="flex items-center text-sm text-gray-400">
                <Phone className="w-4 h-4 mr-2 flex-shrink-0 text-orange-500" />
                <a href="tel:+6281234567890" className="hover:text-orange-500 transition-colors">
                  +62 812-3456-7890
                </a>
              </li>
              <li className="flex items-center text-sm text-gray-400">
                <Mail className="w-4 h-4 mr-2 flex-shrink-0 text-orange-500" />
                <a href="mailto:info@mobilklaten.com" className="hover:text-orange-500 transition-colors">
                  info@mobilklaten.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-bold mb-4">Ikuti Kami</h4>
            <div className="flex space-x-3">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              Dapatkan update terbaru tentang mobil bekas berkualitas
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              © {currentYear} MobilKlaten. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-sm text-gray-400 hover:text-orange-500 transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-orange-500 transition-colors">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;