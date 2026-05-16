import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Bars3Icon as MenuIcon, XMarkIcon as XIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Initialize dark mode from html class (set by _document script)
  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setDarkMode(true);
    }
  }, []);

  const toggleDark = () => {
    const isDark = !darkMode;
    setDarkMode(isDark);
    if (typeof window !== 'undefined') {
      if (isDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('darkMode', 'true');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('darkMode', 'false');
      }
    }
  };

  const navItems = [
    { name: 'Trang chủ', href: '/' },
    { name: 'Dịch vụ', href: '/services' },
    { name: 'Hội viên', href: '/membership' },
    { name: 'Đăng nhập/Đăng ký', href: '/auth/login' },
  ];

  return (
    <header className="bg-dark-brown py-4 shadow-md fixed top-0 inset-x-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-heading text-brandGold"
        >
          Lincy Eyebrows Beauty
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block text-white hover:text-brandGold transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <span className="ml-4 text-white">
            Hotline: <a href="tel:0389383122" className="font-bold text-brandGold">0389‑383‑122</a>
          </span>
          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            className="p-2 rounded-full bg-cream dark:bg-creamAlt hover:bg-creamAlt dark:hover:bg-cream transition"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <SunIcon className="h-5 w-5 text-brandGold" /> : <MoonIcon className="h-5 w-5 text-brandGold" />}
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <XIcon className="h-6 w-6 text-brandGold" /> : <MenuIcon className="h-6 w-6 text-brandGold" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black pt-2 pb-4">
          <nav className="space-y-2 px-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white hover:text-brandGold transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <div className="mt-2 text-white">
              Hotline: <a href="tel:0389383122" className="font-bold text-brandGold">0389‑383‑122</a>
            </div>
            <button
              onClick={toggleDark}
              className="mt-2 flex items-center space-x-2 p-2 rounded-md bg-cream dark:bg-creamAlt hover:bg-cream-alt dark:hover:bg-cream transition"
            >
              {darkMode ? <SunIcon className="h-5 w-5 text-brandGold" /> : <MoonIcon className="h-5 w-5 text-brandGold" />}
              <span>{darkMode ? 'Light mode' : 'Dark mode'}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
