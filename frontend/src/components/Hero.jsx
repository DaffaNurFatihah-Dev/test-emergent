import React from 'react';
import { Search, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Hero = () => {
  const scrollToCars = () => {
    const element = document.getElementById('cars');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-16 bg-gradient-to-br from-gray-50 to-orange-50">
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
            <MapPin className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-medium text-gray-700">Melayani Kabupaten Klaten & Sekitarnya</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Mobil Bekas Berkualitas<br />
            <span className="text-orange-600">Harga Terjangkau</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Temukan mobil impian Anda dengan kondisi terbaik, dokumen lengkap, dan harga yang bersahabat di Klaten.
          </p>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input 
                type="text" 
                placeholder="Cari merek atau tipe mobil..."
                className="pl-11 h-12 bg-white border-gray-300"
              />
            </div>
            <Button 
              onClick={scrollToCars}
              className="h-12 px-8 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold"
            >
              Lihat Mobil
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl md:text-3xl font-bold text-orange-600">50+</div>
              <div className="text-sm text-gray-600">Mobil Tersedia</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl md:text-3xl font-bold text-orange-600">200+</div>
              <div className="text-sm text-gray-600">Mobil Terjual</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-2xl md:text-3xl font-bold text-orange-600">5 Tahun</div>
              <div className="text-sm text-gray-600">Pengalaman</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;