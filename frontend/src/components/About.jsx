import React from 'react';
import { ShieldCheck, FileCheck, Wallet, MessageCircle } from 'lucide-react';
import { mockServices } from '../mock';

const iconMap = {
  ShieldCheck: ShieldCheck,
  FileCheck: FileCheck,
  Wallet: Wallet,
  MessageCircle: MessageCircle
};

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mengapa Pilih MobilKlaten?
          </h2>
          <p className="text-lg text-gray-600">
            Kami adalah platform terpercaya untuk jual beli mobil bekas di Kabupaten Klaten dan sekitarnya. 
            Dengan pengalaman bertahun-tahun, kami membantu Anda menemukan mobil impian dengan mudah dan aman.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {mockServices.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-50 to-orange-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4">
                  <IconComponent className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* About Content */}
        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Tentang Kami</h3>
            <p className="text-lg mb-4 text-white/90">
              MobilKlaten adalah platform jual beli mobil bekas yang berfokus melayani masyarakat Kabupaten Klaten dan wilayah sekitarnya. 
              Kami berkomitmen untuk menyediakan pilihan mobil bekas berkualitas dengan harga yang kompetitif.
            </p>
            <p className="text-lg text-white/90">
              Setiap mobil yang kami tawarkan telah melalui proses inspeksi ketat dan memiliki dokumen yang lengkap. 
              Tim kami siap membantu Anda menemukan mobil yang sesuai dengan kebutuhan dan budget Anda.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;