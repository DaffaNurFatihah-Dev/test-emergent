import React from 'react';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { mockArticles } from '../mock';

const Articles = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  return (
    <section id="articles" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Artikel & Tips
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Panduan lengkap dan informasi terkini seputar dunia otomotif dan tips membeli mobil bekas
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockArticles.map(article => (
            <Card key={article.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer">
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-orange-600 text-white hover:bg-orange-600">
                  <Tag className="w-3 h-3 mr-1" />
                  {article.category}
                </Badge>
              </div>

              <CardContent className="p-6">
                {/* Date */}
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  {formatDate(article.date)}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>

                {/* Read More */}
                <Button variant="link" className="text-orange-600 hover:text-orange-700 p-0 h-auto font-semibold">
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;