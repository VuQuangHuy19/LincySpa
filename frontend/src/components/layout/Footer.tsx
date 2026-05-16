import React from 'react';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

export const Footer: React.FC = () => (
  <footer className="bg-cream-alt text-text-dark py-10">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Brand Info */}
      <div>
        <h3 className="font-heading text-2xl mb-2">Lincy Eyebrows Beauty</h3>
        <p className="text-sm mb-2">Số 22, Ngõ 91 Phố Nguyễn Phúc Lai, Ô Chợ Dừa, Hà Nội</p>
        <p className="text-sm">Hotline: 0389 383 122</p>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="font-heading text-lg mb-2">Liên kết</h4>
        <ul className="space-y-1">
          <li><Link href="/" className="hover:underline">Trang chủ</Link></li>
          <li><Link href="/services" className="hover:underline">Dịch vụ</Link></li>
          <li><Link href="/membership" className="hover:underline">Hội viên</Link></li>
          <li><Link href="/booking" className="hover:underline">Đặt lịch</Link></li>
        </ul>
      </div>

      {/* Newsletter */}
      <div>
        <h4 className="font-heading text-lg mb-2">Nhận ưu đãi</h4>
        <form className="flex flex-col gap-2">
          <input type="email" placeholder="Email của bạn" className="px-3 py-2 border rounded" />
          <button type="submit" className="bg-gold text-white py-2 rounded hover:bg-roseGold transition">
            Đăng ký
          </button>
        </form>
        <div className="flex space-x-3 mt-4">
          <a href="#" className="text-text-dark hover:text-gold"><FaFacebookF size={20} /></a>
          <a href="#" className="text-text-dark hover:text-gold"><FaInstagram size={20} /></a>
          <a href="#" className="text-text-dark hover:text-gold"><FaYoutube size={20} /></a>
        </div>
      </div>
    </div>
    <div className="text-center mt-6 text-sm">
      © {new Date().getFullYear()} Lincy Eyebrows Beauty. All rights reserved.
    </div>
  </footer>
);

export default Footer;
