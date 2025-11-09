import React, { useState } from 'react';
import { Menu, X, Car } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <Car className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">MobilKlaten</h1>
              <p className="text-xs text-gray-500">Mobil Bekas Terpercaya</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('cars')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Mobil
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Tentang
            </button>
            <button onClick={() => scrollToSection('articles')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Artikel
            </button>
            <Button 
              onClick={() => window.open('https://wa.me/6281234567890?text=Halo, saya tertarik dengan mobil bekas di MobilKlaten', '_blank')}
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
            >
              Hubungi Kami
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-3 border-t border-gray-200">
            <button 
              onClick={() => scrollToSection('cars')} 
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors"
            >
              Mobil
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors"
            >
              Tentang
            </button>
            <button 
              onClick={() => scrollToSection('articles')} 
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors"
            >
              Artikel
            </button>
            <div className="px-4">
              <Button 
                onClick={() => window.open('https://wa.me/6281234567890?text=Halo, saya tertarik dengan mobil bekas di MobilKlaten', '_blank')}
                className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
              >
                Hubungi Kami
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;