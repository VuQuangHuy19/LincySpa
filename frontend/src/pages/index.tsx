import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>Trang Chủ | Lincy Eyebrows Beauty</title>
        <meta name="description" content="Chào mừng đến với Lincy Eyebrows Beauty. Trải nghiệm dịch vụ làm đẹp cao cấp." />
      </Head>
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-black text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        {/* Placeholder image for hero, should be replaced with real assets later */}
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://via.placeholder.com/1920x1080/2a2a2a/gold?text=Hero+Image')" }}
        ></div>
        
        <div className="relative z-20 text-center px-4" data-aos="fade-up">
          <h1 className="text-4xl md:text-6xl font-heading text-brandGold mb-4">Lincy Eyebrows Beauty</h1>
          <p className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto">
            Kiến tạo vẻ đẹp tự nhiên, hoàn hảo với kỹ thuật điêu khắc chân mày hàng đầu.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/booking" className="px-8 py-3 bg-gold text-white rounded-md font-medium hover:bg-roseGold transition-colors shadow-lg hover:shadow-xl">
                Đặt Lịch Ngay
            </Link>
            <Link href="/services" className="px-8 py-3 bg-transparent border-2 border-gold text-gold rounded-md font-medium hover:bg-gold hover:text-white transition-colors">
                Xem Dịch Vụ
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="py-16 bg-cream dark:bg-darkBrown">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" data-aos="fade-up">
            <div>
              <div className="text-4xl font-heading text-gold mb-2">5000+</div>
              <div className="text-textDark dark:text-gray-300">Khách Hàng Hài Lòng</div>
            </div>
            <div>
              <div className="text-4xl font-heading text-gold mb-2">10+</div>
              <div className="text-textDark dark:text-gray-300">Năm Kinh Nghiệm</div>
            </div>
            <div>
              <div className="text-4xl font-heading text-gold mb-2">100%</div>
              <div className="text-textDark dark:text-gray-300">Cam Kết Chất Lượng</div>
            </div>
            <div>
              <div className="text-4xl font-heading text-gold mb-2">20+</div>
              <div className="text-textDark dark:text-gray-300">Giải Thưởng Làm Đẹp</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Placeholder */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading text-gold mb-12" data-aos="fade-up">Dịch Vụ Nổi Bật</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-cream dark:bg-darkBrown p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow" data-aos="fade-up" data-aos-delay={item * 100}>
                <div className="h-48 bg-gray-300 dark:bg-gray-700 rounded-md mb-4"></div>
                <h3 className="text-xl font-heading text-textDark dark:text-white mb-2">Dịch Vụ {item}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Mô tả ngắn gọn về dịch vụ này.</p>
                <Link href={`/services/${item}`}className="text-gold hover:text-roseGold font-medium">
                  Chi Tiết &rarr;
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link href="/services" className="inline-block px-6 py-2 border border-gold text-gold rounded hover:bg-gold hover:text-white transition">
              Xem Tất Cả Dịch Vụ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
