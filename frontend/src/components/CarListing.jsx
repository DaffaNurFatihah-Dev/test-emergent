import React, { useState } from 'react';
import { MessageCircle, Gauge, Fuel, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { mockCars } from '../mock';

const CarListing = () => {
  const [filter, setFilter] = useState('all');

  const filteredCars = filter === 'all' 
    ? mockCars 
    : mockCars.filter(car => car.brand.toLowerCase() === filter.toLowerCase());

  const brands = ['all', ...new Set(mockCars.map(car => car.brand))];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleWhatsApp = (car) => {
    const message = `Halo, saya tertarik dengan mobil:

*${car.brand} ${car.model} ${car.year}*
Harga: ${formatPrice(car.price)}
Transmisi: ${car.transmission}
Warna: ${car.color}
KM: ${car.mileage.toLocaleString('id-ID')} km

Bisa minta info lebih lanjut?`;
    
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="cars" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mobil Tersedia
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pilihan mobil bekas berkualitas dengan kondisi terbaik dan harga terjangkau
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {brands.map(brand => (
            <Button
              key={brand}
              onClick={() => setFilter(brand)}
              variant={filter === brand ? 'default' : 'outline'}
              className={filter === brand 
                ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white' 
                : 'border-gray-300 hover:border-orange-500 hover:text-orange-600'
              }
            >
              {brand === 'all' ? 'Semua Mobil' : brand}
            </Button>
          ))}
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map(car => (
            <Card key={car.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img 
                  src={car.image} 
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-white text-gray-900 hover:bg-white">
                  {car.year}
                </Badge>
              </div>

              <CardContent className="p-5">
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {car.brand} {car.model}
                </h3>

                {/* Price */}
                <div className="text-2xl font-bold text-orange-600 mb-4">
                  {formatPrice(car.price)}
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Gauge className="w-4 h-4 mr-2 text-gray-400" />
                    {car.mileage.toLocaleString('id-ID')} km
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Settings className="w-4 h-4 mr-2 text-gray-400" />
                    {car.transmission}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Fuel className="w-4 h-4 mr-2 text-gray-400" />
                    {car.fuelType}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: car.color === 'Putih' ? '#f5f5f5' : car.color === 'Hitam' ? '#333' : car.color === 'Silver' ? '#c0c0c0' : car.color === 'Merah' ? '#dc2626' : '#9ca3af' }}></div>
                    {car.color}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 line-clamp-2">{car.description}</p>
              </CardContent>

              <CardFooter className="p-5 pt-0">
                <Button 
                  onClick={() => handleWhatsApp(car)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat WhatsApp
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarListing;