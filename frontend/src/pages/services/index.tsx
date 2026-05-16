import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';

// Mock data for services
const SERVICES = [
  { id: '1', title: 'Điêu khắc chân mày 3D', category: 'Lông mày', price: '2,000,000đ - 3,500,000đ', image: 'https://via.placeholder.com/400x300/2a2a2a/gold?text=Long+May' },
  { id: '2', title: 'Phun môi Collagen', category: 'Môi', price: '1,500,000đ - 3,000,000đ', image: 'https://via.placeholder.com/400x300/2a2a2a/gold?text=Phun+Moi' },
  { id: '3', title: 'Phun mí mở tròng', category: 'Mí', price: '1,000,000đ - 2,000,000đ', image: 'https://via.placeholder.com/400x300/2a2a2a/gold?text=Phun+Mi' },
  { id: '4', title: 'Tái tạo da chuyên sâu', category: 'Tái tạo', price: '3,000,000đ - 5,000,000đ', image: 'https://via.placeholder.com/400x300/2a2a2a/gold?text=Tai+Tao+Da' },
];

const CATEGORIES = ['Tất cả', 'Lông mày', 'Môi', 'Mí', 'Tái tạo'];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');

  const filteredServices = activeCategory === 'Tất cả' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <>
      <Head>
        <title>Dịch Vụ | Lincy Eyebrows Beauty</title>
        <meta name="description" content="Danh sách các dịch vụ làm đẹp tại Lincy Eyebrows Beauty." />
      </Head>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-heading text-gold mb-8 text-center" data-aos="fade-down">Dịch Vụ Của Chúng Tôi</h1>
        
        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12" data-aos="fade-up">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full border transition-colors ${
                activeCategory === cat 
                  ? 'bg-gold border-gold text-white' 
                  : 'bg-transparent border-gray-300 text-textDark dark:text-white hover:border-gold hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <Card key={service.id} className="overflow-hidden group" data-aos="fade-up" data-aos-delay={index * 100}>
              <div 
                className="h-56 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${service.image})` }}
              ></div>
              <CardHeader>
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">{service.category}</div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gold font-semibold">{service.price}</p>
              </CardContent>
              <CardFooter>
                <Link href={`/services/${service.id}`} className="w-full text-center px-4 py-2 border border-gold text-gold rounded hover:bg-gold hover:text-white transition">
                  Chi Tiết
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
