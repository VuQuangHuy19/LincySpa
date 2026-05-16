import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function ServiceDetail() {
  const router = useRouter();
  const { id } = router.query;

  // In a real app, fetch service data based on ID
  const service = {
    title: 'Điêu khắc chân mày 3D',
    category: 'Lông mày',
    priceStandard: '2,000,000đ',
    priceVIP: '3,500,000đ',
    duration: '60 - 90 phút',
    recovery: '3 - 5 ngày',
    description: 'Công nghệ điêu khắc 3D tạo sợi lông mày tự nhiên, sắc nét từng milimet, mang lại dáng mày phong thủy, hài hòa với khuôn mặt.',
    image: 'https://via.placeholder.com/1200x600/2a2a2a/gold?text=Service+Detail',
    process: [
      'Bước 1: Thăm khám và tư vấn dáng mày phù hợp.',
      'Bước 2: Vệ sinh và ủ tê vùng chân mày.',
      'Bước 3: Phác thảo dáng mày chuẩn tỉ lệ vàng.',
      'Bước 4: Tiến hành điêu khắc chuyên sâu.',
      'Bước 5: Vệ sinh, bôi kem dưỡng và dặn dò chăm sóc.'
    ]
  };

  return (
    <>
      <Head>
        <title>{service.title} | Lincy Eyebrows Beauty</title>
        <meta name="description" content={service.description} />
      </Head>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-8" data-aos="fade-in">
          <Link href="/services" className="text-gray-500 hover:text-gold">
            &larr; Quay lại danh sách dịch vụ
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div data-aos="fade-right">
            <div 
              className="w-full h-96 md:h-[500px] bg-cover bg-center rounded-xl shadow-lg"
              style={{ backgroundImage: `url(${service.image})` }}
            ></div>
            <div className="flex gap-4 mt-4 overflow-x-auto pb-2">
              {[1, 2, 3].map(item => (
                <div 
                  key={item}
                  className="w-24 h-24 flex-shrink-0 bg-cover bg-center rounded-md cursor-pointer border-2 border-transparent hover:border-gold transition-colors"
                  style={{ backgroundImage: `url(https://via.placeholder.com/150/2a2a2a/gold?text=Thumb+${item})` }}
                ></div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div data-aos="fade-left">
            <div className="text-sm text-gold font-bold mb-2 uppercase tracking-wider">{service.category}</div>
            <h1 className="text-3xl md:text-5xl font-heading text-textDark dark:text-white mb-4">{service.title}</h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
              {service.description}
            </p>

            {/* Pricing Box */}
            <div className="bg-cream dark:bg-gray-800 p-6 rounded-lg mb-8 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-heading mb-4 text-textDark dark:text-white">Bảng Giá & Gói Dịch Vụ</h3>
              <div className="flex justify-between items-center py-3 border-b border-gray-300 dark:border-gray-600">
                <span className="font-medium">Gói Tiêu Chuẩn</span>
                <span className="text-xl text-gold font-bold">{service.priceStandard}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="font-medium">Gói VIP (Chuyên gia thực hiện)</span>
                <span className="text-xl text-gold font-bold">{service.priceVIP}</span>
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-md">
                <div className="text-sm text-gray-500 mb-1">Thời gian thực hiện</div>
                <div className="font-semibold text-textDark dark:text-white">{service.duration}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-md">
                <div className="text-sm text-gray-500 mb-1">Thời gian phục hồi</div>
                <div className="font-semibold text-textDark dark:text-white">{service.recovery}</div>
              </div>
            </div>

            {/* CTA */}
            <div className="sticky top-24">
              <Link href={`/booking?service=${id}`} className="block w-full text-center py-4 bg-gold text-white font-bold text-lg rounded-lg shadow-lg hover:bg-roseGold transition-colors hover:shadow-xl">
                Đặt Lịch Ngay
              </Link>
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="mt-20" data-aos="fade-up">
          <h2 className="text-3xl font-heading text-center text-gold mb-10">Quy Trình Thực Hiện</h2>
          <div className="max-w-3xl mx-auto">
            {service.process.map((step, index) => (
              <div key={index} className="flex mb-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cream dark:bg-gray-800 border-2 border-gold flex items-center justify-center text-gold font-bold text-xl mr-6 z-10 relative">
                  {index + 1}
                  {index < service.process.length - 1 && (
                    <div className="absolute top-12 left-1/2 w-0.5 h-10 bg-gold -translate-x-1/2"></div>
                  )}
                </div>
                <div className="pt-2">
                  <p className="text-lg text-textDark dark:text-gray-200">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
